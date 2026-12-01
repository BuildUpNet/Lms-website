import bcrypt from 'bcrypt';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';
import db from '../config/db.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname  = path.dirname(__filename);

const VALID_GENDERS   = ['male', 'female', 'other'];
const VALID_STATUSES  = ['active', 'inactive'];
const VALID_PROGRAMMES = ['JEE', 'NEET', 'Foundation', 'Other'];
const VALID_BOARDS    = ['CBSE', 'ICSE', 'State Board', 'Other'];

const photoUrl = (filename) =>
  filename ? `/uploads/students/${filename}` : null;

const deletePhotoFile = (filename) => {
  if (!filename) return;
  try {
    const filePath = path.join(__dirname, '..', 'uploads', 'students', filename);
    if (fs.existsSync(filePath)) fs.unlinkSync(filePath);
  } catch (_) { /* non-fatal */ }
};

export const getStudents = async (req, res) => {
  try {
    const teacherFilter = req.user.role === 'admin'
      ? ''
      : `WHERE EXISTS (
           SELECT 1 FROM student_batches sb
           INNER JOIN teacher_batch_access tba ON tba.batch_id = sb.batch_id
           WHERE sb.student_id = s.id AND tba.teacher_id = ?
         )`;
    const values = req.user.role === 'admin' ? [] : [req.teacherId];
    const [students] = await db.query(
      `SELECT s.id, s.user_id, s.admission_number,
              s.first_name, s.last_name, s.date_of_birth, s.gender,
              s.parent_name, s.parent_mobile,
              s.phone, s.address,
              s.academic_session, s.programme, s.class_name,
              s.school_name, s.board,
              s.admission_date, s.status, s.photograph,
              u.username
       FROM students s
       INNER JOIN users u ON s.user_id = u.id
       ${teacherFilter}
       ORDER BY s.id DESC`,
      values,
    );

    // Attach full URL for photograph
    const data = students.map((s) => ({
      ...s,
      photograph_url: photoUrl(s.photograph),
    }));

    res.status(200).json({ success: true, data });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const createStudent = async (req, res) => {
  const connection = await db.getConnection();
  try {
    await connection.beginTransaction();

    const {
      username, password, admission_number, first_name, last_name,
      date_of_birth, gender, parent_name, parent_mobile, phone, address,
      academic_session, programme, class_name, school_name, board,
      admission_date, status,
    } = req.body;

    // Required field checks
    if (!username?.trim())         return bad(connection, res, 'Username is required');
    if (!password)                  return bad(connection, res, 'Password is required');
    if (!admission_number?.trim())  return bad(connection, res, 'Admission number is required');
    if (!first_name?.trim())        return bad(connection, res, 'First name is required');
    if (!parent_name?.trim())       return bad(connection, res, 'Parent name is required');
    if (!parent_mobile?.trim())     return bad(connection, res, 'Parent mobile is required');
    if (!programme)                 return bad(connection, res, 'Programme is required');
    if (!class_name)                return bad(connection, res, 'Class is required');
    if (!board)                     return bad(connection, res, 'Board is required');
    if (!admission_date)            return bad(connection, res, 'Admission date is required');

    if (password.length < 6)
      return bad(connection, res, 'Password must be at least 6 characters');
    if (!/^\d{10,15}$/.test(parent_mobile))
      return bad(connection, res, 'Parent mobile must contain 10 to 15 digits');
    if (phone && !/^\d{10,15}$/.test(phone))
      return bad(connection, res, 'Phone must contain 10 to 15 digits');
    if (gender && !VALID_GENDERS.includes(gender))
      return bad(connection, res, 'Gender must be male, female, or other');
    if (status && !VALID_STATUSES.includes(status))
      return bad(connection, res, 'Status must be active or inactive');
    if (programme && !VALID_PROGRAMMES.includes(programme))
      return bad(connection, res, 'Invalid programme');
    if (board && !VALID_BOARDS.includes(board))
      return bad(connection, res, 'Invalid board');

    const hashedPassword = await bcrypt.hash(password, 10);
    const [userResult] = await connection.query(
      `INSERT INTO users (username, password, role, status) VALUES (?, ?, 'student', ?)`,
      [username.trim(), hashedPassword, status || 'active'],
    );

    const photographFilename = req.file ? req.file.filename : null;

    const [studentResult] = await connection.query(
      `INSERT INTO students
         (user_id, admission_number, first_name, last_name, date_of_birth, gender,
          parent_name, parent_mobile, phone, address,
          academic_session, programme, class_name, school_name, board,
          admission_date, status, photograph)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        userResult.insertId,
        admission_number.trim(),
        first_name.trim(),
        last_name?.trim() || null,
        date_of_birth || null,
        gender || null,
        parent_name.trim(),
        parent_mobile.trim(),
        phone || null,
        address || null,
        academic_session || null,
        programme,
        class_name,
        school_name || null,
        board,
        admission_date,
        status || 'active',
        photographFilename,
      ],
    );

    await connection.commit();
    res.status(201).json({
      success: true,
      message: 'Student created successfully',
      data: {
        id: studentResult.insertId,
        user_id: userResult.insertId,
        username: username.trim(),
        admission_number: admission_number.trim(),
        photograph_url: photoUrl(photographFilename),
      },
    });
  } catch (error) {
    await connection.rollback();
    if (req.file) deletePhotoFile(req.file.filename);
    if (error.code === 'ER_DUP_ENTRY') {
      if (error.message.includes('username'))
        return res.status(400).json({ success: false, message: 'Username already exists' });
      if (error.message.includes('admission_number'))
        return res.status(400).json({ success: false, message: 'Admission number already exists' });
    }
    res.status(500).json({ success: false, message: error.message });
  } finally {
    connection.release();
  }
};

export const updateStudent = async (req, res) => {
  const connection = await db.getConnection();
  try {
    await connection.beginTransaction();

    const {
      username, password, admission_number, first_name, last_name,
      date_of_birth, gender, parent_name, parent_mobile, phone, address,
      academic_session, programme, class_name, school_name, board,
      admission_date, status,
    } = req.body;

    if (!username?.trim())         return bad(connection, res, 'Username is required');
    if (!admission_number?.trim())  return bad(connection, res, 'Admission number is required');
    if (!first_name?.trim())        return bad(connection, res, 'First name is required');
    if (!parent_name?.trim())       return bad(connection, res, 'Parent name is required');
    if (!parent_mobile?.trim())     return bad(connection, res, 'Parent mobile is required');
    if (!programme)                 return bad(connection, res, 'Programme is required');
    if (!class_name)                return bad(connection, res, 'Class is required');
    if (!board)                     return bad(connection, res, 'Board is required');
    if (!admission_date)            return bad(connection, res, 'Admission date is required');

    if (password && password.length < 6)
      return bad(connection, res, 'Password must be at least 6 characters');
    if (!/^\d{10,15}$/.test(parent_mobile))
      return bad(connection, res, 'Parent mobile must contain 10 to 15 digits');
    if (phone && !/^\d{10,15}$/.test(phone))
      return bad(connection, res, 'Phone must contain 10 to 15 digits');
    if (gender && !VALID_GENDERS.includes(gender))
      return bad(connection, res, 'Gender must be male, female, or other');
    if (status && !VALID_STATUSES.includes(status))
      return bad(connection, res, 'Status must be active or inactive');
    if (programme && !VALID_PROGRAMMES.includes(programme))
      return bad(connection, res, 'Invalid programme');
    if (board && !VALID_BOARDS.includes(board))
      return bad(connection, res, 'Invalid board');

    const [rows] = await connection.query(
      'SELECT user_id, photograph FROM students WHERE id = ? FOR UPDATE',
      [req.params.id],
    );
    if (!rows.length) {
      await connection.rollback();
      return res.status(404).json({ success: false, message: 'Student not found' });
    }

    const { user_id: userId, photograph: oldPhoto } = rows[0];

    // Handle photo replacement
    let photographFilename = oldPhoto;
    if (req.file) {
      deletePhotoFile(oldPhoto);
      photographFilename = req.file.filename;
    }

    if (password) {
      const hashed = await bcrypt.hash(password, 10);
      await connection.query(
        'UPDATE users SET username = ?, password = ?, status = ? WHERE id = ?',
        [username.trim(), hashed, status || 'active', userId],
      );
    } else {
      await connection.query(
        'UPDATE users SET username = ?, status = ? WHERE id = ?',
        [username.trim(), status || 'active', userId],
      );
    }

    await connection.query(
      `UPDATE students
       SET admission_number = ?, first_name = ?, last_name = ?,
           date_of_birth = ?, gender = ?,
           parent_name = ?, parent_mobile = ?,
           phone = ?, address = ?,
           academic_session = ?, programme = ?, class_name = ?,
           school_name = ?, board = ?,
           admission_date = ?, status = ?, photograph = ?
       WHERE id = ?`,
      [
        admission_number.trim(),
        first_name.trim(),
        last_name?.trim() || null,
        date_of_birth || null,
        gender || null,
        parent_name.trim(),
        parent_mobile.trim(),
        phone || null,
        address || null,
        academic_session || null,
        programme,
        class_name,
        school_name || null,
        board,
        admission_date,
        status || 'active',
        photographFilename,
        req.params.id,
      ],
    );

    await connection.commit();
    res.status(200).json({
      success: true,
      message: 'Student updated successfully',
      data: { photograph_url: photoUrl(photographFilename) },
    });
  } catch (error) {
    await connection.rollback();
    if (req.file) deletePhotoFile(req.file.filename);
    if (error.code === 'ER_DUP_ENTRY') {
      if (error.message.includes('username'))
        return res.status(400).json({ success: false, message: 'Username already exists' });
      if (error.message.includes('admission_number'))
        return res.status(400).json({ success: false, message: 'Admission number already exists' });
    }
    res.status(500).json({ success: false, message: error.message });
  } finally {
    connection.release();
  }
};

// ─── Delete ──────────────────────────────────────────────────────────────────

const deleteForeignKeyReferences = async (connection, parentTable, parentId, ownedColumn) => {
  const [references] = await connection.query(
    `SELECT kcu.TABLE_NAME AS table_name, kcu.COLUMN_NAME AS column_name,
            c.IS_NULLABLE AS is_nullable, rc.DELETE_RULE AS delete_rule
     FROM information_schema.KEY_COLUMN_USAGE kcu
     INNER JOIN information_schema.COLUMNS c
       ON c.TABLE_SCHEMA = kcu.TABLE_SCHEMA
       AND c.TABLE_NAME = kcu.TABLE_NAME
       AND c.COLUMN_NAME = kcu.COLUMN_NAME
     INNER JOIN information_schema.REFERENTIAL_CONSTRAINTS rc
       ON rc.CONSTRAINT_SCHEMA = kcu.CONSTRAINT_SCHEMA
       AND rc.TABLE_NAME = kcu.TABLE_NAME
       AND rc.CONSTRAINT_NAME = kcu.CONSTRAINT_NAME
     WHERE kcu.CONSTRAINT_SCHEMA = DATABASE()
       AND kcu.REFERENCED_TABLE_NAME = ?
       AND kcu.REFERENCED_COLUMN_NAME = 'id'`,
    [parentTable],
  );

  for (const ref of references) {
    if (ref.table_name === 'students' && parentTable === 'users') continue;
    if (['CASCADE', 'SET NULL'].includes(ref.delete_rule)) continue;
    const tbl = `\`${ref.table_name}\``;
    const col = `\`${ref.column_name}\``;
    if (ref.column_name.toLowerCase() === ownedColumn) {
      await connection.query(`DELETE FROM ${tbl} WHERE ${col} = ?`, [parentId]);
    } else if (ref.is_nullable === 'YES') {
      await connection.query(`UPDATE ${tbl} SET ${col} = NULL WHERE ${col} = ?`, [parentId]);
    } else {
      const err = new Error(`Cannot delete this student: ${ref.table_name}.${ref.column_name} is still referenced.`);
      err.status = 409;
      throw err;
    }
  }
};

export const deleteStudent = async (req, res) => {
  const connection = await db.getConnection();
  try {
    await connection.beginTransaction();
    const [rows] = await connection.query(
      'SELECT user_id, photograph FROM students WHERE id = ?',
      [req.params.id],
    );
    if (!rows.length) {
      await connection.rollback();
      return res.status(404).json({ success: false, message: 'Student not found' });
    }

    const { user_id: userId, photograph } = rows[0];
    const studentId = Number(req.params.id);

    await deleteForeignKeyReferences(connection, 'students', studentId, 'student_id');
    await connection.query('DELETE FROM students WHERE id = ?', [studentId]);
    await deleteForeignKeyReferences(connection, 'users', userId, 'user_id');
    await connection.query('DELETE FROM users WHERE id = ?', [userId]);

    await connection.commit();
    deletePhotoFile(photograph);
    res.status(200).json({ success: true, message: 'Student deleted successfully' });
  } catch (error) {
    await connection.rollback();
    if (error.status === 409)
      return res.status(409).json({ success: false, message: error.message });
    if (error.code === 'ER_ROW_IS_REFERENCED_2')
      return res.status(409).json({ success: false, message: `Cannot delete: ${error.sqlMessage || error.message}` });
    res.status(500).json({ success: false, message: error.message });
  } finally {
    connection.release();
  }
};

// ─── Helpers ─────────────────────────────────────────────────────────────────

async function bad(connection, res, message) {
  await connection.rollback();
  connection.release();
  return res.status(400).json({ success: false, message });
}
