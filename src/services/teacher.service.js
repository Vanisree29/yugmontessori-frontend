import { api } from "./apiClient";

export const getTeacherClasses = async () => {
  const res = await api.get("/api/teacher/classes");
  return res.data?.assignments;
};

export const getFirstPeriod = async () => {
  const res = await api.get("/api/teacher/class/first");
  return res.data;
};

export const submitAttendance = async (data) => {
  const res = await api.post("/api/teacher/attendance/mark", data);
  return res.data;
};

export const getAttendanceStats = async () => {
  const res = await api.get("/api/teacher/attendance/stats");
  return res.data;
};

export const getMonthlyAttendance = async ({
  month,
  year,
  classId,
  teacherId,
}) => {
  const res = await api.get("/api/teacher/attendance/monthly", {
    params: {
      month,
      year,
      classId,
      teacherId,
    },
  });

  return res.data;
};
