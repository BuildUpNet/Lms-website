import db from '../config/db.js';

try {
  // Test the full getDutySchedules query
  const [teachers] = await db.query(
    `SELECT 'teacher' AS employee_type, id, employee_id, first_name, last_name,
            specialization AS position, email, status
     FROM teachers ORDER BY first_name, last_name`
  );
  const [staff] = await db.query(
    `SELECT 'staff' AS employee_type, id, employee_id, first_name, last_name,
            designation AS position, email, status
     FROM staff ORDER BY first_name, last_name`
  );
  const [schedules] = await db.query(
    `SELECT id, employee_type, employee_id,
            DATE_FORMAT(effective_from, '%Y-%m-%d') AS effective_from,
            DATE_FORMAT(effective_to, '%Y-%m-%d') AS effective_to,
            updated_at
     FROM employee_duty_schedules`
  );

  const scheduleIds = schedules.map(s => s.id);
  let workingDays = [];

  if (scheduleIds.length) {
    const [wdRows] = await db.query(
      `SELECT schedule_id, day_of_week,
              TIME_FORMAT(start_time, '%H:%i') AS start_time,
              TIME_FORMAT(end_time, '%H:%i') AS end_time
       FROM employee_duty_schedule_days
       WHERE schedule_id IN (?)
       ORDER BY day_of_week`,
      [scheduleIds]
    );
    workingDays = wdRows;
  }

  console.log('Teachers:', teachers.length);
  console.log('Staff:', staff.length);
  console.log('Schedules:', schedules.length);
  console.log('Working days:', workingDays.length);
  console.log('All queries passed successfully.');
} catch (e) {
  console.error('Error:', e.message);
}

process.exit(0);
