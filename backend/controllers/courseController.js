import db from '../config/db.js';

const parseCourseId = (value) => {
  const id = Number(value);
  return Number.isSafeInteger(id) && id > 0 ? id : null;
};

const isValidDate = (value) => {
  if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const date = new Date(`${value}T00:00:00Z`);
  return !Number.isNaN(date.getTime()) && date.toISOString().slice(0, 10) === value;
};

const validateBatchInput = (body, courseIdValue = body?.course_id) => {
  const courseId = parseCourseId(courseIdValue);
  const batchName = typeof body?.batch_name === 'string' ? body.batch_name.trim() : '';
  const startDate = body?.start_date;
  const endDate = body?.end_date;
  const startTime = body?.start_time;
  const endTime = body?.end_time;
  const status = body?.status || 'active';

  if (!courseId) return { error: 'Choose a valid course.' };
  if (!batchName || batchName.length > 100) {
    return { error: 'Batch name is required and must be 100 characters or fewer.' };
  }
  if (!['active', 'inactive'].includes(status)) {
    return { error: 'Choose a valid batch status.' };
  }
  if (!isValidDate(startDate) || !isValidDate(endDate) || endDate < startDate) {
    return { error: 'Enter valid batch dates, with the end date on or after the start date.' };
  }
  if (
    typeof startTime !== 'string' ||
    !/^([01]\d|2[0-3]):[0-5]\d$/.test(startTime) ||
    typeof endTime !== 'string' ||
    !/^([01]\d|2[0-3]):[0-5]\d$/.test(endTime) ||
    endTime <= startTime
  ) {
    return { error: 'Enter valid start and end times, with the end time later.' };
  }

  return { courseId, batchName, startDate, endDate, startTime, endTime, status };
};

const getBatchWithCourse = async (connection, batchId) => {
  const [batches] = await connection.query(
    `SELECT b.id, b.course_id, c.course_name, b.batch_name,
            DATE_FORMAT(b.start_date, '%Y-%m-%d') AS start_date,
            DATE_FORMAT(b.end_date, '%Y-%m-%d') AS end_date,
            TIME_FORMAT(b.start_time, '%H:%i') AS start_time,
            TIME_FORMAT(b.end_time, '%H:%i') AS end_time,
            b.status
     FROM batches b
     INNER JOIN courses c ON c.id = b.course_id
     WHERE b.id = ?`,
    [batchId]
  );
  return batches[0];
};

export const getCourses = async (req, res) => {
  try {
    const [courses] = await db.query('SELECT * FROM courses');
    res.status(200).json({ success: true, data: courses });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const getCourseBatches = async (req, res) => {
  const courseId = parseCourseId(req.params.id);
  if (!courseId) {
    return res.status(400).json({ success: false, message: 'Choose a valid course.' });
  }
  try {
    const [courses] = await db.query('SELECT id FROM courses WHERE id = ?', [courseId]);
    if (courses.length === 0) {
      return res.status(404).json({ success: false, message: 'Course not found.' });
    }
    const [batches] = await db.query(
      `SELECT id, course_id, batch_name,
              DATE_FORMAT(start_date, '%Y-%m-%d') AS start_date,
              DATE_FORMAT(end_date, '%Y-%m-%d') AS end_date,
              TIME_FORMAT(start_time, '%H:%i') AS start_time,
              TIME_FORMAT(end_time, '%H:%i') AS end_time,
              status
       FROM batches
       WHERE course_id = ?
       ORDER BY start_date DESC, batch_name`,
      [courseId]
    );
    return res.status(200).json({ success: true, data: batches });
  } catch (error) {
    console.error('Failed to load course batches:', error);
    return res.status(500).json({ success: false, message: 'Failed to load batches.' });
  }
};

export const createBatch = async (req, res) => {
  const input = validateBatchInput(req.body, req.params.id);
  if (input.error) return res.status(400).json({ success: false, message: input.error });
  const { courseId, batchName, startDate, endDate, startTime, endTime, status } = input;

  try {
    const [courses] = await db.query('SELECT id FROM courses WHERE id = ?', [courseId]);
    if (courses.length === 0) {
      return res.status(404).json({ success: false, message: 'Course not found.' });
    }
    const [existingBatches] = await db.query(
      'SELECT id FROM batches WHERE course_id = ? AND batch_name = ?',
      [courseId, batchName]
    );
    if (existingBatches.length) {
      return res.status(409).json({ success: false, message: 'A batch with this name already exists for the course.' });
    }

    const [result] = await db.query(
      `INSERT INTO batches (course_id, batch_name, start_date, end_date, start_time, end_time, status)
       VALUES (?, ?, ?, ?, ?, ?, ?)`,
      [courseId, batchName, startDate, endDate, startTime, endTime, status]
    );
    const [batches] = await db.query(
      `SELECT id, course_id, batch_name,
              DATE_FORMAT(start_date, '%Y-%m-%d') AS start_date,
              DATE_FORMAT(end_date, '%Y-%m-%d') AS end_date,
              TIME_FORMAT(start_time, '%H:%i') AS start_time,
              TIME_FORMAT(end_time, '%H:%i') AS end_time,
              status
       FROM batches WHERE id = ?`,
      [result.insertId]
    );
    return res.status(201).json({
      success: true,
      message: 'Batch created successfully.',
      data: batches[0],
    });
  } catch (error) {
    console.error('Failed to create course batch:', error);
    return res.status(500).json({ success: false, message: 'Failed to create batch.' });
  }
};

export const getAllBatches = async (_req, res) => {
  try {
    const [batches] = await db.query(
      `SELECT b.id, b.course_id, c.course_name, b.batch_name,
              DATE_FORMAT(b.start_date, '%Y-%m-%d') AS start_date,
              DATE_FORMAT(b.end_date, '%Y-%m-%d') AS end_date,
              TIME_FORMAT(b.start_time, '%H:%i') AS start_time,
              TIME_FORMAT(b.end_time, '%H:%i') AS end_time,
              b.status
       FROM batches b
       INNER JOIN courses c ON c.id = b.course_id
       ORDER BY c.course_name, b.start_date DESC, b.batch_name`
    );
    return res.status(200).json({ success: true, data: batches });
  } catch (error) {
    console.error('Failed to load batches:', error);
    return res.status(500).json({ success: false, message: 'Failed to load batches.' });
  }
};

export const createManagedBatch = async (req, res) => {
  const input = validateBatchInput(req.body);
  if (input.error) return res.status(400).json({ success: false, message: input.error });
  const { courseId, batchName, startDate, endDate, startTime, endTime, status } = input;

  try {
    const [courses] = await db.query('SELECT id FROM courses WHERE id = ?', [courseId]);
    if (!courses.length) {
      return res.status(404).json({ success: false, message: 'Course not found.' });
    }
    const [existingBatches] = await db.query(
      'SELECT id FROM batches WHERE course_id = ? AND batch_name = ?',
      [courseId, batchName]
    );
    if (existingBatches.length) {
      return res.status(409).json({ success: false, message: 'A batch with this name already exists for the course.' });
    }

    const [result] = await db.query(
      `INSERT INTO batches (course_id, batch_name, start_date, end_date, start_time, end_time, status)
       VALUES (?, ?, ?, ?, ?, ?, ?)`,
      [courseId, batchName, startDate, endDate, startTime, endTime, status]
    );
    return res.status(201).json({
      success: true,
      message: 'Batch created successfully.',
      data: await getBatchWithCourse(db, result.insertId),
    });
  } catch (error) {
    console.error('Failed to create batch:', error);
    return res.status(500).json({ success: false, message: 'Failed to create batch.' });
  }
};

export const updateBatch = async (req, res) => {
  const batchId = parseCourseId(req.params.id);
  if (!batchId) return res.status(400).json({ success: false, message: 'Choose a valid batch.' });
  const input = validateBatchInput(req.body);
  if (input.error) return res.status(400).json({ success: false, message: input.error });
  const { courseId, batchName, startDate, endDate, startTime, endTime, status } = input;

  try {
    const [batches] = await db.query('SELECT id FROM batches WHERE id = ?', [batchId]);
    if (!batches.length) return res.status(404).json({ success: false, message: 'Batch not found.' });

    const [courses] = await db.query('SELECT id FROM courses WHERE id = ?', [courseId]);
    if (!courses.length) return res.status(404).json({ success: false, message: 'Course not found.' });

    const [existingBatches] = await db.query(
      'SELECT id FROM batches WHERE course_id = ? AND batch_name = ? AND id <> ?',
      [courseId, batchName, batchId]
    );
    if (existingBatches.length) {
      return res.status(409).json({ success: false, message: 'A batch with this name already exists for the course.' });
    }

    await db.query(
      `UPDATE batches
       SET course_id = ?, batch_name = ?, start_date = ?, end_date = ?,
           start_time = ?, end_time = ?, status = ?
       WHERE id = ?`,
      [courseId, batchName, startDate, endDate, startTime, endTime, status, batchId]
    );
    return res.status(200).json({
      success: true,
      message: 'Batch updated successfully.',
      data: await getBatchWithCourse(db, batchId),
    });
  } catch (error) {
    console.error('Failed to update batch:', error);
    return res.status(500).json({ success: false, message: 'Failed to update batch.' });
  }
};

export const deleteBatch = async (req, res) => {
  const batchId = parseCourseId(req.params.id);
  if (!batchId) return res.status(400).json({ success: false, message: 'Choose a valid batch.' });

  let connection;
  try {
    connection = await db.getConnection();
    await connection.beginTransaction();
    const [batches] = await connection.query('SELECT id FROM batches WHERE id = ? FOR UPDATE', [batchId]);
    if (!batches.length) {
      await connection.rollback();
      return res.status(404).json({ success: false, message: 'Batch not found.' });
    }

    const [studentLinks] = await connection.query(
      'SELECT COUNT(*) AS count FROM student_batches WHERE batch_id = ?',
      [batchId]
    );
    const [contentLinks] = await connection.query(
      'SELECT COUNT(*) AS count FROM batch_subjects WHERE batch_id = ?',
      [batchId]
    );
    if (Number(studentLinks[0].count) > 0 || Number(contentLinks[0].count) > 0) {
      await connection.rollback();
      return res.status(409).json({
        success: false,
        message: 'This batch is still linked to students or course content. Remove those links before deleting it.',
      });
    }

    await connection.query('DELETE FROM teacher_batch_access WHERE batch_id = ?', [batchId]);
    await connection.query('DELETE FROM batches WHERE id = ?', [batchId]);
    await connection.commit();
    return res.status(200).json({ success: true, message: 'Batch removed successfully.' });
  } catch (error) {
    if (connection) await connection.rollback();
    if (error.code === 'ER_ROW_IS_REFERENCED_2' || error.errno === 1451) {
      return res.status(409).json({
        success: false,
        message: 'This batch is still linked to students or course content. Remove those links before deleting it.',
      });
    }
    console.error('Failed to delete batch:', error);
    return res.status(500).json({ success: false, message: 'Failed to remove batch.' });
  } finally {
    if (connection) connection.release();
  }
};

export const createCourse = async (req, res) => {
  try {
    const { course_name, description, duration, fee, discount_percent, status } = req.body;

    if (!course_name) {
      return res.status(400).json({ success: false, message: 'Course name is required' });
    }

    const courseFee = Number(fee);
    const discountPercent = discount_percent === undefined ? 0 : Number(discount_percent);
    if (fee === undefined || fee === null || fee === '' || !Number.isFinite(courseFee) || courseFee < 0) {
      return res.status(400).json({ success: false, message: 'A valid course fee is required' });
    }
    if (!Number.isFinite(discountPercent) || discountPercent < 0 || discountPercent > 100) {
      return res.status(400).json({ success: false, message: 'Discount must be between 0 and 100 percent' });
    }

    const [result] = await db.query(
      `INSERT INTO courses (course_name, description, duration, fee, discount_percent, status) VALUES (?, ?, ?, ?, ?, ?)`,
      [course_name, description || null, duration || null, courseFee, discountPercent, status || 'active']
    );

    res.status(201).json({
      success: true,
      message: 'Course created successfully',
      data: { id: result.insertId, course_name, fee: courseFee, discount_percent: discountPercent },
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const updateCourse = async (req, res) => {
  try {
    const { id } = req.params;
    const { course_name, description, duration, fee, discount_percent, status } = req.body;

    if (!course_name) {
      return res.status(400).json({ success: false, message: 'Course name is required' });
    }

    const courseFee = fee === undefined || fee === null || fee === '' ? null : Number(fee);
    const discountPercent = discount_percent === undefined || discount_percent === null || discount_percent === ''
      ? null
      : Number(discount_percent);
    if (courseFee !== null && (!Number.isFinite(courseFee) || courseFee < 0)) {
      return res.status(400).json({ success: false, message: 'Course fee must be a non-negative number' });
    }
    if (discountPercent !== null && (!Number.isFinite(discountPercent) || discountPercent < 0 || discountPercent > 100)) {
      return res.status(400).json({ success: false, message: 'Discount must be between 0 and 100 percent' });
    }

    await db.query(
      `UPDATE courses
       SET course_name=?, description=?, duration=?, fee=COALESCE(?, fee),
           discount_percent=COALESCE(?, discount_percent), status=?
       WHERE id=?`,
      [course_name, description, duration, courseFee, discountPercent, status, id]
    );

    const [courses] = await db.query('SELECT * FROM courses WHERE id = ?', [id]);
    if (courses.length === 0) {
      return res.status(404).json({ success: false, message: 'Course not found' });
    }

    res.status(200).json({
      success: true,
      message: 'Course updated successfully',
      data: courses[0],
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const deleteCourse = async (req, res) => {
  const connection = await db.getConnection();
  try {
    await connection.beginTransaction();

    const { id } = req.params;

    const [rows] = await connection.query('SELECT id FROM courses WHERE id = ?', [id]);
    if (rows.length === 0) {
      await connection.rollback();
      return res.status(404).json({ success: false, message: 'Course not found' });
    }

    await connection.query(
      `DELETE tba
       FROM teacher_batch_access tba
       INNER JOIN batches b ON b.id = tba.batch_id
       WHERE b.course_id = ?`,
      [id]
    );

    // Delete dependent batches first (FK constraint)
    await connection.query('DELETE FROM batches WHERE course_id = ?', [id]);

    // Now delete the course
    await connection.query('DELETE FROM courses WHERE id = ?', [id]);

    await connection.commit();
    res.status(200).json({ success: true, message: 'Course deleted successfully' });
  } catch (error) {
    await connection.rollback();
    res.status(500).json({ success: false, message: error.message });
  } finally {
    connection.release();
  }
};
