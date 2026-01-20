// import React, { useState, useEffect } from "react";
// import { ChevronLeft, ChevronRight } from "lucide-react";
// import { useMonthlyAttendance } from "../../hooks/use.teacher";
// import { getUser } from "../../services/auth.service";
// import { useClasses } from "../../hooks/use.admin";
// import SearchableDropdown from "../../components/common/SearchableDropDown";

// export default function Attendance() {
//   const [month, setMonth] = useState(new Date().getMonth() + 1);
//   const [year, setYear] = useState(new Date().getFullYear());
//   // const [attendanceData, setAttendanceData] = useState(null);
//   const [selectedClass, setSelectedClass] = useState(null);
//   const [error, setError] = useState(null);
//   const user = getUser();
//   const {
//     data: classes,
//     isLoading: classLoading,
//     isError: classError,
//   } = useClasses();

//   const {
//     data: attendanceData,
//     isLoading,
//     isError,
//   } = useMonthlyAttendance({
//     month,
//     year,
//     teacherId: user.id,
//     classId: selectedClass,
//   });

//   const classOptions =
//     classes?.map((c) => ({
//       value: c.id,
//       label: `${c.grade} - ${c.section}`,
//       secondaryLabel: c.year,
//     })) || [];

//   const getDaysInMonth = (month, year) => {
//     return new Date(year, month, 0).getDate();
//   };

//   const processAttendanceData = () => {
//     if (!attendanceData) return { students: [], attendanceMap: {} };

//     const studentsMap = new Map();
//     const attendanceMap = {};

//     attendanceData.records.forEach((record) => {
//       const studentId = record.student.id;
//       const date = new Date(record.date).getDate();

//       if (!studentsMap.has(studentId)) {
//         studentsMap.set(studentId, {
//           id: studentId,
//           name: record.student.name,
//           rollNumber: record.student.rollNumber,
//         });
//       }

//       if (!attendanceMap[studentId]) {
//         attendanceMap[studentId] = {};
//       }
//       attendanceMap[studentId][date] = record.status;
//     });

//     const students = Array.from(studentsMap.values()).sort((a, b) =>
//       a.rollNumber.localeCompare(b.rollNumber)
//     );

//     return { students, attendanceMap };
//   };

//   const handlePrevMonth = () => {
//     if (month === 1) {
//       setMonth(12);
//       setYear(year - 1);
//     } else {
//       setMonth(month - 1);
//     }
//   };

//   const handleNextMonth = () => {
//     if (month === 12) {
//       setMonth(1);
//       setYear(year + 1);
//     } else {
//       setMonth(month + 1);
//     }
//   };

//   const monthNames = [
//     "January",
//     "February",
//     "March",
//     "April",
//     "May",
//     "June",
//     "July",
//     "August",
//     "September",
//     "October",
//     "November",
//     "December",
//   ];

//   if (isLoading) {
//     return (
//       <div className="flex items-center justify-center min-h-screen bg-gray-50">
//         <div className="text-center">
//           <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
//           <p className="mt-4 text-gray-600">Loading attendance...</p>
//         </div>
//       </div>
//     );
//   }

//   if (error) {
//     return (
//       <div className="flex items-center justify-center min-h-screen bg-gray-50">
//         <div className="text-center text-red-600">
//           <p className="text-xl font-semibold">{error}</p>
//           <button className="mt-4 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
//             Retry
//           </button>
//         </div>
//       </div>
//     );
//   }

//   const daysInMonth = getDaysInMonth(month, year);
//   const { students, attendanceMap } = processAttendanceData();

//   return (
//     <div className="">
//       <div className="">
//         {/* Header */}
//         <div className="bg-white rounded-lg shadow-sm p-3 px-4 mb-2">
//           <div className="flex items-center justify-between">
//             <div>
//               <h1 className="text-xl font-bold text-gray-900">
//                 Monthly Attendance
//               </h1>
//               <p className="text-gray-600 text-sm mt-1">
//                 Class: {attendanceData?.className}
//               </p>
//             </div>
//             <div>
//               <SearchableDropdown
//                 label="Class"
//                 name="classId"
//                 value={selectedClass}
//                 onChange={(e) => setSelectedClass(e.target.value)}
//                 options={classOptions}
//                 valueKey="value"
//                 labelKey="label"
//                 secondaryLabelKey="secondaryLabel"
//                 placeholder="Select class"
//                 className="w-56"
//                 required
//               />
//             </div>
//             <div className="flex items-center gap-4">
//               <button
//                 onClick={handlePrevMonth}
//                 className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
//               >
//                 <ChevronLeft className="w-5 h-5" />
//               </button>
//               <div className="text-center">
//                 <p className="text-lg font-semibold text-gray-900">
//                   {monthNames[month - 1]} {year}
//                 </p>
//               </div>
//               <button
//                 onClick={handleNextMonth}
//                 className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
//               >
//                 <ChevronRight className="w-5 h-5" />
//               </button>
//             </div>
//           </div>
//         </div>

//         {user.role === "ADMIN" && !selectedClass ? (
//           <div className="flex justify-center w-full bg-white rounded-xl shadow-sm h-64 items-center">
//             <p>Please select a class to view their attendance records</p>
//           </div>
//         ) : (
//           <div className="bg-white rounded-lg shadow-sm overflow-hidden">
//             <div className="overflow-x-auto">
//               {students.length < 1 ? (
//                 <div className="text-center p-8 h-64 items-center flex justify-center text-gray-500">
//                   No Students in this class
//                 </div>
//               ) : (
//                 <table className="w-full border-collapse">
//                   <thead>
//                     <tr className="bg-gray-50 border-b-2 border-gray-200">
//                       <th className="sticky left-0 z-20 bg-gray-50 px-2 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider border-r border-gray-300">
//                         R.No
//                       </th>
//                       <th className="sticky z-20 bg-gray-50 px-4 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider border-r-2 border-gray-300 min-w-[100px]">
//                         Name
//                       </th>
//                       {[...Array(daysInMonth)].map((_, i) => (
//                         <th
//                           key={i}
//                           className="px-1 py-2 text-center text-xs font-medium text-gray-600 border-l border-gray-200"
//                           style={{ minWidth: "32px", maxWidth: "32px" }}
//                         >
//                           {i + 1}
//                         </th>
//                       ))}
//                     </tr>
//                   </thead>
//                   <tbody className="bg-white">
//                     {students.map((student, idx) => (
//                       <tr
//                         key={student.id}
//                         className={`border-b border-gray-200 hover:bg-gray-50 ${
//                           idx % 2 === 0 ? "bg-white" : "bg-gray-50"
//                         }`}
//                       >
//                         <td className="sticky left-0 z-10 bg-inherit px-4 py-2 text-sm font-medium text-gray-900 border-r border-gray-300">
//                           {student.rollNumber}
//                         </td>
//                         <td className="sticky z-10 bg-inherit px-4 py-2 text-sm text-gray-800 border-r-2 border-gray-300">
//                           {student.name}
//                         </td>
//                         {[...Array(daysInMonth)].map((_, i) => {
//                           const day = i + 1;
//                           const status = attendanceMap[student.id]?.[day];
//                           return (
//                             <td
//                               key={day}
//                               className="px-1 py-2 text-center border-l border-gray-200"
//                               style={{ minWidth: "32px", maxWidth: "32px" }}
//                             >
//                               {status === "PRESENT" && (
//                                 <div className="w-5 h-5 mx-auto rounded-full bg-green-500 flex items-center justify-center">
//                                   <span className="text-white text-[10px] font-bold">
//                                     P
//                                   </span>
//                                 </div>
//                               )}
//                               {status === "ABSENT" && (
//                                 <div className="w-5 h-5 mx-auto rounded-full bg-red-500 flex items-center justify-center">
//                                   <span className="text-white text-[10px] font-bold">
//                                     A
//                                   </span>
//                                 </div>
//                               )}
//                               {!status && (
//                                 <div className="w-5 h-5 mx-auto rounded-full bg-gray-200"></div>
//                               )}
//                             </td>
//                           );
//                         })}
//                       </tr>
//                     ))}
//                   </tbody>
//                 </table>
//               )}
//             </div>
//           </div>
//         )}

//         {/* Legend */}
//         <div className="mt-6 bg-white rounded-lg shadow-sm p-4">
//           <div className="flex items-center gap-6">
//             <div className="flex items-center gap-2">
//               <div className="w-5 h-5 rounded-full bg-green-500 flex items-center justify-center">
//                 <span className="text-white text-[10px] font-bold">P</span>
//               </div>
//               <span className="text-sm text-gray-700">Present</span>
//             </div>
//             <div className="flex items-center gap-2">
//               <div className="w-5 h-5 rounded-full bg-red-500 flex items-center justify-center">
//                 <span className="text-white text-[10px] font-bold">A</span>
//               </div>
//               <span className="text-sm text-gray-700">Absent</span>
//             </div>
//             <div className="flex items-center gap-2">
//               <div className="w-5 h-5 rounded-full bg-gray-200"></div>
//               <span className="text-sm text-gray-700">No record</span>
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }

import React, { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useMonthlyAttendance } from "../../hooks/use.teacher";
import { getUser } from "../../services/auth.service";
import { useClasses } from "../../hooks/use.admin";
import SearchableDropdown from "../../components/common/SearchableDropDown";

export default function Attendance() {
  const [month, setMonth] = useState(new Date().getMonth() + 1);
  const [year, setYear] = useState(new Date().getFullYear());
  // const [attendanceData, setAttendanceData] = useState(null);
  const [selectedClass, setSelectedClass] = useState(null);
  const [error, setError] = useState(null);
  const user = getUser();
  const {
    data: classes,
    isLoading: classLoading,
    isError: classError,
  } = useClasses();

  const {
    data: attendanceData,
    isLoading,
    isError,
  } = useMonthlyAttendance({
    month,
    year,
    teacherId: user.id,
    classId: selectedClass,
  });

  const classOptions =
    classes?.map((c) => ({
      value: c.id,
      label: `${c.grade} - ${c.section}`,
      secondaryLabel: c.year,
    })) || [];

  const getDaysInMonth = (month, year) => {
    return new Date(year, month, 0).getDate();
  };

  const processAttendanceData = () => {
    if (!attendanceData) return { students: [], attendanceMap: {} };

    const studentsMap = new Map();
    const attendanceMap = {};

    attendanceData.records.forEach((record) => {
      const studentId = record.student.id;
      const date = new Date(record.date).getDate();

      if (!studentsMap.has(studentId)) {
        studentsMap.set(studentId, {
          id: studentId,
          name: record.student.name,
          rollNumber: record.student.rollNumber,
        });
      }

      if (!attendanceMap[studentId]) {
        attendanceMap[studentId] = {};
      }
      attendanceMap[studentId][date] = record.status;
    });

    const students = Array.from(studentsMap.values()).sort((a, b) =>
      a.rollNumber.localeCompare(b.rollNumber)
    );

    return { students, attendanceMap };
  };

  const handlePrevMonth = () => {
    if (month === 1) {
      setMonth(12);
      setYear(year - 1);
    } else {
      setMonth(month - 1);
    }
  };

  const handleNextMonth = () => {
    if (month === 12) {
      setMonth(1);
      setYear(year + 1);
    } else {
      setMonth(month + 1);
    }
  };

  const monthNames = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
  ];

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gray-50">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading attendance...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gray-50">
        <div className="text-center text-red-600">
          <p className="text-xl font-semibold">{error}</p>
          <button className="mt-4 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
            Retry
          </button>
        </div>
      </div>
    );
  }

  const daysInMonth = getDaysInMonth(month, year);
  const { students, attendanceMap } = processAttendanceData();

  return (
    <div className="">
      <div className="overflow-x-auto w-[94vw]">
        {/* Header */}
        <div className="bg-white rounded-lg shadow-sm p-3 px-4 mb-2">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            {/* LEFT: TITLE */}
            <div>
              <h1 className="text-xl font-bold text-gray-900">
                Monthly Attendance
              </h1>
              <p className="text-gray-600 text-sm mt-1">
                Class: {attendanceData?.className}
              </p>
            </div>

            {/* MIDDLE: CLASS DROPDOWN */}
            <div className="w-full sm:w-auto z-20">
              <SearchableDropdown
                label="Class"
                name="classId"
                value={selectedClass}
                onChange={(e) => setSelectedClass(e.target.value)}
                options={classOptions}
                valueKey="value"
                labelKey="label"
                secondaryLabelKey="secondaryLabel"
                placeholder="Select class"
                className="w-full sm:w-56"
                required
              />
            </div>

            {/* RIGHT: MONTH NAVIGATION */}
            <div className="flex items-center justify-between sm:justify-end gap-4 w-full sm:w-auto">
              <button
                onClick={handlePrevMonth}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>

              <div className="text-center min-w-[120px]">
                <p className="text-lg font-semibold text-gray-900">
                  {monthNames[month - 1]} {year}
                </p>
              </div>

              <button
                onClick={handleNextMonth}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>

        {user.role === "ADMIN" && !selectedClass ? (
          <div className="flex justify-center w-full bg-white rounded-xl shadow-sm h-64 items-center">
            <p>Please select a class to view their attendance records</p>
          </div>
        ) : (
          <div className="bg-white rounded-lg shadow-sm overflow-hidden">
            <div className="overflow-x-auto">
              {students.length < 1 ? (
                <div className="text-center p-8 h-64 items-center flex justify-center text-gray-500">
                  No Students in this class
                </div>
              ) : (
                <table className="w-full border-collapse">
                  <thead>
                    <tr className="bg-gray-50 border-b-2 border-gray-200">
                      <th className="sticky left-0 z-10 bg-gray-50 px-2 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider border-r border-gray-300">
                        R.No
                      </th>
                      <th className="sticky z-10 bg-gray-50 px-4 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider border-r-2 border-gray-300 min-w-[100px]">
                        Name
                      </th>
                      {[...Array(daysInMonth)].map((_, i) => (
                        <th
                          key={i}
                          className="px-1 py-2 text-center text-xs font-medium text-gray-600 border-l border-gray-200"
                          style={{ minWidth: "32px", maxWidth: "32px" }}
                        >
                          {i + 1}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="bg-white">
                    {students.map((student, idx) => (
                      <tr
                        key={student.id}
                        className={`border-b border-gray-200 hover:bg-gray-50 ${
                          idx % 2 === 0 ? "bg-white" : "bg-gray-50"
                        }`}
                      >
                        <td className="sticky left-0 z-10 bg-inherit px-4 py-2 text-sm font-medium text-gray-900 border-r border-gray-300">
                          {student.rollNumber}
                        </td>
                        <td className="sticky z-10 bg-inherit px-4 py-2 text-sm text-gray-800 border-r-2 border-gray-300">
                          {student.name}
                        </td>
                        {[...Array(daysInMonth)].map((_, i) => {
                          const day = i + 1;
                          const status = attendanceMap[student.id]?.[day];
                          return (
                            <td
                              key={day}
                              className="px-1 py-2 text-center border-l border-gray-200"
                              style={{ minWidth: "32px", maxWidth: "32px" }}
                            >
                              {status === "PRESENT" && (
                                <div className="w-5 h-5 mx-auto rounded-full bg-green-500 flex items-center justify-center">
                                  <span className="text-white text-[10px] font-bold">
                                    P
                                  </span>
                                </div>
                              )}
                              {status === "ABSENT" && (
                                <div className="w-5 h-5 mx-auto rounded-full bg-red-500 flex items-center justify-center">
                                  <span className="text-white text-[10px] font-bold">
                                    A
                                  </span>
                                </div>
                              )}
                              {!status && (
                                <div className="w-5 h-5 mx-auto rounded-full bg-gray-200"></div>
                              )}
                            </td>
                          );
                        })}
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
            </div>
          </div>
        )}

        {/* Legend */}
        <div className="mt-6 bg-white rounded-lg shadow-sm p-4">
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2">
              <div className="w-5 h-5 rounded-full bg-green-500 flex items-center justify-center">
                <span className="text-white text-[10px] font-bold">P</span>
              </div>
              <span className="text-sm text-gray-700">Present</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-5 h-5 rounded-full bg-red-500 flex items-center justify-center">
                <span className="text-white text-[10px] font-bold">A</span>
              </div>
              <span className="text-sm text-gray-700">Absent</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-5 h-5 rounded-full bg-gray-200"></div>
              <span className="text-sm text-gray-700">No record</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
