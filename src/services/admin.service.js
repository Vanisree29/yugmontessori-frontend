import { api } from "./apiClient";

export const getConfig = async () => {
  const res = await api.get("/api/admin/configs");
  return res.data;
};

export const addConfig = async (payload) => {
  const res = await api.post("/api/admin/configs", payload);
  return res.data;
};

export const updateConfig = async (id, payload) => {
  const res = await api.put(`/api/admin/configs/${id}`, payload);
  return res.data;
};

export const deleteConfig = async (id) => {
  const res = await api.delete(`/api/admin/configs/${id}`);
  return res.data;
};

export const syncClasses = async ({ grade, houses, year }) => {
  const res = await api.post("/api/admin/classes", { grade, houses, year });
  return res.data;
};

export const getClasses = async () => {
  const res = await api.get("/api/admin/classes");
  return res.data;
};

export const registerStudent = async (data) => {
  await api.post("/api/admin/student/register", { data });
};

export const registerTeacher = async (data) => {
  await api.post("/api/admin/teacher/register", { data });
};

export const getStudents = async (page, limit, filters = {}) => {
  try {
    const params = new URLSearchParams({
      page: page.toString(),
      limit: limit.toString(),
    });

    // FIX: Send the correct parameter names that match your API
    if (filters.name) params.append("name", filters.name);
    if (filters.admissionNumber)
      params.append("admissionNumber", filters.admissionNumber);
    if (filters.rollNumber) params.append("rollNumber", filters.rollNumber);
    if (filters.classId) params.append("classId", filters.classId);
    if (filters.gender) params.append("gender", filters.gender);

    const res = await api.get(`/api/admin/students?${params.toString()}`);
    return res.data;
  } catch (error) {
    console.log(error);
    throw error; // IMPORTANT: throw the error so React Query can catch it
  }
};

export const getTeachers = async (page, limit, filters = {}) => {
  const params = new URLSearchParams({
    page: page.toString(),
    limit: limit.toString(),
  });

  if (filters.name) params.append("name", filters.name);
  if (filters.employeeId) params.append("employeeId", filters.employeeId);
  if (filters.phone) params.append("phone", filters.phone);
  if (filters.subject) params.append("subject", filters.subject);

  const res = await api.get(`/api/admin/teachers?${params.toString()}`);
  return res.data;
};

export const getStudent = async (id) => {
  try {
    const res = await api.get(`/api/admin/student/${id}`);
    return res.data;
  } catch (error) {
    console.log(error);
    return error;
  }
};

export const getTeacher = async (id) => {
  try {
    const res = await api.get(`/api/admin/teacher/${id}`);
    return res.data;
  } catch (error) {
    console.log(error);
    return error;
  }
};

export const deleteStudent = async (id) => {
  try {
    const res = await api.delete(`/api/admin/student/${id}`);
    return res.data;
  } catch (error) {
    console.log(error);
    return error;
  }
};

// Delete teacher
export const deleteTeacher = async (id) => {
  try {
    const res = await api.delete(`/api/admin/teacher/${id}`);
    return res.data;
  } catch (error) {
    console.log(error);
    return error;
  }
};

export const getSubjects = async (id) => {
  const res = await api.get(`/api/admin/subjects/${id}`);
  return res.data;
};

export const addSubject = async (data) => {
  try {
    const res = await api.post(`/api/admin/subject`, data);
    return res.data;
  } catch (error) {
    console.log(error);
    return error;
  }
};

export const deleteSubject = async (id) => {
  try {
    const res = await api.delete(`/api/admin/subject/${id}`);
    return res.data;
  } catch (error) {
    console.log(error);
    return error;
  }
};

export const getSchedule = async (id) => {
  const res = await api.get(`/api/admin/schedule/${id}`);
  return res.data;
};

export const updateSchedule = async ({ id, schedule, config }) => {
  const res = await api.post(`/api/admin/schedule/${id}`, {
    schedule,
    config,
  });

  return res.data;
};

export const toggleLoginAccess = async (data) => {
  const res = await api.post(`/api/admin/login-access/toggle`, data);

  return res.data;
};

export const getDashboard = async () => {
  const res = await api.get(`/api/admin/dashboard`);
  return res.data;
};

export const getPhoneNumbers = async (type) => {
  try {
    let res;
    if (type === "all") {
      res = await api.get(`/api/admin/phone-numbers?type=all`);
    } else {
      res = await api.get(`/api/admin/phone-numbers?classId=${type}`);
    }

    return res?.data?.phoneNumbers;
  } catch (error) {
    console.log(error);
    return false;
  }
};

export const sendMessage = async (contacts, message, type) => {
  try {
    const res = await api.post(`/api/admin/send-message`, {
      contacts,
      message,
      type: "WHATSAPP",
    });

    return res.data;
  } catch (error) {
    console.error(error);
    return false;
  }
};

export const attendanceNotice = async () => {
  try {
    const res = await api.get(`/api/admin/attendance/notice`);
    return res.data;
  } catch (error) {
    console.error(error);
    return false;
  }
};
