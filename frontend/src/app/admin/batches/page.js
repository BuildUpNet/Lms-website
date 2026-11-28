"use client";

import { useEffect, useState } from "react";
import { batchAPI, courseAPI } from "@/services/api";

const emptyForm = {
  batch_name: "",
  course_id: "",
  start_date: "",
  end_date: "",
  start_time: "",
  end_time: "",
  status: "active",
};

const statusColor = {
  active: "bg-emerald-50 text-emerald-700",
  inactive: "bg-gray-100 text-gray-500",
};

export default function BatchesPage() {
  const [batches, setBatches] = useState([]);
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState("");
  const [notice, setNotice] = useState("");
  const [search, setSearch] = useState("");
  const [courseFilter, setCourseFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");
  const [showForm, setShowForm] = useState(false);
  const [editingBatch, setEditingBatch] = useState(null);
  const [form, setForm] = useState(emptyForm);
  const [formError, setFormError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    const initialCourseId = new URLSearchParams(window.location.search).get("courseId");
    if (initialCourseId) setCourseFilter(initialCourseId);
    loadData();
  }, []);

  const loadData = async () => {
    setLoading(true);
    setLoadError("");
    try {
      const [batchResponse, courseResponse] = await Promise.all([
        batchAPI.getAll(),
        courseAPI.getAll(),
      ]);
      if (!batchResponse.success || !Array.isArray(batchResponse.data)) {
        throw new Error(batchResponse.message || "Failed to load batches.");
      }
      if (!courseResponse.success || !Array.isArray(courseResponse.data)) {
        throw new Error(courseResponse.message || "Failed to load courses.");
      }
      setBatches(batchResponse.data);
      setCourses(courseResponse.data);
    } catch (error) {
      setLoadError(error.message || "Could not load batches.");
    } finally {
      setLoading(false);
    }
  };

  const openCreateForm = () => {
    setEditingBatch(null);
    setForm({ ...emptyForm, course_id: courses[0] ? String(courses[0].id) : "" });
    setFormError("");
    setNotice("");
    setShowForm(true);
  };

  const openEditForm = (batch) => {
    setEditingBatch(batch);
    setForm({
      batch_name: batch.batch_name || "",
      course_id: String(batch.course_id),
      start_date: batch.start_date || "",
      end_date: batch.end_date || "",
      start_time: batch.start_time || "",
      end_time: batch.end_time || "",
      status: batch.status || "active",
    });
    setFormError("");
    setNotice("");
    setShowForm(true);
  };

  const closeForm = () => {
    setShowForm(false);
    setEditingBatch(null);
    setForm(emptyForm);
    setFormError("");
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setFormError("");
    if (!form.course_id) {
      setFormError("Select a course for this batch.");
      return;
    }
    if (!form.batch_name.trim()) {
      setFormError("Enter a name for this batch.");
      return;
    }
    if (!form.start_date || !form.end_date || form.end_date < form.start_date) {
      setFormError("Choose valid start and end dates.");
      return;
    }
    if (!form.start_time || !form.end_time || form.end_time <= form.start_time) {
      setFormError("Enter both times and make sure the end time is later.");
      return;
    }

    setSubmitting(true);
    try {
      const data = {
        ...form,
        batch_name: form.batch_name.trim(),
        course_id: Number(form.course_id),
      };
      const response = editingBatch
        ? await batchAPI.update(editingBatch.id, data)
        : await batchAPI.create(data);
      if (!response.success || !response.data) {
        throw new Error(response.message || "Could not save this batch.");
      }

      if (editingBatch) {
        setBatches((current) => current.map((batch) =>
          String(batch.id) === String(response.data.id) ? response.data : batch
        ));
      } else {
        setBatches((current) => [response.data, ...current]);
      }
      setNotice(response.message || "Batch saved successfully.");
      closeForm();
    } catch (error) {
      setFormError(error.message || "Could not save this batch.");
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (batch) => {
    if (!confirm(`Remove "${batch.batch_name}" from ${batch.course_name}?`)) return;
    setNotice("");
    setLoadError("");
    try {
      const response = await batchAPI.delete(batch.id);
      if (!response.success) {
        throw new Error(response.message || "Could not remove this batch.");
      }
      setBatches((current) => current.filter((item) => String(item.id) !== String(batch.id)));
      setNotice(response.message || "Batch removed successfully.");
    } catch (error) {
      setLoadError(error.message || "Could not remove this batch.");
    }
  };

  const filteredBatches = batches.filter((batch) => {
    const query = search.trim().toLowerCase();
    const matchesSearch = !query ||
      batch.batch_name?.toLowerCase().includes(query) ||
      batch.course_name?.toLowerCase().includes(query);
    const matchesCourse = courseFilter === "all" || String(batch.course_id) === courseFilter;
    const matchesStatus = statusFilter === "all" || batch.status === statusFilter;
    return matchesSearch && matchesCourse && matchesStatus;
  });

  return (
    <div className="space-y-5">
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-xl font-extrabold text-[#1a1a2e]">Batches</h1>
          <p className="text-sm text-gray-500">Create batches and manage their course assignments.</p>
        </div>
        <button
          type="button"
          onClick={openCreateForm}
          disabled={!courses.length}
          className="flex items-center gap-2 self-start rounded-xl bg-[#C8102E] px-4 py-2 text-sm font-bold text-white transition-colors hover:bg-[#a50d25] disabled:cursor-not-allowed disabled:opacity-50 sm:self-auto"
        >
          <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2} aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
          </svg>
          Add batch
        </button>
      </div>

      {loadError && (
        <div role="alert" className="flex items-center justify-between gap-3 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          <span>{loadError}</span>
          <button type="button" onClick={loadData} className="shrink-0 font-semibold underline">Retry</button>
        </div>
      )}
      {notice && <p role="status" className="rounded-xl border border-emerald-100 bg-emerald-50 px-4 py-3 text-sm font-semibold text-emerald-700">{notice}</p>}

      <div className="grid gap-3 sm:grid-cols-3">
        {[
          { label: "Total batches", value: batches.length, color: "text-[#1a1a2e]" },
          { label: "Active", value: batches.filter((batch) => batch.status === "active").length, color: "text-emerald-700" },
          { label: "Courses", value: new Set(batches.map((batch) => String(batch.course_id))).size, color: "text-[#C8102E]" },
        ].map((item) => (
          <div key={item.label} className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
            <p className="text-xs font-semibold uppercase tracking-wide text-gray-400">{item.label}</p>
            <p className={`mt-1 text-2xl font-extrabold ${item.color}`}>{item.value}</p>
          </div>
        ))}
      </div>

      <div className="flex flex-col gap-3 rounded-2xl border border-gray-100 bg-white p-4 shadow-sm lg:flex-row">
        <input
          type="search"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          placeholder="Search batch or course..."
          className="min-w-0 flex-1 rounded-xl border border-gray-200 px-3 py-2 text-sm outline-none focus:border-[#C8102E]"
        />
        <select value={courseFilter} onChange={(event) => setCourseFilter(event.target.value)} className="rounded-xl border border-gray-200 bg-white px-3 py-2 text-sm text-gray-700">
          <option value="all">All courses</option>
          {courses.map((course) => <option key={course.id} value={String(course.id)}>{course.course_name}</option>)}
        </select>
        <select value={statusFilter} onChange={(event) => setStatusFilter(event.target.value)} className="rounded-xl border border-gray-200 bg-white px-3 py-2 text-sm text-gray-700">
          <option value="all">All statuses</option>
          <option value="active">Active</option>
          <option value="inactive">Inactive</option>
        </select>
      </div>

      <div className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm">
        {loading ? (
          <div className="py-16 text-center">
            <div className="mx-auto mb-3 h-8 w-8 animate-spin rounded-full border-4 border-[#C8102E] border-t-transparent" />
            <p className="text-sm text-gray-400">Loading batches...</p>
          </div>
        ) : filteredBatches.length ? (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-gray-100 bg-[#f7f8fc]">
                  {["Batch", "Course", "Schedule", "Time", "Status", "Actions"].map((heading) => (
                    <th key={heading} className="whitespace-nowrap px-4 py-3 text-xs font-bold uppercase tracking-wide text-gray-500">{heading}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {filteredBatches.map((batch) => (
                  <tr key={batch.id} className="transition-colors hover:bg-gray-50">
                    <td className="px-4 py-3 font-semibold text-[#1a1a2e]">{batch.batch_name}</td>
                    <td className="px-4 py-3 text-gray-600">{batch.course_name}</td>
                    <td className="whitespace-nowrap px-4 py-3 text-xs text-gray-500">{batch.start_date} – {batch.end_date}</td>
                    <td className="whitespace-nowrap px-4 py-3 text-xs text-gray-500">{batch.start_time || "—"} – {batch.end_time || "—"}</td>
                    <td className="px-4 py-3">
                      <span className={`rounded-full px-2.5 py-1 text-xs font-semibold capitalize ${statusColor[batch.status] || statusColor.inactive}`}>{batch.status}</span>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2">
                        <button type="button" onClick={() => openEditForm(batch)} className="rounded-lg px-2.5 py-1.5 text-xs font-semibold text-blue-700 transition hover:bg-blue-50">Edit / reassign</button>
                        <button type="button" onClick={() => handleDelete(batch)} className="rounded-lg px-2.5 py-1.5 text-xs font-semibold text-red-600 transition hover:bg-red-50">Remove</button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="px-6 py-16 text-center">
            <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-red-50 text-[#C8102E]">
              <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.7} aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" d="M8 3v3m8-3v3M4 9h16M5 5h14a1 1 0 0 1 1 1v13H4V6a1 1 0 0 1 1-1Zm3 8h3m-3 3h6" />
              </svg>
            </span>
            <p className="mt-3 text-sm font-bold text-gray-700">{batches.length ? "No batches match these filters" : "No batches created yet"}</p>
            <p className="mt-1 text-xs text-gray-500">
              {batches.length
                ? "Change your search or filters to see more results."
                : courses.length
                  ? "Create a batch and assign it to a course to get started."
                  : "Add a course first; every batch must belong to a course."}
            </p>
          </div>
        )}
      </div>

      {showForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#10101c]/60 p-4 backdrop-blur-sm" onClick={closeForm}>
          <section role="dialog" aria-modal="true" aria-labelledby="batch-form-title" className="max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-3xl bg-white shadow-2xl" onClick={(event) => event.stopPropagation()}>
            <header className="flex items-start justify-between gap-4 rounded-t-3xl bg-gradient-to-br from-[#1a1a2e] via-[#24243c] to-[#C8102E] px-6 py-5 text-white">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-white/70">Course management</p>
                <h2 id="batch-form-title" className="mt-1 text-xl font-extrabold">{editingBatch ? "Edit batch" : "Create a batch"}</h2>
                <p className="mt-1 text-sm text-white/80">{editingBatch ? "Update its details or assign it to another course." : "Choose the course this batch belongs to."}</p>
              </div>
              <button type="button" onClick={closeForm} aria-label="Close batch form" className="rounded-xl border border-white/20 bg-white/10 p-2 text-white transition hover:bg-white/20">
                <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" d="m6 6 12 12M18 6 6 18" />
                </svg>
              </button>
            </header>
            <form className="space-y-4 p-5 sm:p-6" onSubmit={handleSubmit}>
              <div>
                <label htmlFor="batch-course" className="mb-1 block text-xs font-semibold text-gray-600">Course <span className="text-[#C8102E]">*</span></label>
                <select id="batch-course" required value={form.course_id} onChange={(event) => setForm((current) => ({ ...current, course_id: event.target.value }))} className="w-full rounded-xl border border-gray-200 bg-white px-3 py-2.5 text-sm text-gray-700 outline-none focus:border-[#C8102E]">
                  <option value="" disabled>Select a course</option>
                  {courses.map((course) => <option key={course.id} value={String(course.id)}>{course.course_name}</option>)}
                </select>
              </div>
              <div>
                <label htmlFor="managed-batch-name" className="mb-1 block text-xs font-semibold text-gray-600">Batch name <span className="text-[#C8102E]">*</span></label>
                <input id="managed-batch-name" required maxLength={100} value={form.batch_name} onChange={(event) => setForm((current) => ({ ...current, batch_name: event.target.value }))} placeholder="e.g. JEE 2027 — Morning" className="w-full rounded-xl border border-gray-200 px-3 py-2.5 text-sm text-gray-700 outline-none focus:border-[#C8102E]" />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label htmlFor="managed-batch-start-date" className="mb-1 block text-xs font-semibold text-gray-600">Start date <span className="text-[#C8102E]">*</span></label>
                  <input id="managed-batch-start-date" required type="date" value={form.start_date} onChange={(event) => setForm((current) => ({ ...current, start_date: event.target.value }))} className="w-full rounded-xl border border-gray-200 px-3 py-2 text-sm text-gray-700 outline-none focus:border-[#C8102E]" />
                </div>
                <div>
                  <label htmlFor="managed-batch-end-date" className="mb-1 block text-xs font-semibold text-gray-600">End date <span className="text-[#C8102E]">*</span></label>
                  <input id="managed-batch-end-date" required type="date" min={form.start_date || undefined} value={form.end_date} onChange={(event) => setForm((current) => ({ ...current, end_date: event.target.value }))} className="w-full rounded-xl border border-gray-200 px-3 py-2 text-sm text-gray-700 outline-none focus:border-[#C8102E]" />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label htmlFor="managed-batch-start-time" className="mb-1 block text-xs font-semibold text-gray-600">Start time <span className="text-[#C8102E]">*</span></label>
                  <input id="managed-batch-start-time" required type="time" value={form.start_time} onChange={(event) => setForm((current) => ({ ...current, start_time: event.target.value }))} className="w-full rounded-xl border border-gray-200 px-3 py-2 text-sm text-gray-700 outline-none focus:border-[#C8102E]" />
                </div>
                <div>
                  <label htmlFor="managed-batch-end-time" className="mb-1 block text-xs font-semibold text-gray-600">End time <span className="text-[#C8102E]">*</span></label>
                  <input id="managed-batch-end-time" required type="time" value={form.end_time} onChange={(event) => setForm((current) => ({ ...current, end_time: event.target.value }))} className="w-full rounded-xl border border-gray-200 px-3 py-2 text-sm text-gray-700 outline-none focus:border-[#C8102E]" />
                </div>
              </div>
              <div>
                <label htmlFor="managed-batch-status" className="mb-1 block text-xs font-semibold text-gray-600">Status</label>
                <select id="managed-batch-status" value={form.status} onChange={(event) => setForm((current) => ({ ...current, status: event.target.value }))} className="w-full rounded-xl border border-gray-200 bg-white px-3 py-2.5 text-sm text-gray-700 outline-none focus:border-[#C8102E]">
                  <option value="active">Active</option>
                  <option value="inactive">Inactive</option>
                </select>
              </div>
              {formError && <p role="alert" className="rounded-xl border border-red-100 bg-red-50 px-3 py-2 text-sm text-red-700">{formError}</p>}
              <div className="flex gap-3 pt-1">
                <button type="button" onClick={closeForm} className="flex-1 rounded-xl border border-gray-200 py-2.5 text-sm font-semibold text-gray-600 transition hover:bg-gray-50">Cancel</button>
                <button type="submit" disabled={submitting} className="flex-1 rounded-xl bg-[#C8102E] py-2.5 text-sm font-bold text-white transition hover:bg-[#a50d25] disabled:cursor-not-allowed disabled:opacity-60">
                  {submitting ? "Saving..." : editingBatch ? "Save changes" : "Create batch"}
                </button>
              </div>
            </form>
          </section>
        </div>
      )}
    </div>
  );
}
