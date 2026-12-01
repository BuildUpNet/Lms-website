import db from '../config/db.js';

const userId = 2; // teacher01

// Check employee.schedule grant
const [scheduleGrants] = await db.query(
  `SELECT pr.role_key, prg.permission_key 
   FROM permission_role_grants prg
   JOIN permission_roles pr ON pr.id = prg.role_id
   WHERE prg.permission_key = 'employee.schedule'`
);
console.log('employee.schedule grants:', scheduleGrants);

// Check users table for permission_role_id column
const [cols] = await db.query(`SHOW COLUMNS FROM users`);
console.log('users columns:', cols.map(c => c.Field));

process.exit(0);
