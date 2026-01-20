import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import {
  getConfig,
  addConfig,
  updateConfig,
  deleteConfig,
  syncClasses,
  getClasses,
  registerStudent,
  getStudents,
  getStudent,
  deleteStudent,
  registerTeacher,
  getTeachers,
  getTeacher,
  getSubjects,
  addSubject,
  getSchedule,
  updateSchedule,
  toggleLoginAccess,
  getDashboard,
  deleteTeacher,
  deleteSubject,
} from "../services/admin.service";
import { queryKeys } from "../constants/queryKeys";

/* ===================== CONFIG ===================== */

export const useConfigs = () =>
  useQuery({
    queryKey: queryKeys.config,
    queryFn: getConfig,
  });

export const useAddConfig = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: addConfig,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: queryKeys.config });
    },
  });
};

export const useUpdateConfig = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, payload }) => updateConfig(id, payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: queryKeys.config });
    },
  });
};

export const useDeleteConfig = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: deleteConfig,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: queryKeys.config });
    },
  });
};

/* ===================== CLASSES ===================== */

export const useClasses = () =>
  useQuery({
    queryKey: queryKeys.classes,
    queryFn: getClasses,
  });

export const useAdminDashboard = () =>
  useQuery({
    queryKey: queryKeys.adminDashboard,
    queryFn: getDashboard,
  });

export const useSyncClasses = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: syncClasses,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: queryKeys.classes });
    },
  });
};

/* ===================== STUDENTS ===================== */

export const useStudents = (page = 1, limit = 10, filters = {}) =>
  useQuery({
    queryKey: [...queryKeys.students.all, page, limit, filters],
    queryFn: () => getStudents(page, limit, filters),
    keepPreviousData: true,
  });

export const useStudent = (id) =>
  useQuery({
    queryKey: queryKeys.students.single(id),
    queryFn: () => getStudent(id),
    enabled: !!id,
  });

export const useRegisterStudent = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: registerStudent,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: queryKeys.students.all });
    },
  });
};

export const useDeleteStudent = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: deleteStudent,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: queryKeys.students.all });
    },
  });
};

/* ===================== TEACHERS ===================== */

export const useTeachers = (page = 1, limit = 10, filters = {}) =>
  useQuery({
    queryKey: [...queryKeys.teachers.all, page, limit, filters],
    queryFn: () => getTeachers(page, limit, filters),
    keepPreviousData: true,
  });

export const useTeacher = (id) =>
  useQuery({
    queryKey: queryKeys.teachers.single(id),
    queryFn: () => getTeacher(id),
    enabled: !!id,
  });

export const useRegisterTeacher = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: registerTeacher,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: queryKeys.teachers.all });
    },
  });
};

// delete teacher
export const useDeleteTeacher = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: deleteTeacher,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: queryKeys.teachers.all });
    },
  });
};

/* ===================== SUBJECTS ===================== */

export const useSubjects = (classId) =>
  useQuery({
    queryKey: queryKeys.subjects.class(classId),
    queryFn: () => getSubjects(classId),
    enabled: !!classId,
  });

export const useAddSubject = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: addSubject,
    onSuccess: (_, { classId }) => {
      queryClient.invalidateQueries({
        queryKey: queryKeys.subjects.class(classId),
      });
    },
  });
};

export const useDeleteSubject = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: deleteSubject,
    onSuccess: (_, { subjectId, classId }) => {
      queryClient.invalidateQueries({
        queryKey: queryKeys.subjects.class(classId),
      });
    },
  });
};

/* ===================== SCHEDULE ===================== */

export const useGetSchedule = (classId) =>
  useQuery({
    queryKey: queryKeys.schedule.class(classId),
    queryFn: () => getSchedule(classId),
    enabled: !!classId,
  });

export const useUpdateSchedule = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: updateSchedule,
    onSuccess: (_, { classId }) => {
      queryClient.invalidateQueries({
        queryKey: queryKeys.schedule.class(classId),
      });
    },
  });
};

/* ===================== LOGINS ===================== */
export const useToggleLoginAccess = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: toggleLoginAccess,
    onSuccess: (_, { studentId }) => {
      queryClient.invalidateQueries({
        queryKey: queryKeys.students.single(studentId),
      });
    },
  });
};
