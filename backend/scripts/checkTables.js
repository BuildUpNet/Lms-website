import db from '../config/db.js';

const [s1] = await db.query('DESCRIBE employee_duty_schedules');
console.log('employee_duty_schedules:', s1.map(c => `${c.Field} ${c.Type}`));

const [s2] = await db.query('DESCRIBE employee_duty_schedule_slots');
console.log('employee_duty_schedule_slots:', s2.map(c => `${c.Field} ${c.Type}`));

process.exit(0);
