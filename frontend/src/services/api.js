const API_BASE = (process.env.NEXT_PUBLIC_API_BASE_URL || '').replace(/\/+$/, '');

// Central fetch wrapper that always includes credentials for HTTP-only cookies
const apiFetch = async (endpoint, options = {}) => {
  if (!API_BASE) {
    throw new Error('NEXT_PUBLIC_API_BASE_URL is not configured for the frontend.');
  }

  const isFormData = typeof FormData !== 'undefined' && options.body instanceof FormData;
  const token = typeof window !== 'undefined' ? localStorage.getItem('token') : null;

  const headers = {
    ...(!isFormData && { 'Content-Type': 'application/json' }),
    ...(token && { 'Authorization': `Bearer ${token}` }),
    ...options.headers,
  };

  const res = await fetch(`${API_BASE}${endpoint}`, {
    ...options,
    headers,
    credentials: 'include', // Automatically passes & receives HTTP-only cookies
  });

  const contentType = res.headers.get('content-type') || '';
  if (!contentType.toLowerCase().includes('json')) {
    throw new Error(
      `API request ${endpoint.split('?')[0]} returned a non-JSON response (HTTP ${res.status}). Check that the backend is running with this route and that NEXT_PUBLIC_API_BASE_URL points to its /api base URL.`
    );
  }

  return res.json();
};

export const authAPI = {
  login: (username, password) =>
    apiFetch('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ username, password }),
    }),
  getMe: () => apiFetch('/auth/me'),
  changePassword: (currentPassword, newPassword) =>
    apiFetch('/auth/change-password', {
      method: 'POST',
      body: JSON.stringify({ currentPassword, newPassword }),
    }),
  logout: async () => {
    try {
      return await apiFetch('/auth/logout', { method: 'POST' });
    } catch (err) {
      console.warn('Logout API error:', err);
      return { success: true };
    }
  },
};

export const studentAPI = {
  getAll: () => apiFetch('/students'),
  // data can be FormData (with photo) or plain object
  create: (data) =>
    apiFetch('/students', {
      method: 'POST',
      body: data instanceof FormData ? data : JSON.stringify(data),
    }),
  update: (id, data) =>
    apiFetch(`/students/${id}`, {
      method: 'PUT',
      body: data instanceof FormData ? data : JSON.stringify(data),
    }),
  delete: (id) => apiFetch(`/students/${id}`, { method: 'DELETE' }),
};

export const parentAPI = {
  getAll: () => apiFetch('/parents'),
  create: (data) =>
    apiFetch('/parents', {
      method: 'POST',
      body: JSON.stringify(data),
    }),
  updateStudents: (parentId, studentIds) =>
    apiFetch(`/parents/${parentId}/students`, {
      method: 'PUT',
      body: JSON.stringify({ student_ids: studentIds }),
    }),
};

export const parentPortalAPI = {
  getChildren: () => apiFetch('/parent-portal/children'),
};

export const teacherAPI = {
  getPublic: () => apiFetch('/teachers/public'),
  getAll: () => apiFetch('/teachers'),
  create: (data) =>
    apiFetch('/teachers', {
      method: 'POST',
      body: typeof FormData !== 'undefined' && data instanceof FormData ? data : JSON.stringify(data),
    }),
  update: (id, data) =>
    apiFetch(`/teachers/${id}`, {
      method: 'PUT',
      body: typeof FormData !== 'undefined' && data instanceof FormData ? data : JSON.stringify(data),
    }),
  delete: (id) => apiFetch(`/teachers/${id}`, { method: 'DELETE' }),
};

export const staffAPI = {
  getAll: () => apiFetch('/staff'),
  create: (data) =>
    apiFetch('/staff', {
      method: 'POST',
      body: JSON.stringify(data),
    }),
  update: (id, data) =>
    apiFetch(`/staff/${id}`, {
      method: 'PUT',
      body: JSON.stringify(data),
    }),
  delete: (id) => apiFetch(`/staff/${id}`, { method: 'DELETE' }),
};

export const employeeDutyScheduleAPI = {
  getAll: () => apiFetch('/duty-schedules'),
  getMine: () => apiFetch('/duty-schedules/mine'),
  getForEmployee: (employeeType, employeeId) =>
    apiFetch(`/duty-schedules/employee/${encodeURIComponent(employeeType)}/${encodeURIComponent(employeeId)}`),
  save: (employeeType, employeeId, data) =>
    apiFetch(`/duty-schedules/${encodeURIComponent(employeeType)}/${encodeURIComponent(employeeId)}`, {
      method: 'PUT',
      body: JSON.stringify(data),
    }),
  delete: (employeeType, employeeId) =>
    apiFetch(`/duty-schedules/${encodeURIComponent(employeeType)}/${encodeURIComponent(employeeId)}`, {
      method: 'DELETE',
    }),
};

export const courseAPI = {
  getPublic: () => apiFetch('/courses/public', { cache: 'no-store' }),
  getAll: () => apiFetch('/courses', { cache: 'no-store' }),
  getBatches: (courseId) => apiFetch(`/courses/${encodeURIComponent(courseId)}/batches`),
  createBatch: (courseId, data) =>
    apiFetch(`/courses/${encodeURIComponent(courseId)}/batches`, {
      method: 'POST',
      body: JSON.stringify(data),
    }),
  create: (data) =>
    apiFetch('/courses', {
      method: 'POST',
      body: JSON.stringify(data),
    }),
  update: (id, data) =>
    apiFetch(`/courses/${id}`, {
      method: 'PUT',
      body: JSON.stringify(data),
    }),
  delete: (id) => apiFetch(`/courses/${id}`, { method: 'DELETE' }),
};

export const batchAPI = {
  getAll: () => apiFetch('/batches', { cache: 'no-store' }),
  create: (data) =>
    apiFetch('/batches', {
      method: 'POST',
      body: JSON.stringify(data),
    }),
  update: (id, data) =>
    apiFetch(`/batches/${encodeURIComponent(id)}`, {
      method: 'PUT',
      body: JSON.stringify(data),
    }),
  delete: (id) =>
    apiFetch(`/batches/${encodeURIComponent(id)}`, { method: 'DELETE' }),
};

export const galleryAPI = {
  getAll: () => apiFetch('/gallery'),
  upload: (formData) =>
    apiFetch('/gallery', {
      method: 'POST',
      body: formData,
    }),
  delete: (id) => apiFetch(`/gallery/${id}`, { method: 'DELETE' }),
};

export const heroBannerAPI = {
  getActive: () => apiFetch('/hero-banners'),
  getAll: () => apiFetch('/hero-banners/admin'),
  upload: (formData) =>
    apiFetch('/hero-banners', {
      method: 'POST',
      body: formData,
    }),
  setActive: (id, active) =>
    apiFetch(`/hero-banners/${id}/active`, {
      method: 'PATCH',
      body: JSON.stringify({ active }),
    }),
  setDisplayOrder: (id, displayOrder) =>
    apiFetch(`/hero-banners/${id}/order`, {
      method: 'PATCH',
      body: JSON.stringify({ display_order: displayOrder }),
    }),
  delete: (id) => apiFetch(`/hero-banners/${id}`, { method: 'DELETE' }),
};

export const resultAPI = {
  getAll: () => apiFetch('/results'),
  getMine: (studentId) =>
    apiFetch(`/results/mine${studentId ? `?studentId=${encodeURIComponent(studentId)}` : ''}`),
  upload: (formData) =>
    apiFetch('/results/upload', {
      method: 'POST',
      body: formData,
    }),
};

export const studentPortalAPI = {
  getProfile: (studentId) =>
    apiFetch(`/student-portal/profile${studentId ? `?studentId=${encodeURIComponent(studentId)}` : ''}`),
  getCourses: (studentId) =>
    apiFetch(`/student-portal/courses${studentId ? `?studentId=${encodeURIComponent(studentId)}` : ''}`),
};

export const permissionsAPI = {
  getAll: () => apiFetch('/permissions'),
  getUsers: (filters = {}) => {
    const params = new URLSearchParams();
    Object.entries(filters).forEach(([key, value]) => {
      if (value !== '' && value !== null && value !== undefined) params.set(key, value);
    });
    return apiFetch(`/permissions/users?${params.toString()}`);
  },
  getBatchAccess: () => apiFetch('/permissions/batch-access'),
  updateTeacherBatchAccess: (teacherId, batchIds) =>
    apiFetch(`/permissions/batch-access/teachers/${encodeURIComponent(teacherId)}`, {
      method: 'PUT',
      body: JSON.stringify({ batch_ids: batchIds }),
    }),
  createRole: (name) =>
    apiFetch('/permissions/roles', {
      method: 'POST',
      body: JSON.stringify({ name }),
    }),
  updateRole: (roleId, name) =>
    apiFetch(`/permissions/roles/${encodeURIComponent(roleId)}`, {
      method: 'PUT',
      body: JSON.stringify({ name }),
    }),
  updatePermissions: (roleId, permissions) =>
    apiFetch(`/permissions/roles/${encodeURIComponent(roleId)}/permissions`, {
      method: 'PUT',
      body: JSON.stringify({ permissions }),
    }),
  deleteRole: (roleId) =>
    apiFetch(`/permissions/roles/${encodeURIComponent(roleId)}`, { method: 'DELETE' }),
  assignUserRole: (userId, roleId) =>
    apiFetch(`/permissions/users/${encodeURIComponent(userId)}/role`, {
      method: 'PATCH',
      body: JSON.stringify({ role_id: roleId }),
    }),
};
