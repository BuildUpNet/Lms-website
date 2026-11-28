import db from "../config/db.js";

export const permissionCatalog = [
  { key: "resource.dashboard", label: "Admin dashboard", group: "Admin resources", description: "View institute-wide admin dashboard information." },
  { key: "resource.students", label: "Students", group: "Admin resources", description: "View and manage student records." },
  { key: "resource.results", label: "Results", group: "Admin resources", description: "View results and upload result data." },
  { key: "resource.courses", label: "Courses", group: "Admin resources", description: "View and manage course listings." },
  { key: "resource.staff", label: "Staff", group: "Admin resources", description: "View and manage staff records." },
  { key: "resource.faculty", label: "Faculty", group: "Admin resources", description: "View and manage teacher records." },
  { key: "resource.gallery", label: "Gallery", group: "Admin resources", description: "View and manage gallery images." },
  { key: "resource.hero_banners", label: "Hero banners", group: "Admin resources", description: "View and manage website hero banners." },
  { key: "resource.duty_schedules", label: "Duty schedules", group: "Admin resources", description: "View and manage employee duty schedules." },
  { key: "employee.dashboard", label: "Employee dashboard", group: "Teacher & staff portal", description: "Open the teacher or staff dashboard." },
  { key: "employee.profile", label: "My profile", group: "Teacher & staff portal", description: "View employee profile details." },
  { key: "employee.attendance", label: "Attendance", group: "Teacher & staff portal", description: "View attendance and punch in or out." },
  { key: "employee.results", label: "Results", group: "Teacher & staff portal", description: "View and upload class results." },
  { key: "employee.leave", label: "Leave management", group: "Teacher & staff portal", description: "View leave details and submit requests." },
  { key: "employee.schedule", label: "Duty schedule", group: "Teacher & staff portal", description: "View assigned duty schedules." },
  { key: "employee.documents", label: "My documents", group: "Teacher & staff portal", description: "View employee documents." },
  { key: "employee.announcements", label: "Announcements", group: "Teacher & staff portal", description: "View institute announcements." },
  { key: "employee.student_queries", label: "Student queries", group: "Teacher & staff portal", description: "View and respond to student queries." },
  { key: "employee.help", label: "HR help desk", group: "Teacher & staff portal", description: "View and submit HR help requests." },
  { key: "employee.content", label: "Content upload", group: "Teacher & staff portal", description: "Upload teaching content." },
  { key: "employee.settings", label: "Settings", group: "Teacher & staff portal", description: "View account preferences and settings." },
  { key: "student.dashboard", label: "Student dashboard", group: "Student portal", description: "Open the student dashboard." },
  { key: "student.courses", label: "My courses", group: "Student portal", description: "View enrolled courses." },
  { key: "student.study_material", label: "Study material", group: "Student portal", description: "View study materials." },
  { key: "student.tests", label: "Tests & exams", group: "Student portal", description: "View tests and exam information." },
  { key: "student.analysis", label: "Analysis", group: "Student portal", description: "View performance analysis." },
  { key: "student.support", label: "Student support", group: "Student portal", description: "Access student support." },
  { key: "student.question_bank", label: "Question bank", group: "Student portal", description: "Access the question bank." },
  { key: "student.schedule", label: "Class schedule", group: "Student portal", description: "View the class schedule." },
  { key: "student.lectures", label: "Recorded lectures", group: "Student portal", description: "View recorded lectures." },
  { key: "student.attendance", label: "Attendance", group: "Student portal", description: "View student attendance." },
  { key: "student.results", label: "Results", group: "Student portal", description: "View published results." },
  { key: "student.profile", label: "My profile", group: "Student portal", description: "View student profile details." },
  { key: "parent.dashboard", label: "Parent dashboard", group: "Parent portal", description: "View linked student information and parent dashboard sections." },
];

const permissionKeys = permissionCatalog.map(({ key }) => key);

const emptyPermissions = () => Object.fromEntries(permissionKeys.map((key) => [key, false]));

export const getUserPermissions = async (userId, role) => {
  if (role === "admin") {
    return Object.fromEntries(permissionKeys.map((key) => [key, true]));
  }

  const [rows] = await db.query(
    `SELECT grant_row.permission_key
     FROM users u
     JOIN permission_roles default_role ON default_role.role_key = u.role
     LEFT JOIN permission_roles assigned_role
       ON assigned_role.id = u.permission_role_id
       AND u.role NOT IN ('student', 'parent')
     JOIN permission_role_grants grant_row
       ON grant_row.role_id = default_role.id
       OR grant_row.role_id = assigned_role.id
     WHERE u.id = ?`,
    [userId]
  );
  const permissions = emptyPermissions();
  for (const row of rows) permissions[row.permission_key] = true;
  return permissions;
};

export const userHasPermission = async (userId, role, permissionKey) => {
  return userHasAnyPermission(userId, role, [permissionKey]);
};

export const userHasAnyPermission = async (userId, role, requestedKeys) => {
  if (role === "admin") return true;
  const allowedKeys = requestedKeys.filter((key) => permissionKeys.includes(key));
  if (!allowedKeys.length) return false;

  const [rows] = await db.query(
    `SELECT 1
     FROM users u
     JOIN permission_roles default_role ON default_role.role_key = u.role
     LEFT JOIN permission_roles assigned_role
       ON assigned_role.id = u.permission_role_id
       AND u.role NOT IN ('student', 'parent')
     JOIN permission_role_grants grant_row
       ON grant_row.role_id = default_role.id
       OR grant_row.role_id = assigned_role.id
     WHERE u.id = ? AND grant_row.permission_key IN (?)
     LIMIT 1`,
    [userId, allowedKeys]
  );
  return rows.length > 0;
};
