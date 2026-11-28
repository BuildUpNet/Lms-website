import bcrypt from "bcrypt";
import db from "../config/db.js";

const validRelationship = (value) =>
  ["Mother", "Father", "Guardian", "Parent", "Other"].includes(value);

const isRelationshipSchemaError = (error) =>
  error.code === "WARN_DATA_TRUNCATED" || error.errno === 1265;

const parseStudentIds = (value) => {
  if (!Array.isArray(value)) return null;
  const ids = [...new Set(value.map(Number))];
  return ids.every((id) => Number.isSafeInteger(id) && id > 0) ? ids : null;
};

export const getParentAccounts = async (_req, res) => {
  try {
    const [parents] = await db.query(
      `SELECT p.id, p.user_id, p.first_name, p.last_name, p.phone, p.email,
              u.username, u.status
       FROM parents p
       INNER JOIN users u ON u.id = p.user_id
       ORDER BY p.id DESC`
    );
    const [links] = await db.query(
      `SELECT sp.parent_id, sp.student_id, sp.relationship,
              s.first_name AS student_first_name, s.last_name AS student_last_name,
              s.admission_number
       FROM student_parents sp
       INNER JOIN students s ON s.id = sp.student_id
       ORDER BY s.first_name, s.last_name`
    );
    const linksByParent = new Map();
    for (const link of links) {
      const current = linksByParent.get(link.parent_id) || [];
      current.push({
        id: link.student_id,
        first_name: link.student_first_name,
        last_name: link.student_last_name,
        admission_number: link.admission_number,
        relationship: link.relationship,
      });
      linksByParent.set(link.parent_id, current);
    }

    return res.status(200).json({
      success: true,
      data: parents.map((parent) => ({
        ...parent,
        students: linksByParent.get(parent.id) || [],
      })),
    });
  } catch (error) {
    console.error("Failed to load parent accounts:", error);
    return res.status(500).json({ success: false, message: "Failed to load parent accounts." });
  }
};

export const createParentAccount = async (req, res) => {
  const username = typeof req.body?.username === "string" ? req.body.username.trim() : "";
  const password = typeof req.body?.password === "string" ? req.body.password : "";
  const firstName = typeof req.body?.first_name === "string" ? req.body.first_name.trim() : "";
  const lastName = typeof req.body?.last_name === "string" ? req.body.last_name.trim() : "";
  const email = typeof req.body?.email === "string" ? req.body.email.trim().toLowerCase() : "";
  const phone = typeof req.body?.phone === "string" ? req.body.phone.trim() : "";
  const relationship = req.body?.relationship;
  const studentIds = parseStudentIds(req.body?.student_ids);

  if (!username || !firstName || !password || !studentIds?.length) {
    return res.status(400).json({
      success: false,
      message: "Username, password, first name, and at least one linked student are required.",
    });
  }
  if (password.length < 6) {
    return res.status(400).json({ success: false, message: "Password must be at least 6 characters." });
  }
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return res.status(400).json({ success: false, message: "Enter a valid email address." });
  }
  if (phone && !/^\d{10,15}$/.test(phone)) {
    return res.status(400).json({ success: false, message: "Phone must contain 10 to 15 digits." });
  }
  if (!validRelationship(relationship)) {
    return res.status(400).json({ success: false, message: "Choose a valid relationship to the student." });
  }

  let connection;
  try {
    connection = await db.getConnection();
    await connection.beginTransaction();
    const [students] = await connection.query(
      "SELECT id FROM students WHERE id IN (?) FOR UPDATE",
      [studentIds]
    );
    if (students.length !== studentIds.length) {
      await connection.rollback();
      return res.status(400).json({ success: false, message: "One or more selected students could not be found." });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const [userResult] = await connection.query(
      "INSERT INTO users (username, password, role, status) VALUES (?, ?, 'parent', 'active')",
      [username, hashedPassword]
    );
    const [parentResult] = await connection.query(
      `INSERT INTO parents (user_id, first_name, last_name, phone, email)
       VALUES (?, ?, ?, ?, ?)`,
      [userResult.insertId, firstName, lastName || null, phone || null, email || null]
    );

    for (const studentId of studentIds) {
      await connection.query(
        "INSERT INTO student_parents (student_id, parent_id, relationship) VALUES (?, ?, ?)",
        [studentId, parentResult.insertId, relationship]
      );
    }

    await connection.commit();
    return res.status(201).json({
      success: true,
      message: "Parent account created and linked to the selected student(s).",
      data: { id: parentResult.insertId, username, student_ids: studentIds },
    });
  } catch (error) {
    if (connection) await connection.rollback();
    if (error.code === "ER_DUP_ENTRY") {
      return res.status(409).json({ success: false, message: "That username or email is already in use." });
    }
    if (isRelationshipSchemaError(error)) {
      return res.status(500).json({
        success: false,
        message: "Apply backend/database/parent_relationship_migration.sql, then retry.",
      });
    }
    console.error("Failed to create parent account:", error);
    return res.status(500).json({ success: false, message: "Failed to create parent account." });
  } finally {
    if (connection) connection.release();
  }
};

export const updateParentStudents = async (req, res) => {
  const parentId = Number(req.params.parentId);
  const studentIds = parseStudentIds(req.body?.student_ids);
  if (!Number.isSafeInteger(parentId) || parentId < 1 || !studentIds?.length) {
    return res.status(400).json({
      success: false,
      message: "Choose a parent account and at least one student.",
    });
  }

  let connection;
  try {
    connection = await db.getConnection();
    await connection.beginTransaction();
    const [parents] = await connection.query(
      "SELECT id FROM parents WHERE id = ? LIMIT 1 FOR UPDATE",
      [parentId]
    );
    if (!parents.length) {
      await connection.rollback();
      return res.status(404).json({ success: false, message: "Parent account not found." });
    }
    const [students] = await connection.query(
      "SELECT id FROM students WHERE id IN (?) FOR UPDATE",
      [studentIds]
    );
    if (students.length !== studentIds.length) {
      await connection.rollback();
      return res.status(400).json({ success: false, message: "One or more selected students could not be found." });
    }

    const [existingLinks] = await connection.query(
      "SELECT student_id, relationship FROM student_parents WHERE parent_id = ?",
      [parentId]
    );
    const relationships = new Map(existingLinks.map((link) => [link.student_id, link.relationship]));
    await connection.query("DELETE FROM student_parents WHERE parent_id = ?", [parentId]);
    for (const studentId of studentIds) {
      await connection.query(
        "INSERT INTO student_parents (student_id, parent_id, relationship) VALUES (?, ?, ?)",
        [studentId, parentId, relationships.get(studentId) || "Parent"]
      );
    }

    await connection.commit();
    return res.status(200).json({ success: true, message: "Linked students updated." });
  } catch (error) {
    if (connection) await connection.rollback();
    if (isRelationshipSchemaError(error)) {
      return res.status(500).json({
        success: false,
        message: "Apply backend/database/parent_relationship_migration.sql, then retry.",
      });
    }
    console.error("Failed to update parent student links:", error);
    return res.status(500).json({ success: false, message: "Failed to update linked students." });
  } finally {
    if (connection) connection.release();
  }
};

export const getMyChildren = async (req, res) => {
  try {
    const [parents] = await db.query(
      "SELECT id, first_name, last_name FROM parents WHERE user_id = ? LIMIT 1",
      [req.user.user_id]
    );
    if (!parents.length) {
      return res.status(404).json({ success: false, message: "Parent profile is not linked to this account." });
    }

    const [children] = await db.query(
      `SELECT s.id, s.admission_number, s.first_name, s.last_name, s.status,
              sp.relationship
       FROM student_parents sp
       INNER JOIN students s ON s.id = sp.student_id
       WHERE sp.parent_id = ?
       ORDER BY s.first_name, s.last_name`,
      [parents[0].id]
    );
    return res.status(200).json({
      success: true,
      data: { parent: parents[0], children },
    });
  } catch (error) {
    console.error("Failed to load linked students for parent:", error);
    return res.status(500).json({ success: false, message: "Failed to load linked student information." });
  }
};
