import db from "../config/db.js";
import { permissionCatalog } from "../services/permissions.js";
import { replaceTeacherBatchAccess } from "../services/teacherBatchAccess.js";

const parseRoleId = (value) => {
  const id = Number(value);
  return Number.isSafeInteger(id) && id > 0 ? id : null;
};

const isValidName = (value) =>
  typeof value === "string" && value.trim().length >= 2 && value.trim().length <= 80;

const getRoleKey = (name) => {
  const slug = name
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")
    .slice(0, 52);
  return slug ? `custom-${slug}` : null;
};

export const getRoleAccess = async (_req, res) => {
  try {
    const [roles] = await db.query(
      `SELECT r.id, r.role_key, r.display_name, r.is_system, r.created_at,
              COUNT(DISTINCT u.id) AS member_count
       FROM permission_roles r
       LEFT JOIN users u
       ON (r.is_system = 1 AND u.role = r.role_key)
       OR (r.is_system = 0 AND u.permission_role_id = r.id AND u.role IN ('teacher', 'staff'))
       GROUP BY r.id
       ORDER BY r.is_system DESC, r.display_name`
    );
    const [grants] = await db.query(
      "SELECT role_id, permission_key FROM permission_role_grants"
    );
    const grantsByRole = new Map();
    for (const grant of grants) {
      const permissions = grantsByRole.get(grant.role_id) || {};
      permissions[grant.permission_key] = true;
      grantsByRole.set(grant.role_id, permissions);
    }

    return res.status(200).json({
      success: true,
      data: {
        permissions: permissionCatalog,
        roles: roles.map((role) => ({
          ...role,
          is_system: Boolean(role.is_system),
          member_count: Number(role.member_count),
          permissions: grantsByRole.get(role.id) || {},
        })),
      },
    });
  } catch (error) {
    console.error("Failed to load role access settings:", error);
    return res.status(500).json({ success: false, message: "Failed to load roles and permissions." });
  }
};

export const getRoleUsers = async (req, res) => {
  const allowedAccountRoles = new Set(["teacher", "staff"]);
  const accountRole = typeof req.query.account_role === "string" ? req.query.account_role : "";
  const courseId = req.query.course_id ? parseRoleId(req.query.course_id) : null;
  const requestedAdditionalRoleId = typeof req.query.additional_role_id === "string"
    ? req.query.additional_role_id
    : "";
  const additionalRoleId = requestedAdditionalRoleId && requestedAdditionalRoleId !== "none"
    ? parseRoleId(requestedAdditionalRoleId)
    : null;
  const noAdditionalRole = requestedAdditionalRoleId === "none";
  const requestedPage = Number(req.query.page || 1);
  const page = Number.isSafeInteger(requestedPage) && requestedPage > 0 ? requestedPage : 1;
  const pageSize = 50;
  const search = typeof req.query.search === "string" ? req.query.search.trim().slice(0, 100) : "";

  if (
    (accountRole && !allowedAccountRoles.has(accountRole)) ||
    (req.query.course_id && !courseId) ||
    (courseId && accountRole !== "teacher") ||
    (requestedAdditionalRoleId && !noAdditionalRole && !additionalRoleId)
  ) {
    return res.status(400).json({ success: false, message: "Choose valid account type, course, and additional role filters." });
  }

  const conditions = ["u.role IN ('teacher', 'staff')"];
  const values = [];
  if (accountRole) {
    conditions.push("u.role = ?");
    values.push(accountRole);
  }
  if (courseId) {
    conditions.push(`EXISTS (
      SELECT 1
      FROM teachers teacher_course
      INNER JOIN teacher_batch_access access ON access.teacher_id = teacher_course.id
      INNER JOIN batches b ON b.id = access.batch_id
      WHERE teacher_course.user_id = u.id AND b.course_id = ?
    )`);
    values.push(courseId);
  }
  if (noAdditionalRole) {
    conditions.push(`(
      u.permission_role_id IS NULL
      OR EXISTS (
        SELECT 1
        FROM permission_roles default_assignment
        WHERE default_assignment.id = u.permission_role_id
          AND default_assignment.is_system = 1
          AND default_assignment.role_key = u.role
      )
    )`);
  } else if (additionalRoleId) {
    conditions.push(`(
      u.permission_role_id = ?
      AND EXISTS (
        SELECT 1
        FROM permission_roles additional_assignment
        WHERE additional_assignment.id = u.permission_role_id
          AND additional_assignment.is_system = 0
      )
    )`);
    values.push(additionalRoleId);
  }
  if (search) {
    conditions.push("u.username LIKE ?");
    values.push(`%${search}%`);
  }
  const whereClause = conditions.length ? `WHERE ${conditions.join(" AND ")}` : "";

  try {
    const [countRows] = await db.query(
      `SELECT COUNT(*) AS total
       FROM users u
       ${whereClause}`,
      values
    );
    const total = Number(countRows[0]?.total || 0);
    const totalPages = Math.max(1, Math.ceil(total / pageSize));
    const currentPage = Math.min(page, totalPages);
    const offset = (currentPage - 1) * pageSize;
    const [users] = await db.query(
      `SELECT u.id, u.username, u.role AS account_role, u.status,
              assigned.id AS permission_role_id,
              COALESCE(assigned.display_name, default_role.display_name) AS permission_role_name
       FROM users u
       LEFT JOIN permission_roles assigned ON assigned.id = u.permission_role_id
       LEFT JOIN permission_roles default_role ON default_role.role_key = u.role
       ${whereClause}
       ORDER BY u.role, u.username
       LIMIT ? OFFSET ?`,
      [...values, pageSize, offset]
    );
    return res.status(200).json({
      success: true,
      data: { users, pagination: { page: currentPage, page_size: pageSize, total, total_pages: totalPages } },
    });
  } catch (error) {
    console.error("Failed to load role assignment accounts:", error);
    return res.status(500).json({ success: false, message: "Failed to load accounts." });
  }
};

export const getBatchAccess = async (_req, res) => {
  try {
    const [courses] = await db.query(
      "SELECT id, course_name FROM courses ORDER BY course_name"
    );
    const [batches] = await db.query(
      `SELECT b.id, b.course_id, b.batch_name
       FROM batches b
       ORDER BY b.course_id, b.batch_name`
    );
    const [teachers] = await db.query(
      `SELECT t.id AS teacher_id, t.user_id, u.username, t.first_name, t.last_name
       FROM teachers t
       INNER JOIN users u ON u.id = t.user_id
       ORDER BY t.first_name, t.last_name, u.username`
    );
    const [assignments] = await db.query(
      "SELECT teacher_id, batch_id FROM teacher_batch_access ORDER BY teacher_id, batch_id"
    );
    const batchesByTeacher = new Map();
    for (const assignment of assignments) {
      const teacherBatches = batchesByTeacher.get(assignment.teacher_id) || [];
      teacherBatches.push(Number(assignment.batch_id));
      batchesByTeacher.set(assignment.teacher_id, teacherBatches);
    }
    return res.status(200).json({
      success: true,
      data: {
        courses,
        batches,
        teachers: teachers.map((teacher) => ({
          ...teacher,
          batch_ids: batchesByTeacher.get(teacher.teacher_id) || [],
        })),
      },
    });
  } catch (error) {
    console.error("Failed to load teacher batch access:", error);
    return res.status(500).json({ success: false, message: "Failed to load class and batch access." });
  }
};

export const updateTeacherBatchAccess = async (req, res) => {
  const teacherId = parseRoleId(req.params.teacherId);
  const batchIds = req.body?.batch_ids;
  if (
    !teacherId ||
    !Array.isArray(batchIds) ||
    batchIds.some((id) => !parseRoleId(id))
  ) {
    return res.status(400).json({ success: false, message: "Choose a teacher and valid batch list." });
  }

  let connection;
  try {
    connection = await db.getConnection();
    await connection.beginTransaction();
    const [teachers] = await connection.query(
      "SELECT id FROM teachers WHERE id = ? FOR UPDATE",
      [teacherId]
    );
    if (!teachers.length) {
      await connection.rollback();
      return res.status(404).json({ success: false, message: "Teacher not found." });
    }
    const saved = await replaceTeacherBatchAccess(connection, teacherId, batchIds);
    if (!saved) {
      await connection.rollback();
      return res.status(400).json({ success: false, message: "One or more selected batches were not found." });
    }
    await connection.commit();
    return res.status(200).json({ success: true, message: "Teacher batch access updated." });
  } catch (error) {
    if (connection) await connection.rollback();
    console.error("Failed to update teacher batch access:", error);
    return res.status(500).json({ success: false, message: "Failed to update teacher batch access." });
  } finally {
    if (connection) connection.release();
  }
};

export const createPermissionRole = async (req, res) => {
  const name = typeof req.body?.name === "string" ? req.body.name.trim() : "";
  if (!isValidName(name)) {
    return res.status(400).json({ success: false, message: "Role name must be between 2 and 80 characters." });
  }

  const roleKey = getRoleKey(name);
  if (!roleKey) {
    return res.status(400).json({ success: false, message: "Enter a role name containing letters or numbers." });
  }

  try {
    const [result] = await db.query(
      "INSERT INTO permission_roles (role_key, display_name, is_system) VALUES (?, ?, 0)",
      [roleKey, name]
    );
    return res.status(201).json({
      success: true,
      message: "Role created. Configure its additional permissions.",
      data: { id: result.insertId, role_key: roleKey, display_name: name, is_system: false },
    });
  } catch (error) {
    if (error.code === "ER_DUP_ENTRY") {
      return res.status(409).json({ success: false, message: "A role with that name already exists." });
    }
    console.error("Failed to create permission role:", error);
    return res.status(500).json({ success: false, message: "Failed to create role." });
  }
};

export const updatePermissionRole = async (req, res) => {
  const roleId = parseRoleId(req.params.roleId);
  const name = typeof req.body?.name === "string" ? req.body.name.trim() : "";
  if (!roleId || !isValidName(name)) {
    return res.status(400).json({ success: false, message: "Choose a valid role and a name between 2 and 80 characters." });
  }

  try {
    const [roles] = await db.query(
      "SELECT id FROM permission_roles WHERE id = ? AND is_system = 0 LIMIT 1",
      [roleId]
    );
    if (!roles.length) {
      return res.status(404).json({ success: false, message: "Access role not found." });
    }
    await db.query("UPDATE permission_roles SET display_name = ? WHERE id = ?", [name, roleId]);
    return res.status(200).json({ success: true, message: "Role name updated." });
  } catch (error) {
    console.error("Failed to update permission role:", error);
    return res.status(500).json({ success: false, message: "Failed to update role." });
  }
};

export const updateRolePermissions = async (req, res) => {
  const roleId = parseRoleId(req.params.roleId);
  const permissions = req.body?.permissions;
  const validKeys = new Set(permissionCatalog.map(({ key }) => key));
  if (!roleId || !Array.isArray(permissions) || permissions.some((key) => !validKeys.has(key))) {
    return res.status(400).json({ success: false, message: "Choose a valid role and permission list." });
  }

  const uniquePermissions = [...new Set(permissions)];
  let connection;
  try {
    connection = await db.getConnection();
    await connection.beginTransaction();
    const [roles] = await connection.query(
      "SELECT id, is_system, role_key FROM permission_roles WHERE id = ? FOR UPDATE",
      [roleId]
    );
    if (!roles.length) {
      await connection.rollback();
      return res.status(404).json({ success: false, message: "Role not found." });
    }
    if (roles[0].is_system && roles[0].role_key === "admin") {
      await connection.rollback();
      return res.status(400).json({ success: false, message: "Administrator access is fixed and cannot be removed." });
    }

    await connection.query("DELETE FROM permission_role_grants WHERE role_id = ?", [roleId]);
    if (uniquePermissions.length) {
      await connection.query(
        "INSERT INTO permission_role_grants (role_id, permission_key) VALUES ?",
        [uniquePermissions.map((permissionKey) => [roleId, permissionKey])]
      );
    }
    await connection.commit();
    return res.status(200).json({ success: true, message: "Role access permissions updated." });
  } catch (error) {
    if (connection) await connection.rollback();
    console.error("Failed to update role permissions:", error);
    return res.status(500).json({ success: false, message: "Failed to update role permissions." });
  } finally {
    if (connection) connection.release();
  }
};

export const deletePermissionRole = async (req, res) => {
  const roleId = parseRoleId(req.params.roleId);
  if (!roleId) {
    return res.status(400).json({ success: false, message: "Choose a valid role." });
  }

  let connection;
  try {
    connection = await db.getConnection();
    await connection.beginTransaction();
    const [roles] = await connection.query(
      "SELECT id, is_system FROM permission_roles WHERE id = ? LIMIT 1 FOR UPDATE",
      [roleId]
    );
    if (!roles.length || roles[0].is_system) {
      await connection.rollback();
      return res.status(404).json({ success: false, message: "Access role not found." });
    }
    await connection.query(
      "UPDATE users SET permission_role_id = NULL WHERE permission_role_id = ?",
      [roleId]
    );
    await connection.query("DELETE FROM permission_roles WHERE id = ?", [roleId]);
    await connection.commit();
    return res.status(200).json({
      success: true,
      message: "Role deleted. Assigned accounts now use their default role permissions.",
    });
  } catch (error) {
    if (connection) await connection.rollback();
    console.error("Failed to delete permission role:", error);
    return res.status(500).json({ success: false, message: "Failed to delete role." });
  } finally {
    if (connection) connection.release();
  }
};

export const assignUserPermissionRole = async (req, res) => {
  const userId = parseRoleId(req.params.userId);
  const roleId = req.body?.role_id === null ? null : parseRoleId(req.body?.role_id);
  if (!userId || (req.body?.role_id !== null && !roleId)) {
    return res.status(400).json({ success: false, message: "Choose a valid user and access role." });
  }

  let connection;
  try {
    connection = await db.getConnection();
    await connection.beginTransaction();
    let assignedRole = null;
    if (roleId) {
      const [roles] = await connection.query(
        "SELECT id, role_key, is_system FROM permission_roles WHERE id = ? LIMIT 1 FOR UPDATE",
        [roleId]
      );
      if (!roles.length || roles[0].role_key === "admin") {
        await connection.rollback();
        return res.status(400).json({ success: false, message: "Choose an assignable access role." });
      }
      assignedRole = roles[0];
    }

    const [users] = await connection.query("SELECT id, role FROM users WHERE id = ? LIMIT 1 FOR UPDATE", [userId]);
    if (!users.length) {
      await connection.rollback();
      return res.status(404).json({ success: false, message: "Account not found." });
    }
    if (users[0].role === "admin") {
      await connection.rollback();
      return res.status(400).json({ success: false, message: "Administrator accounts always retain full access." });
    }
    if (roleId && !assignedRole?.is_system && ["student", "parent"].includes(users[0].role)) {
      await connection.rollback();
      return res.status(400).json({ success: false, message: "Student and parent accounts use their default role permissions and cannot be assigned a custom access role." });
    }
    if (assignedRole?.is_system && assignedRole.role_key !== users[0].role) {
      await connection.rollback();
      return res.status(400).json({ success: false, message: "Default roles can only be assigned to accounts of the same type. Create another access role to assign it across account types." });
    }

    await connection.query("UPDATE users SET permission_role_id = ? WHERE id = ?", [roleId, userId]);
    await connection.commit();
    return res.status(200).json({ success: true, message: "Account access role updated." });
  } catch (error) {
    if (connection) await connection.rollback();
    console.error("Failed to assign account access role:", error);
    return res.status(500).json({ success: false, message: "Failed to update account access role." });
  } finally {
    if (connection) connection.release();
  }
};
