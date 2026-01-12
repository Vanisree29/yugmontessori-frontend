import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { queryKeys } from "../constants/queryKeys";
import {
  getAttendanceStats,
  getFirstPeriod,
  getMonthlyAttendance,
  getTeacherClasses,
  submitAttendance,
} from "../services/teacher.service";

export const useTeacherClasses = () => {
  return useQuery({
    queryKey: queryKeys.teacherClasses.all,
    queryFn: getTeacherClasses,
  });
};

export const useFirstPeriod = () => {
  return useQuery({
    queryKey: queryKeys.teacherFirstPeriod,
    queryFn: getFirstPeriod,
  });
};

export const useAttendanceStats = () => {
  return useQuery({
    queryKey: queryKeys.attendanceStats,
    queryFn: getAttendanceStats,
  });
};

export const useSubmitAttendance = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (payload) => submitAttendance(payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: queryKeys.teacherFirstPeriod });
    },
  });
};

export const useMonthlyAttendance = ({ month, year, classId, teacherId }) => {
  return useQuery({
    queryKey: ["monthlyAttendance", month, year, classId, teacherId],
    queryFn: () => getMonthlyAttendance({ month, year, classId, teacherId }),
    enabled: !!month && !!year && !!teacherId,
  });
};
