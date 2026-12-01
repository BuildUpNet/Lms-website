"use client";

import { useEffect, useState } from "react";
import { studentAPI } from "@/services/api";

const statusColor = {
  active: "bg-green-100 text-green-700",
  inactive: "bg-gray-100 text-gray-500",
};

const avatarColors = [
  "bg-[#C8102E]", "bg-blue-500", "bg-green-500", "bg-yellow-500",
  "bg-purple-500", "bg-teal-500", "bg-orange-500", "bg-pink-500",
];

const toDateInput = (value) => {
  if (!value) return "";
  return value instanceof Date ? value.toISOString().slice(0, 10) : String(value).split("T")[0];
};

const emptyForm = {
  username: "",
  password: "",
  admission_number: "",
  first_name: "",
  last_name: "",
  date_of_birth: "",
  gender: "",
  parent_name: "",
  parent_mobile: "",
  phone: "",
  address: "",
  academic_session: "",
  programme: "",
  class_name: "",
  school_name: "",
  board: "",
  admission_date: "",
  status: "active",
  photograph: null,
};

const PROGRAMMES = ["JEE", "NEET", "Foundation", "Other"];
const BOARDS = ["CBSE", "ICSE", "State Board", "Other"];
const CLASSES = [
  "Class 6", "Class 7", "Class 8", "Class 9", "Class 10",
  "Class 11", "Class 12", "Dropper",
];

export default function StudentsPage() {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [showModal, setShowModal] = useState(false);
  const [editingStudent, setEditingStudent] = useState(null);
  const [form, setForm] = useState(emptyForm);
  const [errors, setErrors] = useState({});
  const [formError, setFormError] = useState("");
  const [photoPreview, setPhotoPreview] = useState(null);

  useEffect(() => { fetchStudents(); }, []);

  const fetchStudents = async () => {
    setLoading(true);
    try {
      const data = await studentAPI.getAll();
      if (data.success) setStudents(data.data);
    } catch (error) {
      console.error("Failed to load students:", error);
    } finally {
      setLoading(false);
    }
  };

  const validate = () => {
    const e = {};
    if (!form.username.trim()) e.username = "Required";
    if (!editingStudent && !form.password) e.password = "Required";
    else if (form.password && form.password.length < 6) e.password = "Minimum 6 characters";
    if (!form.admission_number.trim()) e.admission_number = "Required";
    if (!form.first_name.trim()) e.first_name = "Required";
    if (!form.parent_name.trim()) e.parent_name = "Required";
    if (!form.parent_mobile.trim()) e.parent_mobile = "Required";
    else if (!/^\d{10,15}$/.test(form.parent_mobile)) e.parent_mobile = "Enter 10–15 digits";
    if (form.phone && !/^\d{10,15}$/.test(form.phone)) e.phone = "Enter 10–15 digits";
    if (!form.programme) e.programme = "Required";
    if (!form.class_name) e.class_name = "Required";
    if (!form.board) e.board = "Required";
    if (!form.admission_date) e.admission_date = "Required";
    return e;
  };

  const handlePhotoChange = (event) => {
    const file = event.target.files[0];
    if (!file) return;
    setForm((c) => ({ ...c, photograph: file }));
    setPhotoPreview(URL.createObjectURL(file));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setFormError("");
    const nextErrors = validate();
    if (Object.keys(nextErrors).length) { setErrors(nextErrors); return; }

    setSubmitting(true);
    try {
      const payload = new FormData();
      Object.entries(form).forEach(([key, value]) => {
        if (key === "photograph") {
          if (value) payload.append("photograph", value);
        } else {
          payload.append(key, value ?? "");
        }
      });

      const data = editingStudent
        ? await studentAPI.update(editingStudent.id, payload)
        : await studentAPI.create(payload);

      if (data.success) {
        setForm(emptyForm);
        setErrors({});
        setFormError("");
        setEditingStudent(null);
        setPhotoPreview(null);
        setShowModal(false);
        await fetchStudents();
      } else {
        const msg = data.message || "Unknown error";
        const norm = msg.toLowerCase();
        const fieldMap = [
          { match: "username already exists", field: "username" },
          { match: "admission number already exists", field: "admission_number" },
          { match: "password must be at least", field: "password" },
          { match: "phone must contain", field: "phone" },
          { match: "parent_mobile", field: "parent_mobile" },
        ];
        const matched = fieldMap.find(({ match }) => norm.includes(match));
        if (matched) setErrors((c) => ({ ...c, [matched.field]: msg }));
        else setFormError(msg);
      }
    } catch (error) {
      console.error("Failed to save student:", error);
      setFormError("Something went wrong. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  const handleEdit = (student) => {
    setEditingStudent(student);
    setPhotoPreview(student.photograph_url || null);
    setForm({
      ...emptyForm,
      username: student.username || "",
      admission_number: student.admission_number || "",
      first_name: student.first_name || "",
      last_name: student.last_name || "",
      date_of_birth: toDateInput(student.date_of_birth),
      gender: student.gender || "",
      parent_name: student.parent_name || "",
      parent_mobile: student.parent_mobile || "",
      phone: student.phone || "",
      address: student.address || "",
      academic_session: student.academic_session || "",
      programme: student.programme || "",
      class_name: student.class_name || "",
      school_name: student.school_name || "",
      board: student.board || "",
      admission_date: toDateInput(student.admission_date),
      status: student.status || "active",
      photograph: null,
    });
    setErrors({});
    setFormError("");
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
    setEditingStudent(null);
    setFormError("");
    setErrors({});
    setPhotoPreview(null);
  };

  const handleDelete = async (studentId) => {
    if (!confirm("Are you sure you want to delete this student?")) return;
    try {
      const data = await studentAPI.delete(studentId);
      if (data.success) setStudents((c) => c.filter((s) => s.id !== studentId));
    } catch (error) {
      console.error("Failed to delete student:", error);
    }
  };

  const field = (name, value) => {
    setForm((c) => ({ ...c, [name]: value }));
    setErrors((c) => ({ ...c, [name]: "" }));
    setFormError("");
  };

  const normalizedSearch = search.toLowerCase();
  const filtered = students.filter((s) => {
    const name = `${s.first_name || ""} ${s.last_name || ""}`.toLowerCase();
    const matchesSearch =
      name.includes(normalizedSearch) ||
      s.admission_number?.toLowerCase().includes(normalizedSearch) ||
      s.username?.toLowerCase().includes(normalizedSearch) ||
      s.parent_mobile?.includes(normalizedSearch);
    return matchesSearch && (statusFilter === "All" || s.status === statusFilter);
  });

  const inputCls = (name) =>
    `w-full rounded-xl border px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#C8102E]/10 ${errors[name] ? "border-red-400" : "border-gray-200 focus:border-[#C8102E]"}`;

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-xl font-extrabold text-[#1a1a2e]">Students</h1>
          <p className="text-sm text-gray-500">{filtered.length} of {students.length} students</p>
        </div>
        <button
          onClick={() => { setEditingStudent(null); setForm(emptyForm); setErrors({}); setFormError(""); setPhotoPreview(null); setShowModal(true); }}
          className="flex items-center gap-2 self-start rounded-xl bg-[#C8102E] px-4 py-2 text-sm font-bold text-white transition-colors hover:bg-[#a50d25] sm:self-auto"
        >
          <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
          </svg>
          Add Student
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
        {[
          { label: "Total Students", value: students.length, color: "bg-[#1a1a2e]" },
          { label: "Active", value: students.filter((s) => s.status === "active").length, color: "bg-green-500" },
          { label: "Inactive", value: students.filter((s) => s.status === "inactive").length, color: "bg-gray-400" },
        ].map(({ label, value, color }) => (
          <div key={label} className="flex items-center gap-3 rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
            <div className={`flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl ${color}`}>
              <span className="text-sm font-extrabold text-white">{value}</span>
            </div>
            <p className="text-xs font-semibold text-gray-500">{label}</p>
          </div>
        ))}
      </div>

      {/* Search & filter */}
      <div className="flex flex-col gap-3 rounded-2xl border border-gray-100 bg-white p-4 shadow-sm sm:flex-row">
        <div className="relative flex-1">
          <svg className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
          <input
            type="text"
            placeholder="Search by name, admission no., username, parent mobile…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full rounded-xl border border-gray-200 py-2 pl-9 pr-4 text-sm focus:border-[#C8102E] focus:outline-none focus:ring-2 focus:ring-[#C8102E]/10"
          />
        </div>
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="rounded-xl border border-gray-200 bg-white px-3 py-2 text-sm text-gray-700 focus:border-[#C8102E] focus:outline-none"
        >
          <option>All</option>
          <option value="active">Active</option>
          <option value="inactive">Inactive</option>
        </select>
      </div>

      {/* Table */}
      <div className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm">
        {loading ? (
          <div className="py-16 text-center">
            <div className="mx-auto mb-3 h-8 w-8 animate-spin rounded-full border-4 border-[#C8102E] border-t-transparent" />
            <p className="text-sm text-gray-400">Loading students...</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-gray-100 bg-[#f7f8fc]">
                  {["Photo", "Admission No.", "Student", "Programme / Class", "Parent", "Parent Mobile", "Board", "Session", "Admission Date", "Status", "Actions"].map((h) => (
                    <th key={h} className="whitespace-nowrap px-4 py-3 text-left text-xs font-bold uppercase tracking-wide text-gray-500">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {filtered.map((student, index) => (
                  <tr key={student.id} className="transition-colors hover:bg-gray-50">
                    <td className="px-4 py-3.5">
                      {student.photograph_url ? (
                        <img src={student.photograph_url} alt="" className="h-9 w-9 rounded-full object-cover" />
                      ) : (
                        <div className={`flex h-9 w-9 items-center justify-center rounded-full text-xs font-bold text-white ${avatarColors[index % avatarColors.length]}`}>
                          {student.first_name?.charAt(0)}
                        </div>
                      )}
                    </td>
                    <td className="whitespace-nowrap px-4 py-3.5 font-mono text-xs font-semibold text-[#C8102E]">{student.admission_number}</td>
                    <td className="px-4 py-3.5">
                      <p className="whitespace-nowrap font-semibold text-[#1a1a2e]">{student.first_name} {student.last_name}</p>
                      <p className="text-xs text-gray-400">{student.username}</p>
                    </td>
                    <td className="whitespace-nowrap px-4 py-3.5 text-xs text-gray-700">
                      <span className="font-semibold">{student.programme || "—"}</span>
                      {student.class_name && <span className="ml-1 text-gray-400">· {student.class_name}</span>}
                    </td>
                    <td className="whitespace-nowrap px-4 py-3.5 text-xs text-gray-700">{student.parent_name || "—"}</td>
                    <td className="whitespace-nowrap px-4 py-3.5 text-xs text-gray-600">{student.parent_mobile || "—"}</td>
                    <td className="whitespace-nowrap px-4 py-3.5 text-xs text-gray-500">{student.board || "—"}</td>
                    <td className="whitespace-nowrap px-4 py-3.5 text-xs text-gray-500">{student.academic_session || "—"}</td>
                    <td className="whitespace-nowrap px-4 py-3.5 text-xs text-gray-500">{student.admission_date?.split("T")[0] || "—"}</td>
                    <td className="px-4 py-3.5">
                      <span className={`rounded-full px-2.5 py-1 text-xs font-semibold capitalize ${statusColor[student.status] || statusColor.inactive}`}>{student.status}</span>
                    </td>
                    <td className="px-4 py-3.5">
                      <div className="flex items-center gap-1">
                        <button onClick={() => handleEdit(student)} className="rounded-lg p-1.5 text-blue-600 transition-colors hover:bg-blue-50" title="Edit">
                          <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M16.862 4.487l1.687-1.687a2.121 2.121 0 013 3l-1.687 1.687M16.862 4.487L8.3 13.05a4 4 0 00-1.03 1.73L6.5 17.5l2.72-.77a4 4 0 001.73-1.03l8.562-8.562M16.862 4.487l3 3M19 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V7a2 2 0 012-2h6" />
                          </svg>
                        </button>
                        <button onClick={() => handleDelete(student.id)} className="rounded-lg p-1.5 text-red-500 transition-colors hover:bg-red-50" title="Delete">
                          <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                          </svg>
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            {filtered.length === 0 && (
              <div className="py-16 text-center">
                <p className="text-sm font-medium text-gray-400">No students found</p>
                <p className="mt-1 text-xs text-gray-300">Click &quot;Add Student&quot; to get started</p>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4" onClick={closeModal}>
          <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-white p-6 shadow-2xl" onClick={(e) => e.stopPropagation()}>
            <div className="mb-5 flex items-center justify-between">
              <h2 className="text-lg font-extrabold text-[#1a1a2e]">{editingStudent ? "Edit Student" : "Add Student"}</h2>
              <button onClick={closeModal} className="flex h-8 w-8 items-center justify-center rounded-full hover:bg-gray-100">
                <svg className="h-4 w-4 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            <form className="space-y-5" onSubmit={handleSubmit}>
              {formError && <p role="alert" className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-600">{formError}</p>}

              {/* Photograph */}
              <div>
                <p className="mb-2 text-xs font-bold uppercase tracking-wide text-gray-500">Student Photograph</p>
                <div className="flex items-center gap-4">
                  <div className="h-20 w-20 flex-shrink-0 overflow-hidden rounded-xl border-2 border-dashed border-gray-200 bg-gray-50">
                    {photoPreview ? (
                      <img src={photoPreview} alt="Preview" className="h-full w-full object-cover" />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center text-gray-300">
                        <svg className="h-8 w-8" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z" />
                        </svg>
                      </div>
                    )}
                  </div>
                  <div>
                    <label className="cursor-pointer rounded-xl border border-gray-200 px-4 py-2 text-xs font-semibold text-gray-700 transition hover:bg-gray-50">
                      {photoPreview ? "Change photo" : "Upload photo"}
                      <input type="file" accept="image/*" className="hidden" onChange={handlePhotoChange} />
                    </label>
                    <p className="mt-1.5 text-[11px] text-gray-400">JPG, PNG or WEBP · max 2 MB</p>
                  </div>
                </div>
              </div>

              {/* Login credentials */}
              <div className="rounded-xl bg-[#f7f8fc] p-3">
                <p className="mb-2 text-xs font-semibold text-gray-600">Login Credentials</p>
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {[
                    { label: "Username", name: "username", type: "text", required: true },
                    { label: "Password", name: "password", type: "password", required: !editingStudent },
                  ].map(({ label, name, type, required }) => (
                    <div key={name}>
                      <label className="mb-1 block text-xs font-semibold text-gray-600">
                        {label}{required && <span className="ml-0.5 text-[#C8102E]">*</span>}
                      </label>
                      <input
                        type={type}
                        value={form[name]}
                        required={required}
                        autoComplete="new-password"
                        placeholder={name === "password" && editingStudent ? "Leave blank to keep current" : ""}
                        onChange={(e) => field(name, e.target.value)}
                        className={inputCls(name)}
                      />
                      {errors[name] && <p className="mt-0.5 text-xs text-red-500">{errors[name]}</p>}
                    </div>
                  ))}
                </div>
              </div>

              {/* Personal info */}
              <div>
                <p className="mb-2 text-xs font-bold uppercase tracking-wide text-gray-500">Personal Information</p>
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <div>
                    <label className="mb-1 block text-xs font-semibold text-gray-600">First Name <span className="text-[#C8102E]">*</span></label>
                    <input type="text" value={form.first_name} onChange={(e) => field("first_name", e.target.value)} className={inputCls("first_name")} />
                    {errors.first_name && <p className="mt-0.5 text-xs text-red-500">{errors.first_name}</p>}
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-semibold text-gray-600">Last Name</label>
                    <input type="text" value={form.last_name} onChange={(e) => field("last_name", e.target.value)} className={inputCls("last_name")} />
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-semibold text-gray-600">Date of Birth</label>
                    <input type="date" value={form.date_of_birth} onChange={(e) => field("date_of_birth", e.target.value)} className={inputCls("date_of_birth")} />
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-semibold text-gray-600">Gender</label>
                    <select value={form.gender} onChange={(e) => field("gender", e.target.value)} className={inputCls("gender")}>
                      <option value="">Select gender</option>
                      <option value="male">Male</option>
                      <option value="female">Female</option>
                      <option value="other">Other</option>
                    </select>
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-semibold text-gray-600">Student Mobile</label>
                    <input type="tel" value={form.phone} onChange={(e) => field("phone", e.target.value.replace(/\D/g, "").slice(0, 15))} placeholder="10–15 digits" className={inputCls("phone")} />
                    {errors.phone && <p className="mt-0.5 text-xs text-red-500">{errors.phone}</p>}
                  </div>
                </div>
                <div className="mt-3">
                  <label className="mb-1 block text-xs font-semibold text-gray-600">Current Address</label>
                  <textarea rows={2} value={form.address} onChange={(e) => field("address", e.target.value)} className="w-full resize-none rounded-xl border border-gray-200 px-3 py-2 text-sm focus:border-[#C8102E] focus:outline-none" />
                </div>
              </div>

              {/* Parent info */}
              <div>
                <p className="mb-2 text-xs font-bold uppercase tracking-wide text-gray-500">Parent / Guardian</p>
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <div>
                    <label className="mb-1 block text-xs font-semibold text-gray-600">Parent Name <span className="text-[#C8102E]">*</span></label>
                    <input type="text" value={form.parent_name} onChange={(e) => field("parent_name", e.target.value)} className={inputCls("parent_name")} />
                    {errors.parent_name && <p className="mt-0.5 text-xs text-red-500">{errors.parent_name}</p>}
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-semibold text-gray-600">Parent Mobile <span className="text-[#C8102E]">*</span></label>
                    <input type="tel" value={form.parent_mobile} onChange={(e) => field("parent_mobile", e.target.value.replace(/\D/g, "").slice(0, 15))} placeholder="10–15 digits" className={inputCls("parent_mobile")} />
                    {errors.parent_mobile && <p className="mt-0.5 text-xs text-red-500">{errors.parent_mobile}</p>}
                  </div>
                </div>
              </div>

              {/* Academic info */}
              <div>
                <p className="mb-2 text-xs font-bold uppercase tracking-wide text-gray-500">Academic Details</p>
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <div>
                    <label className="mb-1 block text-xs font-semibold text-gray-600">Admission Number <span className="text-[#C8102E]">*</span></label>
                    <input type="text" value={form.admission_number} onChange={(e) => field("admission_number", e.target.value)} className={inputCls("admission_number")} />
                    {errors.admission_number && <p className="mt-0.5 text-xs text-red-500">{errors.admission_number}</p>}
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-semibold text-gray-600">Admission Date <span className="text-[#C8102E]">*</span></label>
                    <input type="date" value={form.admission_date} onChange={(e) => field("admission_date", e.target.value)} className={inputCls("admission_date")} />
                    {errors.admission_date && <p className="mt-0.5 text-xs text-red-500">{errors.admission_date}</p>}
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-semibold text-gray-600">Academic Session</label>
                    <input type="text" value={form.academic_session} onChange={(e) => field("academic_session", e.target.value)} placeholder="e.g. 2024–25" className={inputCls("academic_session")} />
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-semibold text-gray-600">Programme <span className="text-[#C8102E]">*</span></label>
                    <select value={form.programme} onChange={(e) => field("programme", e.target.value)} className={inputCls("programme")}>
                      <option value="">Select programme</option>
                      {PROGRAMMES.map((p) => <option key={p} value={p}>{p}</option>)}
                    </select>
                    {errors.programme && <p className="mt-0.5 text-xs text-red-500">{errors.programme}</p>}
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-semibold text-gray-600">Class <span className="text-[#C8102E]">*</span></label>
                    <select value={form.class_name} onChange={(e) => field("class_name", e.target.value)} className={inputCls("class_name")}>
                      <option value="">Select class</option>
                      {CLASSES.map((c) => <option key={c} value={c}>{c}</option>)}
                    </select>
                    {errors.class_name && <p className="mt-0.5 text-xs text-red-500">{errors.class_name}</p>}
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-semibold text-gray-600">School Name</label>
                    <input type="text" value={form.school_name} onChange={(e) => field("school_name", e.target.value)} className={inputCls("school_name")} />
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-semibold text-gray-600">Board <span className="text-[#C8102E]">*</span></label>
                    <select value={form.board} onChange={(e) => field("board", e.target.value)} className={inputCls("board")}>
                      <option value="">Select board</option>
                      {BOARDS.map((b) => <option key={b} value={b}>{b}</option>)}
                    </select>
                    {errors.board && <p className="mt-0.5 text-xs text-red-500">{errors.board}</p>}
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-semibold text-gray-600">Status</label>
                    <select value={form.status} onChange={(e) => field("status", e.target.value)} className={inputCls("status")}>
                      <option value="active">Active</option>
                      <option value="inactive">Inactive</option>
                    </select>
                  </div>
                </div>
              </div>

              <div className="flex gap-3 pt-2">
                <button type="button" onClick={closeModal} className="flex-1 rounded-xl border border-gray-200 py-2.5 text-sm font-semibold text-gray-600 transition-colors hover:bg-gray-50">Cancel</button>
                <button type="submit" disabled={submitting} className="flex-1 rounded-xl bg-[#C8102E] py-2.5 text-sm font-bold text-white transition-colors hover:bg-[#a50d25] disabled:cursor-not-allowed disabled:opacity-60">
                  {submitting ? "Saving..." : editingStudent ? "Save Changes" : "Add Student"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
