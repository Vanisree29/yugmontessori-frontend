import React, { useState, useEffect } from "react";
import { useTeacherClasses } from "../../hooks/use.teacher";
import { Clock, Edit2, Save, XCircle, Plus, X } from "lucide-react";
import toast from "react-hot-toast";

export default function TeacherClasses() {
  const { data: classes, isLoading, error } = useTeacherClasses();

  const [schedule, setSchedule] = useState([]);
  const [originalSchedule, setOriginalSchedule] = useState([]);
  const [isEditing, setIsEditing] = useState(false);

  const daysOrder = [
    "MONDAY",
    "TUESDAY",
    "WEDNESDAY",
    "THURSDAY",
    "FRIDAY",
    "SATURDAY",
  ];
  const periods = Array.from({ length: 8 }, (_, i) => i + 1);

  useEffect(() => {
    if (classes) {
      setSchedule(classes);
      setOriginalSchedule(JSON.parse(JSON.stringify(classes)));
    }
  }, [classes]);

  const hasChanges = () => {
    return JSON.stringify(schedule) !== JSON.stringify(originalSchedule);
  };

  const handleEdit = () => {
    setIsEditing(true);
    toast.success("Edit mode enabled");
  };

  const handleCancel = () => {
    setSchedule(JSON.parse(JSON.stringify(originalSchedule)));
    setIsEditing(false);
    toast("Changes discarded", { icon: "↩️" });
  };

  const handleSave = () => {
    if (!hasChanges()) {
      toast.error("No changes to save");
      return;
    }
    // TODO: Add save mutation here
    setOriginalSchedule(JSON.parse(JSON.stringify(schedule)));
    setIsEditing(false);
    toast.success("Schedule saved successfully!");
  };

  const getClassForSlot = (day, period) => {
    return schedule.find((cls) => cls.day === day && cls.period === period);
  };

  const handleRemoveClass = (classId) => {
    setSchedule(schedule.filter((c) => c.id !== classId));
    toast.success("Class removed from schedule");
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-purple-600"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-red-50 border border-red-200 rounded-lg p-4">
        <p className="text-red-800 text-sm">
          Failed to load schedule. Please try again.
        </p>
      </div>
    );
  }

  return (
    <div className="w-full overflow-x-hidden">
      {/* Header Actions */}
      {/* <div className="mb-3 flex items-center  justify-end">
        <div className="flex gap-2">
          {!isEditing ? (
            <button
              onClick={handleEdit}
              className="px-4 py-2 bg-purple-600 text-white rounded hover:bg-purple-700 transition-colors flex items-center gap-1.5 font-medium text-sm"
            >
              <Edit2 className="w-4 h-4" />
              Edit
            </button>
          ) : (
            <>
              <button
                onClick={handleCancel}
                className="px-4 py-2 bg-gray-500 text-white rounded hover:bg-gray-600 transition-colors flex items-center gap-1.5 font-medium text-sm"
              >
                <XCircle className="w-4 h-4" />
                Cancel
              </button>

              <button
                onClick={handleSave}
                disabled={!hasChanges()}
                className={`px-4 py-2 rounded transition-colors flex items-center gap-1.5 font-medium text-sm disabled:opacity-50 disabled:cursor-not-allowed ${
                  hasChanges()
                    ? "bg-green-600 text-white hover:bg-green-700"
                    : "bg-gray-300 text-gray-600"
                }`}
              >
                <Save className="w-4 h-4" />
                Save
              </button>
            </>
          )}
        </div>
      </div> */}

      {/* Timetable */}
      <div className="bg-white rounded-lg border border-gray-200">
        <div className="overflow-x-auto overscroll-x-contain touch-pan-x w-[98vw]">
          <table className="min-w-max w-full border-collapse">
            <thead>
              <tr className="bg-gradient-to-r from-purple-600 to-purple-700">
                {daysOrder.map((day) => (
                  <th
                    key={day}
                    className="px-3 py-2 text-center text-white font-semibold text-sm border-r border-purple-500 last:border-r-0"
                  >
                    {day}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {periods.map((period) => (
                <tr
                  key={period}
                  className="border-b border-gray-200 hover:bg-gray-50"
                >
                  {daysOrder.map((day) => {
                    const classData = getClassForSlot(day, period);
                    return (
                      <td
                        key={`${day}-${period}`}
                        className="px-2 py-2 border-r border-gray-200 last:border-r-0 align-top"
                      >
                        {classData ? (
                          <div className="relative group">
                            <div className="bg-gradient-to-br from-purple-50 to-indigo-50 border border-purple-200 rounded p-2 min-h-[70px]">
                              <div className="flex items-start justify-between gap-1 mb-1">
                                <h4 className="font-semibold text-gray-900 text-xs leading-tight">
                                  {classData.subject?.name}
                                </h4>
                                {isEditing && (
                                  <button
                                    onClick={() =>
                                      handleRemoveClass(classData.id)
                                    }
                                    className="text-red-500 hover:text-red-700 transition-colors opacity-0 group-hover:opacity-100"
                                  >
                                    <X className="w-3.5 h-3.5" />
                                  </button>
                                )}
                              </div>

                              <div className="space-y-1">
                                <p className="text-xs text-gray-700 font-medium">
                                  {classData.class?.grade} -{" "}
                                  {classData.class?.section}
                                </p>

                                <div className="flex items-center gap-1 text-xs text-gray-600">
                                  <Clock className="w-3 h-3" />
                                  <span>
                                    {classData.startTime} - {classData.endTime}
                                  </span>
                                </div>
                              </div>
                            </div>
                          </div>
                        ) : (
                          <div className="min-h-[70px] flex items-center justify-center">
                            {isEditing ? (
                              <button className="w-full h-full border-2 border-dashed border-gray-300 rounded hover:border-purple-400 hover:bg-purple-50 transition-colors flex items-center justify-center text-gray-400 hover:text-purple-600">
                                <Plus className="w-4 h-4" />
                              </button>
                            ) : (
                              <span className="text-gray-400 text-xs">—</span>
                            )}
                          </div>
                        )}
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {(!schedule || schedule.length === 0) && (
        <div className="bg-gray-50 rounded-lg p-8 text-center mt-4">
          <Clock className="w-12 h-12 text-gray-400 mx-auto mb-3" />
          <p className="text-gray-600">No classes scheduled yet</p>
          <p className="text-sm text-gray-500 mt-1">
            Your timetable will appear here once classes are assigned
          </p>
        </div>
      )}
    </div>
  );
}
