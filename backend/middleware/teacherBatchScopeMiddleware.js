import db from "../config/db.js";

export const teacherBatchScopeMiddleware = async (req, res, next) => {
  if (!req.user) {
    return res.status(401).json({ success: false, message: "Not authenticated." });
  }
  if (req.user.role === "admin") return next();
  if (req.user.role !== "teacher") {
    return res.status(403).json({ success: false, message: "Access is limited to administrator or assigned teacher accounts." });
  }

  try {
    const [teachers] = await db.query(
      "SELECT id FROM teachers WHERE user_id = ? LIMIT 1",
      [req.user.user_id]
    );
    if (!teachers.length) {
      return res.status(403).json({ success: false, message: "Teacher profile is required for batch-scoped access." });
    }

    req.teacherId = teachers[0].id;
    if (req.method === "POST") {
      return res.status(403).json({ success: false, message: "Only administrators can create student accounts." });
    }

    if (req.params.id) {
      const [students] = await db.query(
        `SELECT s.id
         FROM students s
         WHERE s.id = ?
           AND EXISTS (
             SELECT 1
             FROM student_batches sb
             INNER JOIN teacher_batch_access tba ON tba.batch_id = sb.batch_id
             WHERE sb.student_id = s.id AND tba.teacher_id = ?
           )
         LIMIT 1`,
        [req.params.id, req.teacherId]
      );
      if (!students.length) {
        return res.status(404).json({ success: false, message: "Student not found in your assigned batches." });
      }
    }
    return next();
  } catch (error) {
    console.error("Failed to verify teacher batch access:", error);
    return res.status(500).json({ success: false, message: "Could not verify batch access." });
  }
};
