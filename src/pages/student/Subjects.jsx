import React, { useState, useMemo, Fragment, useEffect } from "react";
import {
  Clock,
  Plus,
  BookOpen,
  User,
  Coffee,
  Utensils,
  Edit2,
  Trash2,
  Calendar,
  Edit,
  Eye,
  Loader2,
  Save,
  RefreshCw,
  AlertTriangle,
  X,
} from "lucide-react";
import {
  useAddSubject,
  useSubjects,
  useTeachers,
  useConfigs,
  useGetSchedule,
  useUpdateSchedule,
  useDeleteSubject,
} from "../../hooks/use.admin";
import SubjectModal from "../../components/UI/SubjectModal";
import { useParams } from "react-router-dom";
import toast from "react-hot-toast";

// Delete Confirmation Modal
const DeleteModal = ({ isOpen, onClose, onConfirm, subject, isDeleting }) => {
  if (!isOpen || !subject) return null;

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl shadow-2xl max-w-md w-full">
        {/* Header */}
        <div className="flex items-start gap-3 p-5 border-b border-gray-200">
          <div className="shrink-0 w-10 h-10 rounded-full bg-red-100 flex items-center justify-center">
            <AlertTriangle className="h-5 w-5 text-red-600" />
          </div>
          <div className="flex-1">
            <h3 className="text-lg font-bold text-gray-900">Delete Subject</h3>
            <p className="text-sm text-gray-600 mt-1">
              This action cannot be undone
            </p>
          </div>
          <button
            onClick={onClose}
            className="shrink-0 p-1 hover:bg-gray-100 rounded transition-colors"
            disabled={isDeleting}
          >
            <X className="h-5 w-5 text-gray-500" />
          </button>
        </div>

        {/* Body */}
        <div className="p-5 space-y-4">
          {/* Subject Info */}
          <div className="bg-gray-50 rounded-lg p-3 border border-gray-200">
            <div className="font-semibold text-gray-900">{subject.name}</div>
            <div className="text-sm text-gray-600 flex items-center gap-1 mt-1">
              <User className="h-3 w-3" />
              {subject.teacherName}
            </div>
          </div>

          {/* Warning Message */}
          <div className="text-sm text-gray-700 space-y-2">
            <p>Deleting this subject will:</p>
            <ul className="list-disc list-inside space-y-1 text-gray-600 ml-1">
              <li>Remove it from all schedule slots</li>
              <li>Permanently delete the subject data</li>
              <li>Cannot be undone</li>
            </ul>
          </div>
        </div>

        {/* Footer */}
        <div className="flex gap-3 p-5 border-t border-gray-200 bg-gray-50 rounded-b-xl">
          <button
            onClick={onClose}
            className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-100 transition-colors font-medium"
            disabled={isDeleting}
          >
            Cancel
          </button>
          <button
            onClick={() => onConfirm(subject.id)}
            disabled={isDeleting}
            className="flex-1 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors font-medium disabled:bg-gray-300 disabled:cursor-not-allowed flex items-center justify-center gap-2"
          >
            {isDeleting ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                Deleting...
              </>
            ) : (
              "Delete Subject"
            )}
          </button>
        </div>
      </div>
    </div>
  );
};

const calculatePeriodTime = (startTime, period, periodDuration, breaks) => {
  const [hours, minutes] = startTime.split(":").map(Number);
  let totalMinutes = hours * 60 + minutes;
  totalMinutes += (period - 1) * periodDuration;

  breaks.forEach((brk) => {
    if (period > brk.afterPeriod) {
      totalMinutes += brk.duration;
    }
  });

  const startHour = Math.floor(totalMinutes / 60);
  const startMin = totalMinutes % 60;
  const endTotalMin = totalMinutes + periodDuration;
  const endHour = Math.floor(endTotalMin / 60);
  const endMin = endTotalMin % 60;

  return {
    start: `${String(startHour).padStart(2, "0")}:${String(startMin).padStart(2, "0")}`,
    end: `${String(endHour).padStart(2, "0")}:${String(endMin).padStart(2, "0")}`,
  };
};

const transformConfigData = (configsData) => {
  if (!configsData) return null;

  const config = {
    weekDays: [],
    periodsPerDay: 8,
    periodDuration: 45,
    breaks: [],
    startTime: "09:00",
  };

  configsData.forEach((item) => {
    switch (item.keyname) {
      case "weekDays":
        config.weekDays = item.value;
        break;
      case "periodsPerDay":
        config.periodsPerDay = parseInt(item.value[0]);
        break;
      case "periodDuration":
        config.periodDuration = parseInt(item.value[0]);
        break;
      case "startTime":
        config.startTime = item.value[0];
        break;
      case "breaks":
        try {
          config.breaks = JSON.parse(item.value[0]);
        } catch (e) {
          config.breaks = [];
        }
        break;
    }
  });

  return config;
};

const transformScheduleSlots = (scheduleSlots) => {
  const schedule = {};

  if (!scheduleSlots) return schedule;

  scheduleSlots.forEach((slot) => {
    if (!slot.isBreak && slot.subjectId) {
      if (!schedule[slot.day]) {
        schedule[slot.day] = {};
      }
      schedule[slot.day][slot.period] = slot.subjectId;
    }
  });

  return schedule;
};

export default function ClassSchedule() {
  const { classid } = useParams();

  // API Hooks
  const {
    data: configsData,
    isLoading: configsLoading,
    isError: configsError,
  } = useConfigs();

  const { data: teachers, isLoading: teachersLoading } = useTeachers(
    1,
    100,
    {},
  );

  const {
    data: subjectsData,
    isLoading: subjectsLoading,
    isError: subjectsError,
    refetch: refetchSubjects,
  } = useSubjects(classid);

  const {
    data: scheduleSlots,
    isLoading: scheduleLoading,
    isError: scheduleError,
    refetch: refetchSchedule,
  } = useGetSchedule(classid);

  const addSubjectMutation = useAddSubject();
  const deleteSubjectMutation = useDeleteSubject();
  const updateScheduleMutation = useUpdateSchedule();

  // Transform config data
  const config = useMemo(() => transformConfigData(configsData), [configsData]);

  // Transform subjects data
  const subjects = useMemo(() => {
    if (!subjectsData) return [];
    return subjectsData.map((subject) => ({
      id: subject.id,
      name: subject.name,
      teacherId: subject.teacherId,
      teacherName: subject.teacher ? subject.teacher.name : "Unassigned",
      classId: subject.classId,
    }));
  }, [subjectsData]);

  const [showSubjectModal, setShowSubjectModal] = useState(false);
  const [editingSubject, setEditingSubject] = useState(null);
  const [isEditMode, setIsEditMode] = useState(false);
  const [schedule, setSchedule] = useState({});
  const [deleteModal, setDeleteModal] = useState({
    isOpen: false,
    subject: null,
  });

  // Load schedule from API
  useEffect(() => {
    if (scheduleSlots && config) {
      const transformedSchedule = transformScheduleSlots(scheduleSlots);
      const initialSchedule = {};

      config.weekDays.forEach((day) => {
        initialSchedule[day] = {};
        for (let i = 1; i <= config.periodsPerDay; i++) {
          initialSchedule[day][i] = transformedSchedule[day]?.[i] || null;
        }
      });

      setSchedule(initialSchedule);
    }
  }, [scheduleSlots, config]);

  const breakPositions = useMemo(
    () => config?.breaks?.map((brk) => brk.afterPeriod) || [],
    [config],
  );

  const scheduleStats = useMemo(() => {
    let totalSlots = 0;
    let filledSlots = 0;

    Object.keys(schedule).forEach((day) => {
      Object.keys(schedule[day]).forEach((period) => {
        totalSlots++;
        if (schedule[day][period]) {
          filledSlots++;
        }
      });
    });

    return {
      total: totalSlots,
      filled: filledSlots,
      percentage:
        totalSlots > 0 ? Math.round((filledSlots / totalSlots) * 100) : 0,
    };
  }, [schedule]);

  const handleScheduleChange = (day, period, subjectId) => {
    setSchedule((prev) => ({
      ...prev,
      [day]: { ...prev[day], [period]: subjectId },
    }));
  };

  const handleSaveSubject = async (subjectData) => {
    try {
      const payload = {
        id: editingSubject?.id,
        name: subjectData.name,
        classId: classid,
        teacherId: subjectData.teacherId || null,
      };

      await addSubjectMutation.mutateAsync(payload);
      await refetchSubjects();

      toast.success(
        editingSubject
          ? "Subject updated successfully"
          : "Subject added successfully",
      );

      setEditingSubject(null);
      setShowSubjectModal(false);
    } catch (error) {
      console.error("Error saving subject:", error);
      toast.error(error.response?.data?.message || "Failed to save subject");
    }
  };

  const handleDeleteClick = (subject) => {
    setDeleteModal({ isOpen: true, subject });
  };

  const handleDeleteConfirm = async (subjectId) => {
    try {
      // Remove from local schedule state first
      const newSchedule = { ...schedule };
      Object.keys(newSchedule).forEach((day) => {
        Object.keys(newSchedule[day]).forEach((period) => {
          if (newSchedule[day][period] === subjectId) {
            newSchedule[day][period] = null;
          }
        });
      });
      setSchedule(newSchedule);

      await deleteSubjectMutation.mutateAsync(subjectId);
      await refetchSubjects();

      toast.success("Subject deleted successfully");
      setDeleteModal({ isOpen: false, subject: null });
    } catch (error) {
      console.error("Error deleting subject:", error);
      toast.error(error.response?.data?.message || "Failed to delete subject");
    }
  };

  const handleSaveSchedule = async () => {
    try {
      await updateScheduleMutation.mutateAsync({
        id: classid,
        schedule,
        config,
      });

      await refetchSchedule();
      toast.success("Schedule updated successfully");
      setIsEditMode(false);
    } catch (error) {
      console.error("Error updating schedule:", error);
      toast.error(error.response?.data?.message || "Failed to update schedule");
    }
  };

  const handleCancelEdit = () => {
    setIsEditMode(false);
    // Reset schedule to saved state
    if (scheduleSlots && config) {
      const transformedSchedule = transformScheduleSlots(scheduleSlots);
      const initialSchedule = {};
      config.weekDays.forEach((day) => {
        initialSchedule[day] = {};
        for (let i = 1; i <= config.periodsPerDay; i++) {
          initialSchedule[day][i] = transformedSchedule[day]?.[i] || null;
        }
      });
      setSchedule(initialSchedule);
    }
  };

  const handleRefresh = async () => {
    try {
      await Promise.all([refetchSchedule(), refetchSubjects()]);
      toast.success("Data refreshed");
    } catch (error) {
      toast.error("Failed to refresh data");
    }
  };

  // Loading state
  if (configsLoading || subjectsLoading || scheduleLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="flex flex-col items-center gap-3">
          <Loader2 className="h-8 w-8 animate-spin text-purple-600" />
          <span className="text-gray-600 font-medium">Loading schedule...</span>
        </div>
      </div>
    );
  }

  // Error state
  if (configsError || subjectsError || scheduleError) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center bg-white p-8 rounded-lg shadow-sm border border-red-200">
          <div className="text-red-600 text-xl font-semibold mb-2">
            Error loading data
          </div>
          <p className="text-gray-600 mb-4">
            {configsError && "Failed to load configuration. "}
            {subjectsError && "Failed to load subjects. "}
            {scheduleError && "Failed to load schedule. "}
          </p>
          <button
            onClick={handleRefresh}
            className="px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 inline-flex items-center gap-2"
          >
            <RefreshCw className="h-4 w-4" />
            Retry
          </button>
        </div>
      </div>
    );
  }

  // No config state
  if (!config) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center bg-white p-8 rounded-lg shadow-sm border border-gray-200">
          <Calendar className="h-12 w-12 text-gray-400 mx-auto mb-3" />
          <div className="text-gray-600 text-lg font-semibold mb-2">
            No configuration found
          </div>
          <p className="text-gray-500">
            Please set up your schedule configuration first
          </p>
        </div>
      </div>
    );
  }

  return (
    <div
      className="min-h-screen bg-linear-to-br from-gray-50 to-gray-100 px-1 sm:px-0
     overflow-x-auto w-[94vw]"
    >
      <div className=" mx-auto space-y-4">
        {/* Header */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            {/* LEFT SECTION */}
            <div className="flex-1">
              <p className="text-xl font-bold text-gray-900 flex items-center gap-2">
                <Calendar className="h-6 w-6 text-purple-600" />
                Class Schedule
              </p>

              <div className="flex flex-wrap items-center gap-2 mt-2">
                <p className="text-sm text-gray-600 whitespace-nowrap">
                  {config.periodsPerDay} periods/day • {config.periodDuration}{" "}
                  min each
                </p>

                <div className="flex items-center gap-2 text-sm">
                  <div className="px-2 py-1 bg-purple-50 text-purple-700 rounded-md font-medium">
                    {scheduleStats.filled}/{scheduleStats.total} slots
                  </div>
                  <div className="px-2 py-1 bg-green-50 text-green-700 rounded-md font-medium">
                    {scheduleStats.percentage}% complete
                  </div>
                </div>
              </div>
            </div>

            {/* RIGHT SECTION (ACTIONS) */}
            <div className="flex flex-col sm:flex-row gap-2 w-full sm:w-auto">
              <button
                onClick={handleRefresh}
                disabled={scheduleLoading}
                className="px-3 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 flex items-center justify-center gap-2 text-sm font-medium disabled:opacity-50"
              >
                <RefreshCw
                  className={`h-4 w-4 ${scheduleLoading ? "animate-spin" : ""}`}
                />
                Refresh
              </button>

              {isEditMode ? (
                <>
                  <button
                    onClick={() => {
                      setIsEditMode(false);
                      const transformedSchedule =
                        transformScheduleSlots(scheduleSlots);
                      const initialSchedule = {};
                      config.weekDays.forEach((day) => {
                        initialSchedule[day] = {};
                        for (let i = 1; i <= config.periodsPerDay; i++) {
                          initialSchedule[day][i] =
                            transformedSchedule[day]?.[i] || null;
                        }
                      });
                      setSchedule(initialSchedule);
                    }}
                    className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 flex items-center justify-center gap-2 text-sm font-medium"
                  >
                    <Eye className="h-4 w-4" />
                    Cancel
                  </button>

                  <button
                    onClick={handleSaveSchedule}
                    disabled={updateScheduleMutation.isLoading}
                    className="px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 flex items-center justify-center gap-2 text-sm font-medium disabled:opacity-50 shadow-sm"
                  >
                    {updateScheduleMutation.isPending ? (
                      <Loader2 className="h-4 w-4 animate-spin" />
                    ) : (
                      <Save className="h-4 w-4" />
                    )}
                    Save Schedule
                  </button>
                </>
              ) : (
                <button
                  onClick={() => setIsEditMode(true)}
                  className="px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 flex items-center justify-center gap-2 text-sm font-medium shadow-sm"
                >
                  <Edit className="h-4 w-4" />
                  Edit Schedule
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Subjects Section */}
        {isEditMode && (
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4">
            <div className="flex items-center justify-between mb-3">
              <h2 className="text-base font-bold text-gray-900 flex items-center gap-2">
                <BookOpen className="h-5 w-5 text-purple-600" />
                Available Subjects
                <span className="ml-2 px-2 py-0.5 bg-gray-100 text-gray-700 rounded-full text-xs font-medium">
                  {subjects.length}
                </span>
              </h2>
              <button
                onClick={() => {
                  setEditingSubject(null);
                  setShowSubjectModal(true);
                }}
                className="px-3 py-1.5 bg-purple-600 text-white rounded-lg hover:bg-purple-700 flex items-center gap-1.5 text-sm font-medium shadow-sm"
              >
                <Plus className="h-4 w-4" />
                Add Subject
              </button>
            </div>
            {subjects.length === 0 ? (
              <div className="text-center py-12 bg-gray-50 rounded-lg border-2 border-dashed border-gray-200">
                <BookOpen className="h-12 w-12 text-gray-400 mx-auto mb-3" />
                <p className="text-gray-600 font-medium mb-1">
                  No subjects yet
                </p>
                <p className="text-sm text-gray-500">
                  Add subjects to start building your schedule
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-2">
                {subjects.map((subject) => (
                  <div
                    key={subject.id}
                    className="relative flex flex-col gap-1 px-3 py-2.5 bg-gradient-to-br from-purple-50 to-indigo-50 border border-purple-200 rounded-lg group hover:shadow-md transition-all"
                  >
                    <div className="font-semibold text-sm text-gray-900 truncate">
                      {subject.name}
                    </div>
                    <div className="text-xs text-gray-600 flex items-center gap-1 truncate">
                      <User className="h-3 w-3 flex-shrink-0" />
                      <span className="truncate">{subject.teacherName}</span>
                    </div>
                    <div className="absolute top-1.5 right-1.5 flex gap-0.5 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button
                        onClick={() => {
                          setEditingSubject(subject);
                          setShowSubjectModal(true);
                        }}
                        className="p-1 hover:bg-purple-100 rounded bg-white shadow-sm"
                        title="Edit subject"
                      >
                        <Edit2 className="h-3.5 w-3.5 text-purple-600" />
                      </button>
                      <button
                        onClick={() => handleDeleteClick(subject)}
                        className="p-1 hover:bg-red-100 rounded bg-white shadow-sm"
                        title="Delete subject"
                      >
                        <Trash2 className="h-3.5 w-3.5 text-red-600" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        <div className="md:hidden mb-3 px-3 py-2 bg-amber-50 border border-amber-200 rounded-lg text-amber-800 text-xs flex items-center gap-2">
          <RefreshCw className="h-4 w-4" />
          For best experience, rotate your device to landscape and scroll
          horizontally
        </div>

        {/* Schedule Table */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
          <div className="overflow-x-auto md:overflow-x-visible">
            <table className="w-full min-w-[900px] md:min-w-0">
              <thead>
                <tr className="bg-gradient-to-r from-purple-50 to-indigo-50">
                  <th className="sticky left-0 z-10 bg-gradient-to-r from-purple-50 to-indigo-50 border-r border-b border-gray-200 px-4 py-3 text-left text-sm font-bold text-gray-800 min-w-[120px]">
                    Period
                  </th>
                  {config.weekDays.map((day) => (
                    <th
                      key={day}
                      className="border-r border-b border-gray-200 px-3 py-3 text-center text-sm font-bold text-gray-800 min-w-[140px]"
                    >
                      <div>{day.slice(0, 3)}</div>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {Array.from(
                  { length: config.periodsPerDay },
                  (_, i) => i + 1,
                ).map((period) => {
                  const isBreakAfter = breakPositions.includes(period);
                  const breakInfo = config.breaks.find(
                    (b) => b.afterPeriod === period,
                  );
                  const timeSlot = calculatePeriodTime(
                    config.startTime,
                    period,
                    config.periodDuration,
                    config.breaks,
                  );

                  return (
                    <Fragment key={period}>
                      <tr className="hover:bg-purple-50/50 transition-colors">
                        <td className="sticky left-0 z-10 bg-white hover:bg-purple-50/50 border-r border-b border-gray-200 px-4 py-3">
                          <div className="font-bold text-sm text-gray-900">
                            Period {period}
                          </div>
                          <div className="text-xs text-gray-600 flex items-center gap-1 mt-1">
                            <Clock className="h-3 w-3" />
                            {timeSlot.start} - {timeSlot.end}
                          </div>
                        </td>
                        {config.weekDays.map((day) => {
                          const selectedSubject = subjects.find(
                            (s) => s.id === schedule[day]?.[period],
                          );
                          return (
                            <td
                              key={day}
                              className="border-r border-b border-gray-200 px-2 py-2"
                            >
                              {isEditMode ? (
                                <div>
                                  <select
                                    value={schedule[day]?.[period] || ""}
                                    onChange={(e) =>
                                      handleScheduleChange(
                                        day,
                                        period,
                                        e.target.value || null,
                                      )
                                    }
                                    className="w-full px-2 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-purple-500 focus:outline-none bg-white hover:border-purple-400 transition-colors"
                                  >
                                    <option value="">
                                      -- Select Subject --
                                    </option>
                                    {subjects.map((subject) => (
                                      <option
                                        key={subject.id}
                                        value={subject.id}
                                      >
                                        {subject.name}
                                      </option>
                                    ))}
                                  </select>
                                  {selectedSubject && (
                                    <div className="text-xs text-gray-500 mt-1 truncate flex items-center gap-1">
                                      <User className="h-3 w-3" />
                                      {selectedSubject.teacherName}
                                    </div>
                                  )}
                                </div>
                              ) : selectedSubject ? (
                                <div className="px-3 py-2 bg-gradient-to-br from-purple-50 to-indigo-50 border border-purple-200 rounded-lg hover:shadow-md transition-shadow">
                                  <div className="font-semibold text-sm text-gray-900 truncate">
                                    {selectedSubject.name}
                                  </div>
                                  <div className="text-xs text-gray-600 truncate flex items-center gap-1 mt-1">
                                    <User className="h-3 w-3" />
                                    {selectedSubject.teacherName}
                                  </div>
                                </div>
                              ) : (
                                <div className="text-center py-4 text-gray-400 text-sm">
                                  Free
                                </div>
                              )}
                            </td>
                          );
                        })}
                      </tr>
                      {isBreakAfter && (
                        <tr className="bg-gradient-to-r from-amber-50 via-orange-50 to-amber-50">
                          <td className="sticky left-0 z-10 bg-gradient-to-r from-amber-100 to-orange-100 border-r border-b border-gray-200 px-4 py-2.5">
                            <div className="flex items-center gap-2 font-bold text-sm text-gray-800">
                              {breakInfo.type === "LUNCH_BREAK" ? (
                                <Utensils className="h-4 w-4 text-orange-600" />
                              ) : (
                                <Coffee className="h-4 w-4 text-orange-600" />
                              )}
                              {breakInfo.label}
                            </div>
                            <div className="text-xs text-gray-700 mt-0.5">
                              {breakInfo.duration} minutes
                            </div>
                          </td>
                          <td
                            colSpan={config.weekDays.length}
                            className="border-b border-gray-200 px-4 py-2.5 text-center text-sm text-gray-600 font-medium"
                          >
                            Break Time - All Classes
                          </td>
                        </tr>
                      )}
                    </Fragment>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Modals */}
      <SubjectModal
        isOpen={showSubjectModal}
        onClose={() => {
          setShowSubjectModal(false);
          setEditingSubject(null);
        }}
        onSave={handleSaveSubject}
        subject={editingSubject}
        teachers={teachers?.data || []}
        isLoading={addSubjectMutation.isPending}
      />

      <DeleteModal
        isOpen={deleteModal.isOpen}
        onClose={() => setDeleteModal({ isOpen: false, subject: null })}
        onConfirm={handleDeleteConfirm}
        subject={deleteModal.subject}
        isDeleting={deleteSubjectMutation.isPending}
      />
    </div>
  );
}
