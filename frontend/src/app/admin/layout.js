"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import ProtectedRoute from "@/components/ProtectedRoute";
import { useLogout } from "@/hooks/useLogout";
import { authAPI, employeeDutyScheduleAPI, studentAPI } from "@/services/api";
import { FaArrowLeft } from "react-icons/fa6";
import {
  FiBell,
  FiBookOpen,
  FiBriefcase,
  FiCalendar,
  FiCheckCircle,
  FiCheckSquare,
  FiChevronDown,
  FiColumns,
  FiFileText,
  FiGrid,
  FiHelpCircle,
  FiHome,
  FiImage,
  FiLogOut,
  FiMenu,
  FiSettings,
  FiShield,
  FiUpload,
  FiUser,
  FiUserPlus,
  FiUsers,
  FiVolume2,
  FiClock,
} from "react-icons/fi";
import EmployeeDashboard from "@/components/EmployeeDashboard";
import StudentDashboard   from "@/app/student/dashboard/page";
import StudentCourses     from "@/app/student/courses/page";
import StudentMaterial    from "@/app/student/study-material/page";
import StudentSchedule    from "@/app/student/schedule/page";
import StudentLectures    from "@/app/student/lectures/page";
import StudentAttendance  from "@/app/student/attendance/page";
import StudentResults     from "@/app/student/results/page";
import StudentProfile     from "@/app/student/profile/page";

const navItems = [
  {
    label: "Dashboard",
    href: "/admin",
    permission: "resource.dashboard",
    icon: FiHome,
  },
  {
    label: "Students",
    href: "/admin/students",
    permission: "resource.students",
    icon: FiUsers,
  },
  {
    label: "Results",
    href: "/admin/results",
    permission: "resource.results",
    icon: FiCheckSquare,
  },
  {
    label: "Courses",
    href: "/admin/courses",
    permission: "resource.courses",
    icon: FiBookOpen,
  },
  {
    label: "Batches",
    href: "/admin/batches",
    permission: "resource.courses",
    icon: FiCalendar,
  },
  {
    label: "Staff",
    href: "/admin/staff",
    permission: "resource.staff",
    icon: FiBriefcase,
  },
  {
    label: "Faculty",
    href: "/admin/faculty",
    permission: "resource.faculty",
    icon: FiGrid,
  },
  {
    label: "Gallery",
    href: "/admin/gallery",
    permission: "resource.gallery",
    icon: FiImage,
  },
  {
    label: "Hero Banners",
    href: "/admin/hero-banners",
    permission: "resource.hero_banners",
    icon: FiColumns,
  },
  {
    label: "Duty Schedules",
    href: "/admin/duty-schedule",
    permission: "resource.duty_schedules",
    icon: FiCalendar,
  },
  {
    label: "Parent Accounts",
    href: "/admin/parents",
    adminOnly: true,
    icon: FiUserPlus,
  },
  {
    label: "Roles & Permissions",
    href: "/admin/roles-permissions",
    adminOnly: true,
    icon: FiShield,
  },
];

const getAdminPermission = (pathname) => {
  if (pathname === "/admin") return "resource.dashboard";
  const item = navItems.find((navItem) => navItem.href !== "/admin" && pathname.startsWith(navItem.href));
  return item?.permission || (item?.adminOnly ? "admin.roles" : "resource.dashboard");
};

const previewIcons = {
  home: navItems[0].icon,
  students: navItems[1].icon,
  results: navItems[2].icon,
  courses: navItems[3].icon,
  batches: navItems[4].icon,
  staff: navItems[5].icon,
  faculty: navItems[6].icon,
  gallery: navItems[7].icon,
  banners: navItems[8].icon,
  dutySchedules: navItems[9].icon,
  profile: FiUser,
  attendance: FiCalendar,
  schedule: FiClock,
  documents: FiFileText,
  announcements: FiVolume2,
  help: FiHelpCircle,
  upload: FiUpload,
  settings: FiSettings,
};

const teacherPreviewSections = [
  { title: "Overview", items: [{ id: "dashboard",     label: "Dashboard",        icon: previewIcons.home }] },
  {
    title: "My Work",
    items: [
      { id: "profile",       label: "My Pror ofile",       icon: previewIcons.profile },
      { id: "attendance",    label: "Attendance",        icon: previewIcons.attendance },
      { id: "results",       label: "Results",           icon: previewIcons.results },
      { id: "leave",         label: "Leave Management",  icon: previewIcons.schedule },
      { id: "schedule",      label: "Duty Schedule",     icon: previewIcons.schedule },
      { id: "documents",     label: "My Documents",      icon: previewIcons.documents },
    ],
  },
  {
    title: "Communication",   
    items: [
      { id: "announcements", label: "Announcements",  icon: previewIcons.announcements },
      { id: "help",          label: "HR Help Desk",   icon: previewIcons.help },
      { id: "content",       label: "Content Upload", icon: previewIcons.upload },
    ],
  },
  { title: "Preferences", items: [{ id: "settings", label: "Settings", icon: previewIcons.settings }] },
];

// staff has same sections as teacher (no "results" tab, filtered inside EmployeeDashboard)
const staffPreviewSections = teacherPreviewSections;

const roleMenuSections = {
  admin: [{ title: "", items: navItems }],
  student: [{
    title: "",
    items: [
      { id: "dashboard", label: "Dashboard",         icon: previewIcons.home },
      { id: "courses",   label: "My Courses",        icon: previewIcons.courses },
      { id: "material",  label: "Study Material",    icon: previewIcons.documents },
      { id: "schedule",  label: "Class Schedule",    icon: previewIcons.schedule },
      { id: "lectures",  label: "Recorded Lectures", icon: previewIcons.documents },
      { id: "attendance",label: "Attendance",        icon: previewIcons.attendance },
      { id: "results",   label: "Results",           icon: previewIcons.results },
      { id: "profile",   label: "My Profile",        icon: previewIcons.profile },
    ],
  }],
  teacher: teacherPreviewSections,
  staff:   staffPreviewSections,
};

export default function AdminLayout({ children }) {
  const pathname = usePathname();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const navRef = useRef(null);
  const settingsSectionRef = useRef(null);
  const [previewRole, setPreviewRole] = useState("admin");
  const [accessUser, setAccessUser] = useState(null);
  const [previewSection, setPreviewSection] = useState("dashboard");
  const [students, setStudents] = useState([]);
  const [studentsLoading, setStudentsLoading] = useState(false);
  const [studentsError, setStudentsError] = useState("");
  const [selectedStudentId, setSelectedStudentId] = useState("");
  const [previewEmployees, setPreviewEmployees] = useState([]);
  const [previewEmployeeId, setPreviewEmployeeId] = useState("");
  const [previewEmployeesLoading, setPreviewEmployeesLoading] = useState(false);
  const [previewEmployeesError, setPreviewEmployeesError] = useState("");
  const { loggingOut, handleLogout } = useLogout();
  const isAdminUser = accessUser?.role === "admin";
  const isPreviewingRole = isAdminUser && previewRole !== "admin";
  const visibleNavItems = navItems.filter((item) =>
    item.href === "/admin/roles-permissions"
      ? false
      : item.adminOnly ? isAdminUser : isAdminUser || Boolean(accessUser?.permissions?.[item.permission])
  );
  const menuSections = isPreviewingRole ? roleMenuSections[previewRole] : [{ title: "", items: visibleNavItems }];
  const requiredPermission = getAdminPermission(pathname);
  const returnPortal = accessUser?.role === "teacher"
    ? "/teacher/dashboard"
    : accessUser?.role === "staff"
      ? "/staff/dashboard"
      : accessUser?.role === "student"
        ? [
          ["student.dashboard", "/student/dashboard"],
          ["student.courses", "/student/courses"],
          ["student.study_material", "/student/study-material"],
          ["student.tests", "/student/tests"],
          ["student.analysis", "/student/analysis"],
          ["student.support", "/student/support"],
          ["student.question_bank", "/student/question-bank"],
          ["student.schedule", "/student/schedule"],
          ["student.lectures", "/student/lectures"],
          ["student.attendance", "/student/attendance"],
          ["student.results", "/student/results"],
          ["student.profile", "/student/profile"],
        ].find(([permission]) => accessUser.permissions?.[permission])?.[1]
        : null;

  useEffect(() => {
    let active = true;
    authAPI.getMe()
      .then((response) => {
        if (active && response.success && response.user) setAccessUser(response.user);
      })
      .catch((error) => console.error("Failed to load account permissions:", error));
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (previewRole !== "student") return undefined;
    let active = true;
    setStudentsLoading(true);
    setStudentsError("");

    studentAPI.getAll()
      .then((response) => {
        if (!response.success || !Array.isArray(response.data)) {
          throw new Error(response.message || "Could not load students");
        }
        if (active) setStudents(response.data);
      })
      .catch((error) => {
        console.error("Failed to load students for portal access:", error);
        if (active) setStudentsError("Could not load students. Please try again.");
      })
      .finally(() => {
        if (active) setStudentsLoading(false);
      });

    return () => {
      active = false;
    };
  }, [previewRole]);

  useEffect(() => {
    if (previewRole !== "teacher" && previewRole !== "staff") return undefined;
    let active = true;
    setPreviewEmployeesLoading(true);
    setPreviewEmployeesError("");

    employeeDutyScheduleAPI.getAll()
      .then((response) => {
        if (!response.success || !Array.isArray(response.data)) {
          throw new Error(response.message || "Could not load employees");
        }
        if (!active) return;
        const roleEmployees = response.data.filter((employee) =>
          employee.employee_type === previewRole && employee.status === "active"
        );
        setPreviewEmployees(roleEmployees);
        setPreviewEmployeeId((current) =>
          roleEmployees.some((employee) => String(employee.id) === current)
            ? current
            : String(roleEmployees[0]?.id || "")
        );
      })
      .catch((error) => {
        if (active) setPreviewEmployeesError(error.message || "Could not load employees");
      })
      .finally(() => {
        if (active) setPreviewEmployeesLoading(false);
      });

    return () => {
      active = false;
    };
  }, [previewRole]);

  const handleRoleChange = (role) => {
    setPreviewRole(role);
    setPreviewSection("dashboard");
    setSelectedStudentId("");
  };

  const handleSettingsToggle = () => {
    const shouldOpen = !settingsOpen;
    setSettingsOpen(shouldOpen);
    if (!shouldOpen) return;

    requestAnimationFrame(() => {
      const nav = navRef.current;
      const settingsSection = settingsSectionRef.current;
      if (!nav || !settingsSection) return;

      const navTop = nav.getBoundingClientRect().top;
      const settingsTop = settingsSection.getBoundingClientRect().top;
      nav.scrollTo({
        top: nav.scrollTop + settingsTop - navTop,
        behavior: "smooth",
      });
    });
  };

  const roleOptions = [
    { value: "admin",   label: "Main Menu" },
    { value: "student", label: "Student" },
    { value: "teacher", label: "Teacher" },
    { value: "staff",   label: "Staff"   },
  ];

  return (
    <ProtectedRoute allowedRoles={["admin"]} requiredPermission={requiredPermission}>
      <div className="min-h-screen bg-[#f7f8fc] flex">

      {/* ── Sidebar ──────────────────────────────────── */}
      {/* Mobile overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-20 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      <aside
        className={`fixed top-0 left-0 h-screen w-64 bg-[#1a1a2e] z-30 flex flex-col transition-transform duration-300
          ${sidebarOpen ? "translate-x-0" : "-translate-x-full"} lg:translate-x-0 lg:sticky lg:top-0 lg:h-screen`}
      >
        {/* Logo area */}
        <div className="flex items-center gap-3 px-5 py-5 border-b border-white/10">
          <div className="w-9 h-9 rounded-xl bg-[#C8102E] flex items-center justify-center flex-shrink-0">
            <FiCheckCircle className="h-5 w-5 text-white" aria-hidden="true" />
          </div>
          <div>
            <p className="text-white font-bold text-sm leading-tight">Lakshya Admin</p>
            <p className="text-gray-400 text-xs">Control Panel</p>
          </div>
        </div>

        {/* Nav links */}
        <nav ref={navRef} className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">

          {/* ── Role Switcher ── */}
          {isAdminUser && <>
          <p className="px-1 pb-2 text-[10px] font-semibold uppercase tracking-widest text-gray-500">
            View As
          </p>
          <label htmlFor="preview-role" className="sr-only">Choose a portal to preview</label>
          <select
            id="preview-role"
            value={previewRole}
            onChange={(event) => handleRoleChange(event.target.value)}
            className="mb-4 w-full rounded-md border-0 bg-transparent px-1 py-2 text-sm font-medium text-gray-300 transition hover:bg-white/5 hover:text-white focus:outline-none focus:ring-0"
          >
            {roleOptions.map(({ value, label }) => (
              <option key={value} value={value} className="bg-[#1a1a2e] text-gray-200">{label}</option>
            ))}
          </select>
          {previewRole === "student" && (
            <div className="mb-3">
              <label htmlFor="portal-student" className="sr-only">Choose student</label>
              <select
                id="portal-student"
                value={selectedStudentId}
                onChange={(event) => setSelectedStudentId(event.target.value)}
                disabled={studentsLoading || Boolean(studentsError)}
                className="w-full rounded-lg border border-white/10 bg-[#25253a] px-3 py-2 text-sm text-white focus:border-[#F5C518] focus:outline-none focus:ring-2 focus:ring-[#F5C518]/30 disabled:opacity-60"
              >
                <option value="">
                  {studentsLoading
                    ? "Loading students..."
                    : studentsError
                      ? "Students unavailable"
                      : students.length
                        ? "Choose a student"
                        : "No students found"}
                </option>
                {students.map((student) => (
                  <option key={student.id} value={student.id}>
                    {student.first_name} {student.last_name} · {student.admission_number}
                  </option>
                ))}
              </select>
              {studentsError && <p role="alert" className="mt-2 px-1 text-xs text-red-300">{studentsError}</p>}
            </div>
          )}
          {(previewRole === "teacher" || previewRole === "staff") && (
            <div className="mb-3">
              <label htmlFor="portal-employee" className="sr-only">Choose employee</label>
              <select
                id="portal-employee"
                value={previewEmployeeId}
                onChange={(event) => setPreviewEmployeeId(event.target.value)}
                disabled={previewEmployeesLoading || Boolean(previewEmployeesError) || !previewEmployees.length}
                className="w-full rounded-lg border border-white/10 bg-[#25253a] px-3 py-2 text-sm text-white focus:border-[#F5C518] focus:outline-none focus:ring-2 focus:ring-[#F5C518]/30 disabled:opacity-60"
              >
                <option value="">
                  {previewEmployeesLoading
                    ? "Loading employees..."
                    : previewEmployeesError
                      ? "Employees unavailable"
                      : previewEmployees.length
                        ? "Choose an employee"
                        : "No active employees"}
                </option>
                {previewEmployees.map((employee) => (
                  <option key={employee.id} value={employee.id}>
                    {employee.first_name} {employee.last_name || ""} · {employee.employee_id}
                  </option>
                ))}
              </select>
              {previewEmployeesError && <p role="alert" className="mt-2 px-1 text-xs text-red-300">{previewEmployeesError}</p>}
            </div>
          )}
          </>}
          {menuSections.map(({ title, items }, sectionIndex) => (
            <div key={title || sectionIndex} className={sectionIndex ? "mt-4" : ""}>
              {title && (
                <p className="px-3 pb-2 pt-1 text-[10px] font-semibold uppercase tracking-widest text-gray-500">
                  {title}
                </p>
              )}
              <div className="space-y-1">
                {items.map(({ id, label, href, icon, badge }) => {
                  const isActive = !isPreviewingRole && pathname === href;
                  const isPreviewActive = isPreviewingRole && previewSection === id;
                  const className = `flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 group relative w-full text-left
                    ${isActive || isPreviewActive
                      ? "bg-[#C8102E] text-white shadow-md shadow-red-900/30"
                      : "text-gray-400 hover:bg-white/5 hover:text-white"
                    }`;
                  const Icon = icon;
                  const content = (
                    <>
                      <Icon className="h-5 w-5 flex-shrink-0" aria-hidden="true" />
                      <span>{label}</span>
                      {badge && (
                        <span className="ml-auto rounded-full bg-[#F5C518] px-1.5 py-0.5 text-xs font-bold text-[#1a1a2e]">
                          {badge}
                        </span>
                      )}
                      {(isActive || isPreviewActive) && (
                        <span className="absolute right-0 top-1/2 -translate-y-1/2 w-1 h-6 bg-[#F5C518] rounded-l-full" />
                      )}
                    </>
                  );

                  // Preview roles — clickable buttons that switch content section
                  if (isPreviewingRole) {
                    return (
                      <button
                        key={label}
                        onClick={() => { setPreviewSection(id); setSidebarOpen(false); }}
                        className={className}
                      >
                        {content}
                      </button>
                    );
                  }

                  // Admin — normal links
                  return (
                    <Link
                      key={label}
                      href={href}
                      onClick={() => setSidebarOpen(false)}
                      className={className}
                    >
                      {content}
                    </Link>
                  );
                })}
              </div>
            </div>
          ))}
          {!isPreviewingRole && isAdminUser && (
            <div ref={settingsSectionRef} className="mt-4">
              <button
                type="button"
                onClick={handleSettingsToggle}
                aria-expanded={settingsOpen || pathname.startsWith("/admin/roles-permissions")}
                aria-controls="admin-settings-menu"
                className="flex w-full items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 text-left text-gray-400 hover:bg-white/5 hover:text-white"
              >
                <FiSettings className="h-5 w-5 flex-shrink-0" aria-hidden="true" />
                <span>Settings</span>
                <FiChevronDown
                  className={`ml-auto h-4 w-4 transition-transform ${settingsOpen || pathname.startsWith("/admin/roles-permissions") ? "rotate-180" : ""}`}
                  aria-hidden="true"
                />
              </button>
              {(settingsOpen || pathname.startsWith("/admin/roles-permissions")) && (
                <div id="admin-settings-menu" className="ml-4 mt-1 space-y-1 border-l border-white/10 pl-3">
                  <Link
                    href="/admin/roles-permissions"
                    onClick={() => setSidebarOpen(false)}
                    aria-current={pathname.startsWith("/admin/roles-permissions") ? "page" : undefined}
                    className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all
                      ${pathname.startsWith("/admin/roles-permissions")
                        ? "bg-[#C8102E] text-white"
                        : "text-gray-400 hover:bg-white/5 hover:text-white"
                      }`}
                  >
                    <span>Roles &amp; Permissions</span>
                  </Link>
                  <button
                    type="button"
                    disabled
                    title="Queries is coming soon"
                    className="flex w-full items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-gray-500 cursor-not-allowed"
                  >
                    <span>Queries</span>
                    <span className="ml-auto text-[10px] uppercase tracking-wide text-gray-500">Soon</span>
                  </button>
                  <button
                    type="button"
                    onClick={handleLogout}
                    disabled={loggingOut}
                    className="flex w-full items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-red-300 hover:bg-[#C8102E] hover:text-white transition-all disabled:cursor-wait disabled:opacity-60"
                  >
                    <span>{loggingOut ? "Logging out..." : "Logout"}</span>
                  </button>
                </div>
              )}
            </div>
          )}
        </nav>

        {/* Bottom — back to site */}
        <div className="px-3 py-4 border-t border-white/10 space-y-2">
          {!isAdminUser && returnPortal && (
            <Link href={returnPortal} className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-yellow-300 hover:bg-white/5 hover:text-white transition-all">
              <FaArrowLeft /> Back to {accessUser.role} portal
            </Link>
          )}
          <Link
            href="/"
            className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-gray-400 hover:bg-white/5 hover:text-white transition-all"
          >
            <FaArrowLeft/>
            Back to Website
          </Link>
          <div className="flex items-center gap-3 px-3 py-2.5 rounded-xl bg-white/5">
            <div className="w-8 h-8 rounded-full bg-[#C8102E] flex items-center justify-center text-white text-xs font-bold flex-shrink-0">
              A
            </div>
            <div className="min-w-0">
              <p className="text-white text-xs font-semibold truncate">Admin</p>
              <p className="text-gray-500 text-xs truncate">admin@lakshya.ac.in</p>
            </div>
          </div>
        </div>
      </aside>

      {/* ── Main area ────────────────────────────────── */}
      <div className="flex-1 flex flex-col min-w-0">

        {/* Top bar */}
        <header className="sticky top-0 z-10 bg-white border-b border-gray-200 shadow-sm">
          <div className="flex items-center justify-between px-4 sm:px-6 h-14">
            {/* Mobile hamburger */}
            <button
              className="lg:hidden p-2 rounded-lg text-gray-500 hover:bg-gray-100 transition-colors"
              onClick={() => setSidebarOpen(true)}
              aria-label="Open sidebar"
            >
              <FiMenu className="h-5 w-5" aria-hidden="true" />
            </button>

            {/* Page title from pathname */}
            <p className="text-sm font-semibold text-gray-700 capitalize lg:ml-0 ml-2">
              {pathname === "/admin"
                ? "Dashboard"
                : pathname.split("/").pop().replace(/-/g, " ")}
            </p>

            <div className="flex items-center gap-3">
              {/* Notification bell */}
              <button className="relative p-2 rounded-lg text-gray-500 hover:bg-gray-100 transition-colors" aria-label="Notifications">
                <FiBell className="h-5 w-5" aria-hidden="true" />
                <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-[#C8102E] rounded-full" />
              </button>

              {/* Logout button */}
              <button 
                onClick={handleLogout}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold text-red-600 bg-red-50 hover:bg-[#C8102E] hover:text-white border border-red-200/80 shadow-xs hover:shadow-md transition-all duration-200 cursor-pointer" 
                aria-label="Logout"
                title="Logout of session"
              >
                <FiLogOut className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Logout</span>
              </button>

              {/* Avatar */}
              <div className="w-8 h-8 rounded-full bg-[#C8102E] flex items-center justify-center text-white text-xs font-bold">
                A
              </div>
            </div>
          </div>
        </header>

        {/* Page content */}
        <main className="flex-1 overflow-auto">
          {!isPreviewingRole ? (
            /* Normal admin content */
            <div className="p-4 sm:p-6">{children}</div>

          ) : previewRole === "student" && !selectedStudentId ? (
            /* Student pill but no student chosen yet */
            <div className="flex flex-col items-center justify-center h-full min-h-[60vh] gap-4 text-center px-6">
              <div className="w-16 h-16 rounded-2xl bg-[#1a1a2e] flex items-center justify-center">
                <FiUsers className="h-8 w-8 text-gray-300" aria-hidden="true" />
              </div>
              <div>
                <p className="text-gray-800 font-semibold text-base">Select a student to preview</p>
                <p className="text-gray-400 text-sm mt-1">Choose a student from the sidebar to view their portal.</p>
              </div>
            </div>

          ) : previewRole === "student" ? (
            /* Student — render the right page component based on previewSection */
            <div className="p-4 sm:p-6">
              {previewSection === "dashboard"  && <StudentDashboard  studentId={selectedStudentId} />}
              {previewSection === "courses"    && <StudentCourses    studentId={selectedStudentId} />}
              {previewSection === "material"   && <StudentMaterial />}
              {previewSection === "schedule"   && <StudentSchedule />}
              {previewSection === "lectures"   && <StudentLectures />}
              {previewSection === "attendance" && <StudentAttendance />}
              {previewSection === "results"    && <StudentResults    studentId={selectedStudentId} />}
              {previewSection === "profile"    && <StudentProfile    studentId={selectedStudentId} />}
            </div>

          ) : previewRole === "teacher" ? (
            /* Teacher — EmployeeDashboard content only, section controlled by sidebar */
            <div className="p-4 sm:p-6">
              <EmployeeDashboard
                key={`teacher-${previewSection}`}
                allowedRoles={["teacher", "admin"]}
                noLayout
                defaultSection={previewSection}
                scheduleEmployeeType="teacher"
                scheduleEmployeeId={previewEmployeeId}
              />
            </div>

          ) : previewRole === "staff" ? (
            /* Staff — same as teacher without results tab */
            <div className="p-4 sm:p-6">
              <EmployeeDashboard
                key={`staff-${previewSection}`}
                allowedRoles={["staff", "admin"]}
                noLayout
                defaultSection={previewSection}
                scheduleEmployeeType="staff"
                scheduleEmployeeId={previewEmployeeId}
              />
            </div>

          ) : null}
        </main>
      </div>
      </div>
    </ProtectedRoute>
  );
}
