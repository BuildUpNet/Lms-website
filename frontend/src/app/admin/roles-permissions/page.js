"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { permissionsAPI } from "@/services/api";
import { FiChevronDown } from "react-icons/fi";

const inputClass = "w-full rounded-xl border border-gray-200 bg-white px-3 py-2.5 text-sm text-gray-700 outline-none transition focus:border-[#C8102E] focus:ring-2 focus:ring-[#C8102E]/10";
const tabs = ["Roles", "Permissions", "Role assignments", "Teacher batches"];
const isAssignableAccount = (user) => ["teacher", "staff"].includes(user.account_role);
const permissionActions = [
  { key: "view", label: "View" },
  { key: "add", label: "Add" },
  { key: "edit", label: "Edit" },
  { key: "delete", label: "Delete" },
];
const permissionDisplayOptions = {
  "resource.dashboard": { label: "Admin dashboard", group: "Admin resources", description: "View institute-wide admin dashboard information." },
  "resource.students": { label: "Students", group: "Admin resources", description: "View and manage student records." },
  "resource.results": { label: "Results", group: "Admin resources", description: "View results and upload result data." },
  "resource.courses": { label: "Courses", group: "Admin resources", description: "View and manage course listings." },
  "resource.staff": { label: "Staff", group: "Admin resources", description: "View and manage staff records." },
  "resource.faculty": { label: "Faculty", group: "Admin resources", description: "View and manage teacher records." },
  "resource.gallery": { label: "Gallery", group: "Admin resources", description: "View and manage gallery images." },
  "resource.hero_banners": { label: "Hero banners", group: "Admin resources", description: "View and manage website hero banners." },
  "resource.duty_schedules": { label: "Duty schedules", group: "Admin resources", description: "View and manage employee duty schedules." },
  "employee.dashboard": { label: "Employee dashboard", group: "Teacher & staff portal", description: "Open the teacher or staff dashboard." },
  "employee.profile": { label: "My profile", group: "Teacher & staff portal", description: "View employee profile details." },
  "employee.attendance": { label: "Attendance", group: "Teacher & staff portal", description: "View attendance and punch in or out." },
  "employee.results": { label: "Results", group: "Teacher & staff portal", description: "View and upload class results." },
  "employee.leave": { label: "Leave management", group: "Teacher & staff portal", description: "View leave details and submit requests." },
  "employee.schedule": { label: "Duty schedule", group: "Teacher & staff portal", description: "View assigned duty schedules." },
  "employee.documents": { label: "My documents", group: "Teacher & staff portal", description: "View employee documents." },
  "employee.announcements": { label: "Announcements", group: "Teacher & staff portal", description: "View institute announcements." },
  "employee.student_queries": { label: "Student queries", group: "Teacher & staff portal", description: "View and respond to student queries." },
  "employee.help": { label: "HR help desk", group: "Teacher & staff portal", description: "View and submit HR help requests." },
  "employee.content": { label: "Content upload", group: "Teacher & staff portal", description: "Upload teaching content." },
  "employee.settings": { label: "Settings", group: "Teacher & staff portal", description: "View account preferences and settings." },
  "student.dashboard": { label: "Student dashboard", group: "Student portal", description: "Open the student dashboard." },
  "student.courses": { label: "My courses", group: "Student portal", description: "View enrolled courses." },
  "student.study_material": { label: "Study material", group: "Student portal", description: "View study materials." },
  "student.tests": { label: "Tests & exams", group: "Student portal", description: "View tests and exam information." },
  "student.analysis": { label: "Analysis", group: "Student portal", description: "View performance analysis." },
  "student.support": { label: "Student support", group: "Student portal", description: "Access student support." },
  "student.question_bank": { label: "Question bank", group: "Student portal", description: "Access the question bank." },
  "student.schedule": { label: "Class schedule", group: "Student portal", description: "View the class schedule." },
  "student.lectures": { label: "Recorded lectures", group: "Student portal", description: "View recorded lectures." },
  "student.attendance": { label: "Attendance", group: "Student portal", description: "View student attendance." },
  "student.results": { label: "Results", group: "Student portal", description: "View published results." },
  "student.profile": { label: "My profile", group: "Student portal", description: "View student profile details." },
  "parent.dashboard": { label: "Parent dashboard", group: "Parent portal", description: "View linked student information and parent dashboard sections." },
};

export default function RolesPermissionsPage() {
  const [data, setData] = useState({ permissions: [], roles: [], users: [] });
  const [selectedRoleId, setSelectedRoleId] = useState(null);
  const [draftPermissions, setDraftPermissions] = useState({});
  const [permissionEnabledOverrides, setPermissionEnabledOverrides] = useState({});
  const [permissionActionModes, setPermissionActionModes] = useState({});
  const [expandedPermissionModes, setExpandedPermissionModes] = useState({});
  const [activeTab, setActiveTab] = useState("Roles");
  const [newRoleName, setNewRoleName] = useState("");
  const [editingRoleId, setEditingRoleId] = useState(null);
  const [editingName, setEditingName] = useState("");
  const [searchText, setSearchText] = useState("");
  const [accessFilters, setAccessFilters] = useState({
    account_role: "",
    course_id: "",
    additional_role_id: "",
    search: "",
    page: 1,
  });
  const [pagination, setPagination] = useState({ page: 1, total_pages: 1, total: 0 });
  const [batchData, setBatchData] = useState({ courses: [], batches: [], teachers: [] });
  const [selectedTeacherId, setSelectedTeacherId] = useState("");
  const [batchClassId, setBatchClassId] = useState("");
  const [draftBatchIds, setDraftBatchIds] = useState([]);
  const [loading, setLoading] = useState(true);
  const [usersLoading, setUsersLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [savingUserId, setSavingUserId] = useState(null);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const usersRequestId = useRef(0);

  const loadData = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const [response, batchResponse] = await Promise.all([
        permissionsAPI.getAll(),
        permissionsAPI.getBatchAccess(),
      ]);
      if (!response.success || !response.data || !batchResponse.success || !batchResponse.data) {
        throw new Error(response.message || batchResponse.message || "Could not load roles and permissions.");
      }
      setData((current) => ({ ...current, ...response.data }));
      setBatchData(batchResponse.data);
      setSelectedRoleId((current) =>
        response.data.roles.some((role) => role.id === current)
          ? current
          : response.data.roles[0]?.id ?? null
      );
      setSelectedTeacherId((current) =>
        batchResponse.data.teachers.some((teacher) => String(teacher.teacher_id) === String(current))
          ? current
          : String(batchResponse.data.teachers[0]?.teacher_id || "")
      );
    } catch (requestError) {
      setError(requestError.message || "Could not load roles and permissions.");
    } finally {
      setLoading(false);
    }
  }, []);

  const loadUsers = useCallback(async () => {
    const requestId = ++usersRequestId.current;
    setUsersLoading(true);
    setError("");
    try {
      const response = await permissionsAPI.getUsers(accessFilters);
      if (!response.success || !response.data) {
        throw new Error(response.message || "Could not load accounts.");
      }
      if (requestId !== usersRequestId.current) return;
      setData((current) => ({ ...current, users: response.data.users.filter(isAssignableAccount) }));
      setPagination(response.data.pagination);
    } catch (requestError) {
      if (requestId === usersRequestId.current) {
        setError(requestError.message || "Could not load accounts.");
      }
    } finally {
      if (requestId === usersRequestId.current) setUsersLoading(false);
    }
  }, [accessFilters]);

  useEffect(() => {
    loadData();
  }, [loadData]);

  useEffect(() => {
    loadUsers();
  }, [loadUsers]);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setAccessFilters((current) => (
        current.search === searchText
          ? current
          : { ...current, search: searchText, page: 1 }
      ));
    }, 250);
    return () => window.clearTimeout(timer);
  }, [searchText]);

  const selectedRole = data.roles.find((role) => role.id === selectedRoleId) || null;
  const defaultRoles = data.roles.filter(
    (role) => role.is_system && role.role_key !== "student" && role.role_key !== "parent"
  );
  const additionalRoles = data.roles.filter((role) => !role.is_system);
  const displayedRoles = data.roles.filter(
    (role) => !role.is_system || (role.role_key !== "student" && role.role_key !== "parent")
  );
  const selectedAdditionalRole = additionalRoles.find((role) => role.id === selectedRoleId) || null;
  const selectedTeacher = batchData.teachers.find(
    (teacher) => String(teacher.teacher_id) === String(selectedTeacherId)
  ) || null;

  useEffect(() => {
    setDraftBatchIds(selectedTeacher?.batch_ids || []);
  }, [selectedTeacher]);

  useEffect(() => {
    setDraftPermissions(selectedRole?.permissions || {});
  }, [selectedRole]);

  const permissionGroups = useMemo(() => {
    const permissionsByKey = new Map(
      data.permissions.map((permission) => [
        permission.key || permission.permission_key,
        permission,
      ])
    );
    const catalogPermissions = Object.entries(permissionDisplayOptions).map(([key, option]) => ({
      ...(permissionsByKey.get(key) || {}),
      key,
      ...option,
    }));
    const additionalPermissions = data.permissions
      .filter((permission) => {
        const key = permission.key || permission.permission_key;
        return key && !permissionDisplayOptions[key];
      })
      .map((permission) => {
        const key = permission.key || permission.permission_key;
        return {
          ...permission,
          key,
          label: permission.label || permission.name || permission.description || key,
          group: permission.group || permission.group_name || "Other permissions",
          description: permission.description || "",
        };
      });

    return [...catalogPermissions, ...additionalPermissions].reduce((groups, permission) => {
      groups[permission.group] = [...(groups[permission.group] || []), permission];
      return groups;
    }, {});
  }, [data.permissions]);

  const visibleUsers = data.users;

  const runAction = async (action, successMessage) => {
    setError("");
    setNotice("");
    setSaving(true);
    try {
      const response = await action();
      if (!response.success) throw new Error(response.message || "Could not save changes.");
      setNotice(response.message || successMessage);
      await loadData();
      return true;
    } catch (requestError) {
      setError(requestError.message || "Could not save changes.");
      return false;
    } finally {
      setSaving(false);
    }
  };

  const createRole = async (event) => {
    event.preventDefault();
    if (!newRoleName.trim()) return;
    setError("");
    setNotice("");
    setSaving(true);
    try {
      const createResponse = await permissionsAPI.createRole(newRoleName.trim());
      if (!createResponse.success || !createResponse.data?.id) {
        throw new Error(createResponse.message || "Could not create the additional role.");
      }
      setNewRoleName("");
      await loadData();
      setSelectedRoleId(Number(createResponse.data.id));
      setActiveTab("Permissions");
    } catch (requestError) {
      setError(requestError.message || "Could not create the additional role.");
    } finally {
      setSaving(false);
    }
  };

  const saveRoleName = async (event) => {
    event.preventDefault();
    const saved = await runAction(
      () => permissionsAPI.updateRole(editingRoleId, editingName.trim()),
      "Role name updated."
    );
    if (saved) {
      setEditingRoleId(null);
      setEditingName("");
    }
  };

  const deleteRole = async (role) => {
    const assignedAccountsMessage = role.member_count === 1
      ? "1 assigned account will return to its default role permissions."
      : `${role.member_count} assigned accounts will return to their default role permissions.`;
    const confirmation = role.member_count > 0
      ? `Delete the ${role.display_name} role? ${assignedAccountsMessage} This cannot be undone.`
      : `Delete the ${role.display_name} role? This cannot be undone.`;
    if (!window.confirm(confirmation)) return;
    await runAction(() => permissionsAPI.deleteRole(role.id), "Role deleted.");
  };

  const savePermissions = async () => {
    if (!selectedRole) return;
    const granted = Object.entries(draftPermissions)
      .filter(([, enabled]) => enabled)
      .map(([key]) => key);
    setError("");
    setNotice("");
    setSaving(true);
    try {
      const response = await permissionsAPI.updatePermissions(selectedRole.id, granted);
      if (!response.success) throw new Error(response.message || "Could not save permissions.");
      await loadData();
      if (selectedRole.is_system) {
        setNotice(response.message || "Permissions updated.");
      } else {
        setAccessFilters({
          account_role: "",
          course_id: "",
          additional_role_id: "",
          search: "",
          page: 1,
        });
        setSearchText("");
        setActiveTab("Role assignments");
      }
    } catch (requestError) {
      setError(requestError.message || "Could not save permissions.");
    } finally {
      setSaving(false);
    }
  };

  const assignRole = async (user, value) => {
    setError("");
    setNotice("");
    setSavingUserId(user.id);
    try {
      const roleId = value ? Number(value) : null;
      const response = await permissionsAPI.assignUserRole(user.id, roleId);
      if (!response.success) throw new Error(response.message || "Could not update this account.");
      await Promise.all([loadData(), loadUsers()]);
    } catch (requestError) {
      setError(requestError.message || "Could not update this account.");
    } finally {
      setSavingUserId(null);
    }
  };

  const updateAccessFilter = (key, value) => {
    setAccessFilters((current) => ({
      ...current,
      [key]: value,
      page: 1,
      ...(key === "account_role" && value !== "teacher" ? { course_id: "" } : {}),
    }));
  };

  const saveTeacherBatches = async () => {
    if (!selectedTeacher) return;
    await runAction(
      () => permissionsAPI.updateTeacherBatchAccess(selectedTeacher.teacher_id, draftBatchIds),
      "Teacher batch access updated."
    );
  };

  const selectedIsAdmin = selectedRole?.role_key === "admin";

  return (
    <div className="space-y-6">
      {notice && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
          <section
            role="dialog"
            aria-modal="true"
            aria-labelledby="permission-success-title"
            className="w-full max-w-md rounded-2xl bg-white p-6 text-center shadow-2xl"
          >
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
              <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" d="m5 12 4 4L19 6" />
              </svg>
            </div>
            <h2 id="permission-success-title" className="mt-4 text-lg font-extrabold text-[#1a1a2e]">
              {notice.startsWith("Role created") ? "Role created" : "Changes saved"}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-gray-600">
              {notice.startsWith("Role created")
                ? notice.replace(/^Role created\.?\s*/, "") || "Configure its additional permissions before assigning users."
                : notice}
            </p>
            <button
              type="button"
              onClick={() => setNotice("")}
              className="mt-5 rounded-xl bg-[#C8102E] px-5 py-2.5 text-sm font-bold text-white transition hover:bg-[#a50d25]"
            >
              Done
            </button>
          </section>
        </div>
      )}
      {error && (
        <div role="alert" className="rounded-xl border border-red-100 bg-red-50 px-4 py-3 text-sm text-red-700">
          {error}
        </div>
      )}

      <header className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#C8102E]">Access control</p>
          <h1 className="mt-1 text-2xl font-extrabold tracking-tight text-[#1a1a2e]">Roles &amp; Permissions</h1>
          <p className="mt-1 max-w-2xl text-sm text-gray-500">Control which portal sections and admin resources each access role can use.</p>
        </div>
        <button type="button" onClick={loadData} disabled={loading} className="rounded-xl border border-gray-200 bg-white px-4 py-2.5 text-sm font-bold text-gray-700 transition hover:bg-gray-50 disabled:opacity-60">
          Refresh
        </button>
      </header>

      <div className="grid gap-3 sm:grid-cols-3">
        {[
          { label: "Built-in roles", value: defaultRoles.length, tone: "bg-blue-50 text-blue-700" },
          { label: "Managed sections", value: data.permissions.length, tone: "bg-violet-50 text-violet-700" },
          { label: "Accounts in current filter", value: pagination.total, tone: "bg-emerald-50 text-emerald-700" },
        ].map((stat) => (
          <div key={stat.label} className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
            <p className="text-xs font-semibold text-gray-500">{stat.label}</p>
            <p className={`mt-2 inline-flex rounded-lg px-2.5 py-1 text-xl font-extrabold ${stat.tone}`}>{loading ? "…" : stat.value}</p>
          </div>
        ))}
      </div>

      <div className="flex flex-wrap gap-2 border-b border-gray-200">
        {tabs.map((tab) => (
          <button key={tab} type="button" onClick={() => {
            setActiveTab(tab);
            if (tab === "Roles" && !displayedRoles.some((role) => role.id === selectedRoleId) && defaultRoles[0]) {
              setSelectedRoleId(defaultRoles[0].id);
            }
          }} className={`rounded-t-xl px-4 py-2.5 text-sm font-bold transition ${activeTab === tab ? "border-b-2 border-[#C8102E] text-[#C8102E]" : "text-gray-500 hover:text-gray-800"}`}>
            {tab}
          </button>
        ))}
      </div>

      {loading ? (
        <div className="space-y-3 rounded-2xl border border-gray-100 bg-white p-6">
          {[0, 1, 2].map((item) => <div key={item} className="h-12 animate-pulse rounded-xl bg-gray-100" />)}
        </div>
      ) : activeTab === "Roles" ? (
        <div className="grid items-start gap-5 xl:grid-cols-[minmax(280px,0.8fr)_minmax(0,1.3fr)]">
          <section className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
            <h2 className="text-base font-extrabold text-[#1a1a2e]">Portal and additional roles</h2>
            <p className="mt-1 text-xs text-gray-500">Built-in roles are fixed. Additional roles add permissions without changing a person&apos;s default portal access.</p>
            <div className="mt-4 space-y-2">
              {displayedRoles.map((role) => role.is_system ? (
                <div key={role.id} className="w-full rounded-xl border border-gray-100 bg-gray-50/70 p-3">
                  <span className="flex items-center justify-between gap-2">
                    <span className="truncate text-sm font-bold text-gray-800">{role.display_name}</span>
                    <span className="rounded-full bg-blue-50 px-2 py-0.5 text-[10px] font-bold text-blue-700">Built-in</span>
                  </span>
                  <span className="mt-1 block text-xs text-gray-500">{role.member_count} {role.member_count === 1 ? "account" : "accounts"}</span>
                </div>
              ) : (
                <button key={role.id} type="button" onClick={() => setSelectedRoleId(role.id)} className={`w-full rounded-xl border p-3 text-left transition ${selectedRoleId === role.id ? "border-[#C8102E]/30 bg-red-50/60" : "border-gray-100 hover:bg-gray-50"}`}>
                  <span className="flex items-center justify-between gap-2">
                    <span className="truncate text-sm font-bold text-gray-800">{role.display_name}</span>
                    <span className="rounded-full bg-violet-50 px-2 py-0.5 text-[10px] font-bold text-violet-700">Additional</span>
                  </span>
                  <span className="mt-1 block text-xs text-gray-500">{role.member_count} {role.member_count === 1 ? "account" : "accounts"}</span>
                </button>
              ))}
            </div>
          </section>

          <section className="space-y-5 rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
            {selectedAdditionalRole && (
              <div>
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <h2 className="text-lg font-extrabold text-[#1a1a2e]">{selectedAdditionalRole.display_name}</h2>
                    <p className="mt-1 text-xs text-gray-500">{selectedAdditionalRole.member_count} assigned account{selectedAdditionalRole.member_count === 1 ? "" : "s"}</p>
                  </div>
                  <div className="flex gap-2">
                    <button type="button" onClick={() => { setEditingRoleId(selectedAdditionalRole.id); setEditingName(selectedAdditionalRole.display_name); }} className="rounded-lg border border-gray-200 px-3 py-2 text-xs font-bold text-gray-700 hover:bg-gray-50">Rename</button>
                    <button type="button" onClick={() => deleteRole(selectedAdditionalRole)} disabled={saving} className="rounded-lg border border-red-100 px-3 py-2 text-xs font-bold text-red-600 hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-50">Delete</button>
                  </div>
                </div>
                {editingRoleId === selectedAdditionalRole.id && (
                  <form onSubmit={saveRoleName} className="mt-4 flex flex-wrap gap-2">
                    <input required minLength={2} maxLength={80} value={editingName} onChange={(event) => setEditingName(event.target.value)} className={`${inputClass} min-w-48 flex-1`} aria-label="New role name" />
                    <button type="submit" disabled={saving} className="rounded-xl bg-[#1a1a2e] px-4 py-2 text-sm font-bold text-white disabled:opacity-60">Save name</button>
                    <button type="button" onClick={() => setEditingRoleId(null)} className="rounded-xl border border-gray-200 px-4 py-2 text-sm font-bold text-gray-600">Cancel</button>
                  </form>
                )}
              </div>
            )}

            <form onSubmit={createRole} className="rounded-xl border border-dashed border-gray-200 bg-gray-50/60 p-4">
              <h3 className="text-sm font-extrabold text-gray-800">Create an additional role</h3>
              <p className="mt-1 text-xs text-gray-500">After creation, you&apos;ll go to Permissions to choose what it adds. You can assign it to staff or teachers afterward.</p>
              <div className="mt-3 flex flex-col gap-2 sm:flex-row">
                <input required minLength={2} maxLength={80} value={newRoleName} onChange={(event) => setNewRoleName(event.target.value)} placeholder="e.g. Academic Coordinator" className={`${inputClass} flex-1`} />
                <button type="submit" disabled={saving || !newRoleName.trim()} className="rounded-xl bg-[#C8102E] px-4 py-2.5 text-sm font-bold text-white transition hover:bg-[#a50d25] disabled:opacity-60">
                  {saving ? "Creating…" : "Create & configure"}
                </button>
              </div>
            </form>
          </section>
        </div>
      ) : activeTab === "Permissions" ? (
        <section className="rounded-2xl border border-gray-100 bg-white shadow-sm">
          <div className="flex flex-col justify-between gap-3 border-b border-gray-100 p-5 sm:flex-row sm:items-center">
            <div>
              <h2 className="text-base font-extrabold text-[#1a1a2e]">Manage permission access</h2>
              <p className="mt-1 text-xs text-gray-500">Default roles set baseline portal access. Permissions on custom roles are added on top and never remove that baseline.</p>
            </div>
            <div className="flex flex-wrap items-end gap-2">
              <label className="text-xs font-semibold text-gray-600">
                Role
                <select value={selectedRoleId || ""} onChange={(event) => setSelectedRoleId(Number(event.target.value))} className={`${inputClass} mt-1 min-w-48`}>
                  {data.roles.map((role) => <option key={role.id} value={role.id}>{role.display_name}{role.is_system ? " · Default" : " · Additional"}</option>)}
                </select>
              </label>
            </div>
          </div>
          {selectedIsAdmin && <p className="mx-5 mt-4 rounded-xl border border-amber-100 bg-amber-50 px-4 py-3 text-xs font-medium text-amber-800">Administrator accounts always retain full access to protect system management and prevent lockout.</p>}
          <div className="grid gap-5 p-5 lg:grid-cols-2">
            {Object.entries(permissionGroups).map(([groupName, permissions]) => (
              <section key={groupName} className="overflow-hidden rounded-xl border border-gray-100">
                <h3 className="border-b border-gray-100 bg-gray-50 px-4 py-3 text-xs font-extrabold uppercase tracking-wide text-gray-600">{groupName}</h3>
                <div className="divide-y divide-gray-100">
                  {permissions.map((permission) => {
                    const modeKey = `${selectedRoleId ?? "none"}:${permission.key}`;
                    const enabled = permissionEnabledOverrides[modeKey]
                      ?? (selectedIsAdmin || Boolean(draftPermissions[permission.key]));
                    const actionModes = permissionActionModes[modeKey] || {
                      view: true,
                      add: selectedIsAdmin,
                      edit: selectedIsAdmin,
                      delete: selectedIsAdmin,
                    };
                    const expanded = Boolean(expandedPermissionModes[modeKey]);
                    const actionsPanelId = `permission-actions-${modeKey.replace(/[^a-zA-Z0-9_-]/g, "-")}`;
                    return (
                      <div key={permission.key} className="px-4 py-3.5 transition hover:bg-gray-50">
                        <div className="flex flex-wrap items-start justify-between gap-3">
                          <div className="min-w-0 flex-1">
                            <p className="text-sm font-bold text-gray-800">{permission.label}</p>
                            <p className="mt-0.5 text-xs leading-relaxed text-gray-500">{permission.description}</p>
                          </div>
                          <div className="flex flex-shrink-0 items-center gap-2">
                            <button
                              type="button"
                              role="switch"
                              aria-checked={enabled}
                              aria-label={`${enabled ? "Disable" : "Enable"} ${permission.label}`}
                              onClick={() => {
                                const nextEnabled = !enabled;
                                setPermissionEnabledOverrides((current) => ({
                                  ...current,
                                  [modeKey]: nextEnabled,
                                }));
                                if (!selectedIsAdmin) {
                                  setDraftPermissions((current) => ({
                                    ...current,
                                    [permission.key]: nextEnabled,
                                  }));
                                }
                              }}
                              className={`inline-flex h-6 items-center gap-2 rounded-full text-xs font-medium transition-colors focus:outline-none focus-visible:underline focus-visible:underline-offset-2
                                ${enabled ? "text-emerald-700" : "text-gray-500"}`}
                            >
                              <span className={`relative inline-flex h-4 w-8 flex-shrink-0 items-center rounded-full transition-colors ${enabled ? "bg-emerald-500" : "bg-gray-300"}`}>
                                <span className={`absolute left-0.5 h-3 w-3 rounded-full bg-white shadow-sm transition-transform ${enabled ? "translate-x-4" : ""}`} />
                              </span>
                              {enabled ? "Enabled" : "Disabled"}
                            </button>
                            <button
                              type="button"
                              aria-expanded={expanded}
                              aria-controls={actionsPanelId}
                              onClick={() => setExpandedPermissionModes((current) => ({
                                ...current,
                                [modeKey]: !current[modeKey],
                              }))}
                              className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-semibold text-gray-700 transition hover:text-gray-900 focus:outline-none focus-visible:underline focus-visible:underline-offset-2"
                            >
                              Options
                              <FiChevronDown className={`h-3.5 w-3.5 transition-transform ${expanded ? "rotate-180" : ""}`} aria-hidden="true" />
                            </button>
                          </div>
                        </div>
                        {expanded && (
                          <div id={actionsPanelId} className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-2 rounded-lg bg-gray-50 px-3 py-2.5">
                            {permissionActions.map(({ key, label }) => (
                              <label key={key} className={`inline-flex items-center gap-2 text-xs font-medium ${enabled ? "cursor-pointer text-gray-700" : "cursor-not-allowed text-gray-400"}`}>
                                <input
                                  type="checkbox"
                                  checked={Boolean(actionModes[key])}
                                  disabled={!enabled}
                                  onChange={(event) => setPermissionActionModes((current) => ({
                                    ...current,
                                    [modeKey]: {
                                      ...actionModes,
                                      [key]: event.target.checked,
                                    },
                                  }))}
                                  className="h-4 w-4 rounded border-gray-300 accent-[#C8102E] disabled:cursor-not-allowed"
                                />
                                {label}
                              </label>
                            ))}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </section>
            ))}
          </div>
          <div className="flex flex-col-reverse justify-between gap-3 border-t border-gray-100 p-5 sm:flex-row sm:items-center">
            <p className="text-xs text-gray-500">Default role changes affect everyone with that account type. Custom role permissions add access only; administrator access cannot be revoked.</p>
            <button type="button" onClick={savePermissions} disabled={saving || selectedIsAdmin || !selectedRole} className="rounded-xl bg-[#C8102E] px-5 py-2.5 text-sm font-bold text-white transition hover:bg-[#a50d25] disabled:cursor-not-allowed disabled:opacity-50">
              {saving ? "Saving…" : "Save access"}
            </button>
          </div>
        </section>
      ) : activeTab === "Role assignments" ? (
        <section className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm">
          <div className="border-b border-gray-100 p-5">
            <h2 className="text-base font-extrabold text-[#1a1a2e]">Additional role assignments</h2>
            <p className="mt-1 text-xs text-gray-500">View and manage which staff and teachers have additional roles. Their default portal permissions are always retained.</p>
            <div className="mt-4 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
              <label className="text-xs font-semibold text-gray-600">
                Account type
                <select value={accessFilters.account_role} onChange={(event) => updateAccessFilter("account_role", event.target.value)} className={`${inputClass} mt-1`}>
                  <option value="">All staff &amp; teachers</option>
                  <option value="teacher">Teachers</option>
                  <option value="staff">Staff</option>
                </select>
              </label>
              {accessFilters.account_role === "teacher" && (
                <label className="text-xs font-semibold text-gray-600">
                  Course
                  <select value={accessFilters.course_id} onChange={(event) => updateAccessFilter("course_id", event.target.value)} className={`${inputClass} mt-1`}>
                    <option value="">All courses</option>
                    {batchData.courses.map((course) => <option key={course.id} value={course.id}>{course.course_name}</option>)}
                  </select>
                </label>
              )}
              <label className="text-xs font-semibold text-gray-600">
                Additional role
                <select value={accessFilters.additional_role_id} onChange={(event) => updateAccessFilter("additional_role_id", event.target.value)} className={`${inputClass} mt-1`}>
                  <option value="">All roles</option>
                  <option value="none">No additional role</option>
                  {data.roles.filter((role) => !role.is_system).map((role) => <option key={role.id} value={role.id}>{role.display_name}</option>)}
                </select>
              </label>
              <label className="text-xs font-semibold text-gray-600">
                Search
                <input value={searchText} onChange={(event) => setSearchText(event.target.value)} placeholder="Username" className={`${inputClass} mt-1`} />
              </label>
            </div>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[820px] text-left">
              <thead className="bg-gray-50 text-[10px] uppercase tracking-wide text-gray-500">
                <tr><th className="px-5 py-3 font-bold">Account</th><th className="px-5 py-3 font-bold">Account type</th><th className="px-5 py-3 font-bold">Courses</th><th className="px-5 py-3 font-bold">Status</th><th className="px-5 py-3 font-bold">Additional role</th></tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {!usersLoading && visibleUsers.map((user) => {
                  const teacher = user.account_role === "teacher"
                    ? batchData.teachers.find((candidate) => String(candidate.user_id) === String(user.id))
                    : null;
                  const courseNames = teacher
                    ? [...new Set(teacher.batch_ids.map((batchId) =>
                      batchData.batches.find((batch) => String(batch.id) === String(batchId))?.course_id
                    ).filter(Boolean))]
                      .map((courseId) => batchData.courses.find((course) => String(course.id) === String(courseId))?.course_name)
                      .filter(Boolean)
                    : [];
                  const accountName = teacher
                    ? [teacher.first_name, teacher.last_name].filter(Boolean).join(" ") || user.username
                    : user.username;
                  return (
                    <tr key={user.id} className="hover:bg-gray-50/70">
                      <td className="px-5 py-3.5 text-sm font-bold text-gray-800">
                        {accountName}
                        {teacher && <span className="mt-1 block text-xs font-normal text-gray-500">{user.username}</span>}
                      </td>
                      <td className="px-5 py-3.5 text-xs capitalize text-gray-600">{user.account_role}</td>
                      <td className="px-5 py-3.5 text-xs text-gray-600">
                        {user.account_role === "teacher" ? courseNames.join(", ") || "No course assigned" : "—"}
                      </td>
                      <td className="px-5 py-3.5"><span className={`rounded-full px-2 py-1 text-[10px] font-bold ${user.status === "active" ? "bg-emerald-50 text-emerald-700" : "bg-gray-100 text-gray-500"}`}>{user.status}</span></td>
                      <td className="px-5 py-3.5">
                        <select
                          value={data.roles.some((role) => role.id === user.permission_role_id && !role.is_system) ? user.permission_role_id : ""}
                          disabled={savingUserId === user.id}
                          onChange={(event) => assignRole(user, event.target.value)}
                          className={`${inputClass} max-w-xs py-2 text-xs`}
                          aria-label={`Additional role for ${user.username}`}
                        >
                          <option value="">No additional role</option>
                          {data.roles.filter((role) => !role.is_system).map((role) => <option key={role.id} value={role.id}>{role.display_name}</option>)}
                        </select>
                      </td>
                    </tr>
                  );
                })}
                {usersLoading && <tr><td colSpan={5} className="px-5 py-10 text-center text-sm text-gray-500">Loading accounts…</td></tr>}
                {!usersLoading && visibleUsers.length === 0 && <tr><td colSpan={5} className="px-5 py-10 text-center text-sm text-gray-500">No matching accounts.</td></tr>}
              </tbody>
            </table>
          </div>
          <div className="flex flex-col gap-3 border-t border-gray-100 p-4 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-xs text-gray-500">{pagination.total} account{pagination.total === 1 ? "" : "s"} · Showing up to 50 per page</p>
            <div className="flex items-center gap-2">
              <button type="button" onClick={() => setAccessFilters((current) => ({ ...current, page: Math.max(1, current.page - 1) }))} disabled={usersLoading || pagination.page <= 1} className="rounded-lg border border-gray-200 px-3 py-2 text-xs font-bold text-gray-600 disabled:opacity-40">Previous</button>
              <span className="text-xs text-gray-500">Page {pagination.page} of {pagination.total_pages}</span>
              <button type="button" onClick={() => setAccessFilters((current) => ({ ...current, page: Math.min(pagination.total_pages, current.page + 1) }))} disabled={usersLoading || pagination.page >= pagination.total_pages} className="rounded-lg border border-gray-200 px-3 py-2 text-xs font-bold text-gray-600 disabled:opacity-40">Next</button>
            </div>
          </div>
        </section>
      ) : (
        <section className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
          <div className="flex flex-col justify-between gap-4 border-b border-gray-100 pb-5 sm:flex-row sm:items-end">
            <div>
              <h2 className="text-base font-extrabold text-[#1a1a2e]">Teacher batch access</h2>
              <p className="mt-1 max-w-2xl text-xs leading-relaxed text-gray-500">Assign teachers to the batches they teach. Student records and results are restricted to these assignments at the API level.</p>
            </div>
            <label className="text-xs font-semibold text-gray-600">
              Teacher
              <select value={selectedTeacherId} onChange={(event) => setSelectedTeacherId(event.target.value)} className={`${inputClass} mt-1 min-w-56`}>
                {batchData.teachers.map((teacher) => <option key={teacher.teacher_id} value={teacher.teacher_id}>{teacher.first_name} {teacher.last_name} · {teacher.username}</option>)}
              </select>
            </label>
          </div>
          {!batchData.teachers.length ? (
            <p className="py-8 text-center text-sm text-gray-500">No teacher accounts are available to assign.</p>
          ) : (
            <>
              <label className="mt-5 block max-w-sm text-xs font-semibold text-gray-600">
                Filter by class / course
                <select value={batchClassId} onChange={(event) => setBatchClassId(event.target.value)} className={`${inputClass} mt-1`}>
                  <option value="">All classes</option>
                  {batchData.courses.map((course) => <option key={course.id} value={course.id}>{course.course_name}</option>)}
                </select>
              </label>
              <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {batchData.batches.filter((batch) => !batchClassId || String(batch.course_id) === String(batchClassId)).map((batch) => (
                  <label key={batch.id} className="flex cursor-pointer items-start gap-3 rounded-xl border border-gray-100 p-4 hover:bg-gray-50">
                    <input type="checkbox" checked={draftBatchIds.includes(Number(batch.id))} disabled={saving} onChange={(event) => setDraftBatchIds((current) => event.target.checked ? [...new Set([...current, Number(batch.id)])] : current.filter((id) => id !== Number(batch.id)))} className="mt-0.5 h-4 w-4 accent-[#C8102E]" />
                    <span>
                      <span className="block text-sm font-bold text-gray-800">{batch.batch_name}</span>
                      <span className="mt-1 block text-xs text-gray-500">{batchData.courses.find((course) => Number(course.id) === Number(batch.course_id))?.course_name || "Class"}</span>
                    </span>
                  </label>
                ))}
              </div>
              {batchData.batches.length === 0 && <p className="py-8 text-center text-sm text-gray-500">No batches are available yet.</p>}
              <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-gray-100 pt-4">
                <p className="text-xs text-gray-500">{draftBatchIds.length} batch{draftBatchIds.length === 1 ? "" : "es"} assigned</p>
                <button type="button" onClick={saveTeacherBatches} disabled={saving || !selectedTeacher} className="rounded-xl bg-[#C8102E] px-5 py-2.5 text-sm font-bold text-white disabled:cursor-not-allowed disabled:opacity-50">{saving ? "Saving…" : "Save batch access"}</button>
              </div>
            </>
          )}
        </section>
      )}
    </div>
  );
}
