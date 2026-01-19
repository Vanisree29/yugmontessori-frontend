import React, { useState, useMemo, useEffect } from "react";
import { Clock, Check, X } from "lucide-react";
import { useFirstPeriod, useSubmitAttendance } from "../../hooks/use.teacher";
import { getUser } from "../../services/auth.service";
import toast from "react-hot-toast";

export default function MarkAttendance() {
  const [attendance, setAttendance] = useState({});
  const { data, isLoading, isError } = useFirstPeriod();
  const { mutateAsync: submitAttendance, isPending } = useSubmitAttendance();
  const user = getUser();

  const isSubmitted = data?.isSubmitted || false;

  // Populate attendance from API when data loads
  useEffect(() => {
    if (data?.attendance) {
      // Convert backend attendance format to frontend format
      // Backend: { studentId: "PRESENT" | "ABSENT" }
      // Frontend: { studentId: true | false }
      const populatedAttendance = Object.entries(data.attendance).reduce(
        (acc, [studentId, status]) => {
          acc[studentId] = status === "PRESENT";
          return acc;
        },
        {}
      );
      setAttendance(populatedAttendance);
    }
  }, [data?.attendance]);

  // Calculate attendance stats
  const stats = useMemo(() => {
    const total = data?.data?.students?.length || 0;
    const present = Object.values(attendance).filter((v) => v === true).length;
    const absent = Object.values(attendance).filter((v) => v === false).length;
    const unmarked = total - present - absent;

    return { total, present, absent, unmarked };
  }, [attendance, data?.data?.students]);

  const formatDate = () => {
    return new Date().toLocaleDateString("en-US", {
      weekday: "short",
      month: "short",
      day: "numeric",
    });
  };

  const toggleAttendance = (studentId, status) => {
    if (isSubmitted) return;
    setAttendance((prev) => ({
      ...prev,
      [studentId]: status,
    }));
  };

  const handleSubmitAttendance = async () => {
    if (stats.unmarked > 0) {
      toast.error("Please mark attendance for all students");
      return;
    }

    const students = data?.data?.students || [];
    const attendancePayload = students.map((student) => ({
      studentId: student.id,
      classId: data?.data?.classId,
      teacherId: user.userId,
      date: new Date().toISOString(),
      status: attendance[student.id] ? "PRESENT" : "ABSENT",
    }));

    try {
      await submitAttendance(attendancePayload);
      toast.success("Attendance submitted successfully!");
    } catch (err) {
      toast.error("Failed to submit attendance");
    }
  };

  if (isLoading) {
    return (
      <div className="bg-gray-50 p-3 min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-purple-600 mx-auto"></div>
          <p className="mt-3 text-gray-600 text-sm">Loading Class...</p>
        </div>
      </div>
    );
  }

  if (isError || !data?.hasClass) {
    return (
      <div className="bg-gray-50 rounded-lg p-8 text-center mt-4">
        <Clock className="w-12 h-12 text-gray-400 mx-auto mb-3" />
        <p className="text-gray-600">
          {isError
            ? "Error loading class data"
            : "No Class Scheduled for attendance"}
        </p>
      </div>
    );
  }

  if (data?.data?.students?.length < 1) {
    return (
      <div className="bg-gray-50 rounded-lg p-8 text-center mt-4">
        <Clock className="w-12 h-12 text-gray-400 mx-auto mb-3" />
        <p className="text-gray-600">No students in your class yet.</p>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {/* Header Card */}
      <div className="bg-white rounded-lg border-2 border-purple-300 p-3 shadow-sm">
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 flex-wrap">
            <div className="flex items-center gap-1.5 text-gray-600 text-xs">
              <Clock className="w-3.5 h-3.5" />
              <span>{formatDate()}</span>
            </div>
            <h2 className="text-lg font-bold text-gray-900">
              {data?.data?.subject}
            </h2>
            <span className="text-sm text-gray-600">
              {data?.data?.className} | P{data?.data?.period} |{" "}
              {data?.data?.startTime}-{data?.data?.endTime}
            </span>
          </div>

          <div className="flex items-center gap-3">
            <div className="flex items-center gap-3 text-xs">
              <span className="font-semibold text-gray-700">
                {stats.total} TOTAL
              </span>
              <span className="font-semibold text-green-600">
                {stats.present} PRESENT
              </span>
              <span className="font-semibold text-red-600">
                {stats.absent} ABSENT
              </span>
              <span className="font-semibold text-gray-500">
                {stats.unmarked} UNMARKED
              </span>
            </div>

            {isSubmitted && (
              <div className="flex items-center gap-1 bg-green-500 px-2 py-1 rounded text-white text-xs">
                <Check className="w-3.5 h-3.5" />
                <span className="font-semibold">Submitted</span>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Submitted Notice */}
      {isSubmitted && (
        <div className="bg-green-50 border-2 border-green-200 rounded-lg p-3 flex items-center gap-2">
          <Check className="w-5 h-5 text-green-600" />
          <p className="text-sm font-medium text-green-800">
            Attendance has already been submitted for this class today.
          </p>
        </div>
      )}

      {/* Students Table */}
      <div className="bg-white rounded-lg border-2 border-gray-300 overflow-hidden shadow-sm">
        <table className="w-full">
          <thead className="bg-gray-200">
            <tr>
              <th className="px-3 py-2 text-left text-xs font-bold text-gray-700 border-b-2 border-gray-300">
                Roll No
              </th>
              <th className="px-3 py-2 text-left text-xs font-bold text-gray-700 border-b-2 border-gray-300">
                Student Name
              </th>
              <th className="px-3 py-2 text-center text-xs font-bold text-gray-700 border-b-2 border-gray-300">
                Present
              </th>
              <th className="px-3 py-2 text-center text-xs font-bold text-gray-700 border-b-2 border-gray-300">
                Absent
              </th>
            </tr>
          </thead>
          <tbody>
            {data?.data?.students.map((student) => {
              const status = attendance[student.id];

              return (
                <tr
                  key={student.id}
                  className={`
                    border-b border-gray-300 hover:bg-gray-50 transition-colors
                    ${
                      status === true
                        ? "bg-green-50 border-green-300"
                        : status === false
                        ? "bg-red-50 border-red-300"
                        : ""
                    }
                  `}
                >
                  <td className="px-3 py-2 border-r border-gray-200">
                    <div className="flex items-center gap-2">
                      <div
                        className={`
                        w-8 h-8 rounded-full flex items-center justify-center overflow-hidden
                        ${
                          status === true
                            ? "ring-2 ring-green-500"
                            : status === false
                            ? "ring-2 ring-red-500"
                            : "ring-2 ring-gray-300"
                        }
                      `}
                      >
                        <img
                          src={student.image}
                          className="w-full h-full object-cover"
                          alt={student.name}
                        />
                      </div>
                      <span className="font-mono text-xs font-bold text-gray-700">
                        {student.rollNumber}
                      </span>
                    </div>
                  </td>
                  <td className="px-3 py-2 border-r border-gray-200">
                    <span className="font-semibold text-sm text-gray-900">
                      {student.name}
                    </span>
                  </td>
                  <td className="px-3 py-2 text-center border-r border-gray-200">
                    <button
                      onClick={() => toggleAttendance(student.id, true)}
                      disabled={isSubmitted}
                      className={`
                        p-1.5 rounded-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed
                        ${
                          status === true
                            ? "bg-green-500 text-white shadow-md"
                            : "bg-gray-200 text-gray-500 hover:bg-green-100 hover:text-green-600"
                        }
                      `}
                    >
                      <Check className="w-4 h-4" />
                    </button>
                  </td>
                  <td className="px-3 py-2 text-center">
                    <button
                      onClick={() => toggleAttendance(student.id, false)}
                      disabled={isSubmitted}
                      className={`
                        p-1.5 rounded-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed
                        ${
                          status === false
                            ? "bg-red-500 text-white shadow-md"
                            : "bg-gray-200 text-gray-500 hover:bg-red-100 hover:text-red-600"
                        }
                      `}
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Submit Button */}
      {!isSubmitted && (
        <div className="flex justify-end">
          <button
            onClick={handleSubmitAttendance}
            disabled={isPending || stats.unmarked > 0}
            className="px-5 py-2.5 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors font-bold disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2 text-sm shadow-lg"
          >
            {isPending ? (
              <>
                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                Submitting...
              </>
            ) : (
              <>
                <Check className="w-4 h-4" />
                Submit Attendance
              </>
            )}
          </button>
        </div>
      )}
    </div>
  );
}
