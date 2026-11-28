"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { parentAPI, studentAPI } from "@/services/api";

const inputClass = "w-full rounded-xl border border-gray-200 bg-white px-3 py-2.5 text-sm text-gray-700 outline-none transition focus:border-[#C8102E] focus:ring-2 focus:ring-[#C8102E]/10";
const emptyForm = {
  first_name: "",
  last_name: "",
  email: "",
  phone: "",
  username: "",
  password: "",
  relationship: "Parent",
};

const fullName = (person) => [person.first_name, person.last_name].filter(Boolean).join(" ");

export default function ParentAccountsPage() {
  const [parents, setParents] = useState([]);
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [studentsLoading, setStudentsLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [pageError, setPageError] = useState("");
  const [studentsError, setStudentsError] = useState("");
  const [notice, setNotice] = useState("");
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [editingParent, setEditingParent] = useState(null);
  const [form, setForm] = useState(emptyForm);
  const [selectedStudentIds, setSelectedStudentIds] = useState([]);
  const [search, setSearch] = useState("");

  const loadData = useCallback(async () => {
    setLoading(true);
    setStudentsLoading(true);
    setPageError("");
    setStudentsError("");

    const loadParents = async () => {
      try {
        const response = await parentAPI.getAll();
        if (!response.success || !Array.isArray(response.data)) {
          throw new Error(response.message || "Could not load parent accounts.");
        }
        setParents(response.data);
      } catch (requestError) {
        setPageError(requestError.message || "Could not load parent accounts.");
      } finally {
        setLoading(false);
      }
    };

    const loadStudents = async () => {
      try {
        const response = await studentAPI.getAll();
        if (!response.success || !Array.isArray(response.data)) {
          throw new Error(response.message || "Could not load students.");
        }
        setStudents(response.data);
      } catch (requestError) {
        setStudentsError(requestError.message || "Could not load students.");
      } finally {
        setStudentsLoading(false);
      }
    };

    await Promise.all([loadParents(), loadStudents()]);
  }, []);

  useEffect(() => {
    loadData();
  }, [loadData]);

  const visibleParents = useMemo(() => {
    const query = search.trim().toLowerCase();
    return parents.filter((parent) =>
      `${parent.first_name} ${parent.last_name} ${parent.username} ${parent.email || ""} ${parent.phone || ""}`
        .toLowerCase()
        .includes(query)
    );
  }, [parents, search]);

  const closeModal = () => {
    setShowCreateModal(false);
    setEditingParent(null);
    setForm(emptyForm);
    setSelectedStudentIds([]);
    setError("");
  };

  const toggleStudent = (studentId) => {
    setSelectedStudentIds((current) =>
      current.includes(studentId)
        ? current.filter((id) => id !== studentId)
        : [...current, studentId]
    );
  };

  const openStudentManager = (parent) => {
    setEditingParent(parent);
    setSelectedStudentIds(parent.students.map((student) => student.id));
    setError("");
  };

  const handleCreate = async (event) => {
    event.preventDefault();
    if (!selectedStudentIds.length) {
      setError("Select at least one student to link to this account.");
      return;
    }
    setSaving(true);
    setError("");
    try {
      const response = await parentAPI.create({
        ...form,
        student_ids: selectedStudentIds,
      });
      if (!response.success) throw new Error(response.message || "Could not create parent account.");
      setNotice(`Parent account created for ${form.username}.`);
      closeModal();
      await loadData();
    } catch (requestError) {
      setError(requestError.message || "Could not create parent account.");
    } finally {
      setSaving(false);
    }
  };

  const handleUpdateStudents = async (event) => {
    event.preventDefault();
    if (!selectedStudentIds.length) {
      setError("A parent account must remain linked to at least one student.");
      return;
    }
    setSaving(true);
    setError("");
    try {
      const response = await parentAPI.updateStudents(editingParent.id, selectedStudentIds);
      if (!response.success) throw new Error(response.message || "Could not update linked students.");
      setNotice("Linked students updated.");
      closeModal();
      await loadData();
    } catch (requestError) {
      setError(requestError.message || "Could not update linked students.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="mx-auto max-w-7xl space-y-6">
      {notice && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/50 p-4">
          <section
            role="dialog"
            aria-modal="true"
            aria-labelledby="parent-success-title"
            className="w-full max-w-md rounded-2xl bg-white p-6 text-center shadow-2xl"
          >
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
              <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" d="m5 12 4 4L19 6" />
              </svg>
            </div>
            <h2 id="parent-success-title" className="mt-4 text-lg font-extrabold text-[#1a1a2e]">Success</h2>
            <p className="mt-2 text-sm text-gray-600">{notice}</p>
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
      {pageError && (
        <div role="alert" className="rounded-xl border border-red-100 bg-red-50 px-4 py-3 text-sm text-red-700">{pageError}</div>
      )}
      {studentsError && !showCreateModal && !editingParent && (
        <div role="alert" className="rounded-xl border border-red-100 bg-red-50 px-4 py-3 text-sm text-red-700">
          Could not load students for parent linking: {studentsError}
        </div>
      )}

      <header className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#C8102E]">Family access</p>
          <h1 className="mt-1 text-2xl font-extrabold tracking-tight text-[#1a1a2e]">Parent Accounts</h1>
          <p className="mt-1 max-w-2xl text-sm text-gray-500">
            Create a parent login once, then connect it to one or more students.
          </p>
        </div>
        <button
          type="button"
          onClick={() => { setError(""); setShowCreateModal(true); }}
          className="rounded-xl bg-[#C8102E] px-4 py-2.5 text-sm font-bold text-white transition hover:bg-[#a50d25]"
        >
          Create parent account
        </button>
      </header>

      <div className="grid gap-3 sm:grid-cols-2">
        {[
          { label: "Parent accounts", value: parents.length },
          { label: "Student profiles", value: students.length },
        ].map((stat) => (
          <div key={stat.label} className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
            <p className="text-xs font-semibold text-gray-500">{stat.label}</p>
            <p className="mt-2 text-2xl font-extrabold text-[#1a1a2e]">{loading ? "…" : stat.value}</p>
          </div>
        ))}
      </div>

      <section className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm">
        <div className="flex flex-col justify-between gap-3 border-b border-gray-100 p-5 sm:flex-row sm:items-center">
          <div>
            <h2 className="text-base font-extrabold text-[#1a1a2e]">Parent directory</h2>
            <p className="mt-1 text-xs text-gray-500">Each account can be linked to multiple student profiles.</p>
          </div>
          <input
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search parent accounts"
            className={`${inputClass} sm:max-w-xs`}
            aria-label="Search parent accounts"
          />
        </div>

        {loading ? (
          <div className="space-y-3 p-5">
            {[0, 1, 2].map((item) => <div key={item} className="h-20 animate-pulse rounded-xl bg-gray-100" />)}
          </div>
        ) : visibleParents.length ? (
          <div className="divide-y divide-gray-100">
            {visibleParents.map((parent) => (
              <article key={parent.id} className="flex flex-col justify-between gap-4 p-5 sm:flex-row sm:items-center">
                <div className="flex min-w-0 items-start gap-3">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#1a1a2e] text-sm font-bold text-white">
                    {(parent.first_name || "P").charAt(0).toUpperCase()}
                  </div>
                  <div className="min-w-0">
                    <h3 className="truncate text-sm font-bold text-gray-800">{fullName(parent)}</h3>
                    <p className="mt-0.5 text-xs text-gray-500">
                      @{parent.username}{parent.email ? ` · ${parent.email}` : ""}{parent.phone ? ` · ${parent.phone}` : ""}
                    </p>
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      {parent.students.length ? parent.students.map((student) => (
                        <span key={student.id} className="rounded-full bg-blue-50 px-2.5 py-1 text-[10px] font-semibold text-blue-700">
                          {fullName(student)} · {student.admission_number}
                        </span>
                      )) : (
                        <span className="text-xs text-amber-700">No linked students</span>
                      )}
                    </div>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => openStudentManager(parent)}
                  className="shrink-0 rounded-lg border border-gray-200 px-3 py-2 text-xs font-bold text-gray-700 transition hover:bg-gray-50"
                >
                  Manage students
                </button>
              </article>
            ))}
          </div>
        ) : (
          <div className="px-5 py-12 text-center">
            <p className="text-sm font-bold text-gray-700">{search ? "No matching parent accounts" : "No parent accounts yet"}</p>
            <p className="mt-1 text-xs text-gray-500">
              {search ? "Try another name, username, email, or phone." : "Create a parent account and link it to a student to get started."}
            </p>
          </div>
        )}
      </section>

      {(showCreateModal || editingParent) && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4" onMouseDown={(event) => {
          if (event.target === event.currentTarget && !saving) closeModal();
        }}>
          <section role="dialog" aria-modal="true" aria-labelledby="parent-modal-title" className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-white shadow-2xl">
            <div className="flex items-start justify-between border-b border-gray-100 p-5">
              <div>
                <h2 id="parent-modal-title" className="text-lg font-extrabold text-[#1a1a2e]">
                  {editingParent ? "Manage linked students" : "Create parent account"}
                </h2>
                <p className="mt-1 text-xs text-gray-500">
                  {editingParent ? `Update student access for ${fullName(editingParent)}.` : "Set login details and connect one or more students."}
                </p>
              </div>
              <button type="button" onClick={closeModal} disabled={saving} className="flex h-8 w-8 items-center justify-center rounded-full text-gray-500 hover:bg-gray-100 disabled:opacity-50" aria-label="Close dialog">×</button>
            </div>

            <form onSubmit={editingParent ? handleUpdateStudents : handleCreate} className="space-y-5 p-5">
              {showCreateModal && (
                <>
                  <div className="grid gap-3 sm:grid-cols-2">
                    <label className="text-xs font-semibold text-gray-600">
                      First name *
                      <input required maxLength={100} value={form.first_name} onChange={(event) => setForm((current) => ({ ...current, first_name: event.target.value }))} className={`${inputClass} mt-1`} />
                    </label>
                    <label className="text-xs font-semibold text-gray-600">
                      Last name
                      <input maxLength={100} value={form.last_name} onChange={(event) => setForm((current) => ({ ...current, last_name: event.target.value }))} className={`${inputClass} mt-1`} />
                    </label>
                    <label className="text-xs font-semibold text-gray-600">
                      Email
                      <input type="email" value={form.email} onChange={(event) => setForm((current) => ({ ...current, email: event.target.value }))} className={`${inputClass} mt-1`} />
                    </label>
                    <label className="text-xs font-semibold text-gray-600">
                      Phone
                      <input inputMode="numeric" value={form.phone} onChange={(event) => setForm((current) => ({ ...current, phone: event.target.value }))} className={`${inputClass} mt-1`} />
                    </label>
                    <label className="text-xs font-semibold text-gray-600">
                      Username *
                      <input required maxLength={100} autoComplete="username" value={form.username} onChange={(event) => setForm((current) => ({ ...current, username: event.target.value }))} className={`${inputClass} mt-1`} />
                    </label>
                    <label className="text-xs font-semibold text-gray-600">
                      Initial password *
                      <input required minLength={6} type="password" autoComplete="new-password" value={form.password} onChange={(event) => setForm((current) => ({ ...current, password: event.target.value }))} className={`${inputClass} mt-1`} />
                    </label>
                    <label className="text-xs font-semibold text-gray-600 sm:col-span-2">
                      Relationship to student *
                      <select value={form.relationship} onChange={(event) => setForm((current) => ({ ...current, relationship: event.target.value }))} className={`${inputClass} mt-1`}>
                        {["Parent", "Mother", "Father", "Guardian", "Other"].map((relationship) => <option key={relationship}>{relationship}</option>)}
                      </select>
                    </label>
                  </div>
                </>
              )}

              <fieldset>
                <legend className="text-xs font-bold text-gray-700">Link students *</legend>
                <div className="mt-2 max-h-56 space-y-1 overflow-y-auto rounded-xl border border-gray-200 p-2">
                  {studentsLoading ? (
                    <p className="px-3 py-5 text-center text-xs text-gray-500">Loading student list…</p>
                  ) : studentsError ? (
                    <div className="px-3 py-5 text-center">
                      <p role="alert" className="text-xs text-red-700">Could not load students: {studentsError}</p>
                      <button type="button" onClick={loadData} disabled={loading || studentsLoading} className="mt-2 text-xs font-bold text-[#C8102E] underline disabled:opacity-50">
                        Try again
                      </button>
                    </div>
                  ) : students.length ? students.map((student) => (
                    <label key={student.id} className="flex cursor-pointer items-center gap-3 rounded-lg px-3 py-2.5 transition hover:bg-gray-50">
                      <input
                        type="checkbox"
                        checked={selectedStudentIds.includes(student.id)}
                        onChange={() => toggleStudent(student.id)}
                        className="h-4 w-4 rounded border-gray-300 accent-[#C8102E]"
                      />
                      <span className="min-w-0 flex-1">
                        <span className="block truncate text-sm font-semibold text-gray-800">{fullName(student)}</span>
                        <span className="block text-xs text-gray-500">Admission no. {student.admission_number}</span>
                      </span>
                      <span className={`rounded-full px-2 py-1 text-[10px] font-semibold ${student.status === "active" ? "bg-emerald-50 text-emerald-700" : "bg-gray-100 text-gray-500"}`}>
                        {student.status}
                      </span>
                    </label>
                  )) : (
                    <p className="px-3 py-5 text-center text-xs text-gray-500">
                      No student profiles exist yet. Add a student in Admin &gt; Students before creating a parent account.
                    </p>
                  )}
                </div>
                <p className="mt-1 text-[11px] text-gray-500">Selected: {selectedStudentIds.length}</p>
              </fieldset>

              {error && (
                <p role="alert" className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700">{error}</p>
              )}
              <div className="flex justify-end gap-2 border-t border-gray-100 pt-4">
                <button type="button" onClick={closeModal} disabled={saving} className="rounded-xl border border-gray-200 px-4 py-2.5 text-sm font-bold text-gray-600 hover:bg-gray-50 disabled:opacity-50">Cancel</button>
                <button type="submit" disabled={saving || studentsLoading || Boolean(studentsError) || !students.length} className="rounded-xl bg-[#C8102E] px-5 py-2.5 text-sm font-bold text-white hover:bg-[#a50d25] disabled:cursor-not-allowed disabled:opacity-60">
                  {saving ? "Saving…" : editingParent ? "Save student links" : "Create account"}
                </button>
              </div>
            </form>
          </section>
        </div>
      )}
    </div>
  );
}
