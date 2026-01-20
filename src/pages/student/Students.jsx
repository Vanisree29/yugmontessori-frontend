// import React, { useState, useEffect } from "react";
// import {
//   X,
//   ChevronLeft,
//   ChevronRight,
//   Eye,
//   Trash2,
//   Edit,
//   AlertTriangle,
// } from "lucide-react";
// import {
//   useClasses,
//   useDeleteStudent,
//   useStudents,
// } from "../../hooks/use.admin";
// import ViewStudent from "./ViewStudent";
// import { useNavigate } from "react-router-dom";
// import Input from "../../components/common/CustomInput";
// import toast from "react-hot-toast";
// import SearchableDropdown from "../../components/common/SearchableDropDown";

// export default function Students() {
//   const [page, setPage] = useState(1);
//   const navigate = useNavigate();
//   const [confirmInput, setConfirmInput] = useState("");

//   // Filter states
//   const [filters, setFilters] = useState({
//     name: "",
//     admissionNumber: "",
//     rollNumber: "",
//     classId: "",
//     gender: "",
//   });

//   // Debounced filters - only update after user stops typing
//   const [debouncedFilters, setDebouncedFilters] = useState(filters);

//   // Debounce effect - waits 300ms after user stops typing
//   useEffect(() => {
//     const timer = setTimeout(() => {
//       setDebouncedFilters(filters);
//     }, 300);

//     return () => clearTimeout(timer);
//   }, [filters]);

//   const { mutate: deleteStudent, isPending } = useDeleteStudent();

//   const limit = 10;

//   const [showDeleteModal, setShowDeleteModal] = useState(false);
//   const [studentToDelete, setStudentToDelete] = useState(null);

//   // Use debounced filters for API call
//   // IMPORTANT: Check for isLoading AND if data exists to distinguish initial load from refetch
//   const { data, isLoading, isFetching, isError } = useStudents(
//     page,
//     limit,
//     debouncedFilters
//   );
//   const {
//     data: classes,
//     isLoading: isClassesLoading,
//     isError: IsClassError,
//   } = useClasses();

//   const students = data?.data || [];
//   console.log(students);
//   const pagination = data?.pagination || { page: 1, totalPages: 1, total: 0 };

//   const handleFilterChange = (key, value) => {
//     setFilters((prev) => ({ ...prev, [key]: value }));
//     setPage(1);
//   };

//   const clearFilters = () => {
//     setFilters({
//       name: "",
//       admissionNumber: "",
//       rollNumber: "",
//       classId: "",
//       gender: "",
//     });
//     setPage(1);
//   };

//   const handleDeleteClick = (e, student) => {
//     e.stopPropagation();
//     setStudentToDelete(student);
//     setShowDeleteModal(true);
//   };

//   const handleConfirmDelete = () => {
//     deleteStudent(studentToDelete.id, {
//       onSuccess: () => {
//         toast.success("Student Deleted Successfully");
//         navigate("/students");
//       },
//       onError: (error) => {
//         console.error("Registration error:", error);
//         toast.error("Failed to delete");
//       },
//     });

//     setShowDeleteModal(false);
//     setStudentToDelete(null);
//     setConfirmInput("");
//   };

//   const handleCancelDelete = () => {
//     setShowDeleteModal(false);
//     setStudentToDelete(null);
//     setConfirmInput("");
//   };

//   const handleViewClick = (e, studentId) => {
//     e.stopPropagation();
//     navigate("/students/details/" + studentId);
//   };

//   if (isError || IsClassError) {
//     return (
//       <div className="flex flex-col items-center justify-center min-h-screen bg-linear-to-br from-red-50 to-pink-50">
//         <div className="bg-white rounded-2xl shadow-xl p-8 max-w-md text-center">
//           <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
//             <X size={32} className="text-red-600" />
//           </div>
//           <h3 className="text-xl font-bold text-gray-900 mb-2">
//             Error Loading Students
//           </h3>
//           <p className="text-gray-600">
//             Please try again later or contact support.
//           </p>
//         </div>
//       </div>
//     );
//   }

//   return (
//     <div className="min-h-screen bg-linear-to-br from-gray-50 to-purple-50 px-3 py-3 sm:px-0 sm:py-0">
//       <div className="max-w-7xl mx-auto space-y-4">
//         {/* Filters Card */}
//         <div className="bg-white rounded-xl shadow-md p-6 relative">
//           {/* Show subtle loading indicator during refetch */}
//           {isFetching && (
//             <div className="absolute top-2 right-2">
//               <div className="w-5 h-5 border-2 border-purple-200 border-t-purple-600 rounded-full animate-spin"></div>
//             </div>
//           )}

//           <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-3 sm:gap-4">
//             <Input
//               placeholder="Search by name"
//               value={filters.name}
//               onChange={(e) => handleFilterChange("name", e.target.value)}
//             />

//             <Input
//               placeholder="Admission Number"
//               value={filters.admissionNumber}
//               onChange={(e) =>
//                 handleFilterChange("admissionNumber", e.target.value)
//               }
//             />

//             <Input
//               placeholder="Roll Number"
//               value={filters.rollNumber}
//               onChange={(e) => handleFilterChange("rollNumber", e.target.value)}
//             />

//             <SearchableDropdown
//               name="classId"
//               value={filters.classId}
//               onChange={() => handleFilterChange("classId", e.target.value)}
//               options={
//                 classes?.map((c) => ({
//                   value: c.id,
//                   label: `${c.grade} - ${c.section}`,
//                   secondaryLabel: c.year,
//                 })) || []
//               }
//               placeholder="Select class"
//             />

//             <select
//               value={filters.gender}
//               onChange={(e) => handleFilterChange("gender", e.target.value)}
//               className="px-4 py-2  border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
//             >
//               <option value="">All Genders</option>
//               <option value="male">Male</option>
//               <option value="female">Female</option>
//               <option value="other">Other</option>
//             </select>

//             <button
//               onClick={clearFilters}
//               className="px-4 py-2 text-sm bg-gray-200 hover:bg-gray-300 text-gray-700 font-medium rounded-lg transition-colors"
//             >
//               Clear Filters
//             </button>
//           </div>
//         </div>

// {/* Table Card */}
// {(isLoading && !data) || isClassesLoading ? (
//   <div className="flex flex-col items-center justify-center min-h-screen bg-linear-to-br from-purple-50 to-indigo-50">
//     <div className="relative">
//       <div className="w-16 h-16 border-4 border-purple-200 border-t-purple-600 rounded-full animate-spin"></div>
//     </div>
//     <p className="text-lg text-gray-600 mt-4 font-medium">
//       Loading students...
//     </p>
//   </div>
// ) : (
//   <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
//     <div className="overflow-x-auto">
//       <table className="w-full">
//         <thead>
//           <tr className="bg-linear-to-r from-gray-50 to-gray-100 border-b border-gray-200">
//             <th className="px-6 py-4 text-left text-xs font-bold text-gray-700 uppercase tracking-wider">
//               Student
//             </th>
//             <th className="px-6 py-4 text-left text-xs font-bold text-gray-700 uppercase tracking-wider">
//               Admission No.
//             </th>
//             <th className="px-6 py-4 text-left text-xs font-bold text-gray-700 uppercase tracking-wider">
//               Roll No.
//             </th>
//             <th className="px-6 py-4 text-left text-xs font-bold text-gray-700 uppercase tracking-wider">
//               Gender
//             </th>
//             <th className="px-6 py-4 text-left text-xs font-bold text-gray-700 uppercase tracking-wider">
//               Blood Gr
//             </th>
//             <th className="px-6 py-4 text-left text-xs font-bold text-gray-700 uppercase tracking-wider">
//               Class
//             </th>
//             <th className="px-6 py-4 text-left text-xs font-bold text-gray-700 uppercase tracking-wider">
//               Actions
//             </th>
//           </tr>
//         </thead>
//         <tbody className="bg-white divide-y divide-gray-100">
//           {students.length === 0 ? (
//             <tr>
//               <td colSpan="7" className="px-6 py-12 text-center">
//                 <p className="text-gray-500">No students found</p>
//               </td>
//             </tr>
//           ) : (
//             students.map((student) => (
//               <tr
//                 key={student.id}
//                 className="hover:bg-linear-to-r hover:from-purple-50 hover:to-indigo-50 transition-all duration-200 group"
//               >
//                 <td className="px-6 py-4 whitespace-nowrap">
//                   <div className="flex items-center gap-4">
//                     <div
//                       className="relative cursor-pointer"
//                       onClick={(e) => handleViewClick(e, student.id)}
//                     >
//                       <img
//                         src={student.image}
//                         alt={student.name}
//                         className="w-12 h-12 rounded-full object-cover ring-2 ring-gray-200 group-hover:ring-purple-400 transition-all"
//                       />
//                       <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-green-500 rounded-full border-2 border-white"></div>
//                     </div>
//                     <div>
//                       <div className="text-sm font-bold text-gray-900">
//                         {student.name}
//                       </div>
//                       <div className="text-xs text-gray-500">
//                         ID: {student.userId}
//                       </div>
//                     </div>
//                   </div>
//                 </td>
//                 <td className="px-6 py-4 whitespace-nowrap">
//                   <span className="text-sm font-medium text-gray-900">
//                     {student.admissionNumber}
//                   </span>
//                 </td>
//                 <td className="px-6 py-4 whitespace-nowrap">
//                   <span className="w-10 h-10 text-sm font-bold">
//                     {student.rollNumber}
//                   </span>
//                 </td>
//                 <td className="px-6 py-4 whitespace-nowrap">
//                   <span className="text-sm text-gray-700 capitalize font-medium">
//                     {student.gender}
//                   </span>
//                 </td>
//                 <td className="px-6 py-4 whitespace-nowrap">
//                   <span className="text-sm">{student.bloodGroup}</span>
//                 </td>
//                 <td className="px-6 py-4 whitespace-nowrap">
//                   <div className="flex items-center gap-2 text-sm text-gray-700">
//                     {(() => {
//                       const cls = classes.find(
//                         (e) => e.id === student.classId
//                       );
//                       return cls
//                         ? `${cls.grade} ${cls.section}`
//                         : "N/A";
//                     })()}
//                   </div>
//                 </td>
//                 <td className="flex px-4 items-center gap-3 py-7 whitespace-nowrap">
//                   <div
//                     className="cursor-pointer hover:text-purple-600 transition-colors"
//                     onClick={(e) => handleViewClick(e, student.id)}
//                   >
//                     <Eye size={16} />
//                   </div>
//                   <div
//                     onClick={() =>
//                       navigate("/students/add?id=" + student.id)
//                     }
//                     className="cursor-pointer hover:text-green-600 transition-colors"
//                   >
//                     <Edit size={14} />
//                   </div>
//                   <div
//                     onClick={(e) => handleDeleteClick(e, student)}
//                     className="text-red-500 cursor-pointer hover:text-red-700 transition-colors"
//                   >
//                     <Trash2 size={15} />
//                   </div>
//                 </td>
//               </tr>
//             ))
//           )}
//         </tbody>
//       </table>
//     </div>

//             {/* Pagination */}
//             <div className="bg-gray-50 px-8 py-2 border-t border-gray-200 flex items-center justify-between">
//               <div className="flex items-center gap-2">
//                 <span className="text-sm font-medium text-gray-700">
//                   Page {pagination.page} of {pagination.totalPages}
//                 </span>
//                 <span className="text-sm text-gray-500">
//                   • Showing {students.length} of {pagination.total} students
//                 </span>
//               </div>
//               <div className="flex gap-3">
//                 <button
//                   onClick={() => setPage((p) => Math.max(1, p - 1))}
//                   disabled={page === 1}
//                   className="px-3 py-1.5 text-sm font-semibold text-gray-700 bg-white border-2 border-gray-300 rounded-xl hover:bg-gray-50 hover:border-gray-400 disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:bg-white disabled:hover:border-gray-300 flex items-center gap-2 transition-all shadow-sm"
//                 >
//                   <ChevronLeft size={18} />
//                   Previous
//                 </button>
//                 <button
//                   onClick={() =>
//                     setPage((p) => Math.min(pagination.totalPages, p + 1))
//                   }
//                   disabled={page === pagination.totalPages}
//                   className="px-3 py-1.5 text-sm font-semibold text-white bg-linear-to-r from-purple-600 to-indigo-600 rounded-xl hover:from-purple-700 hover:to-indigo-700 disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:from-purple-600 disabled:hover:to-indigo-600 flex items-center gap-1 transition-all shadow-sm"
//                 >
//                   Next
//                   <ChevronRight size={18} />
//                 </button>
//               </div>
//             </div>
//           </div>
//         )}
//       </div>

//       {/* Delete Confirmation Modal */}
//       {showDeleteModal && (
//         <div className="fixed inset-0 bg-black/60 bg-opacity-50 flex items-center justify-center z-50 p-4">
//           <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full p-6 transform transition-all">
//             <div className="flex items-center justify-center w-16 h-16 mx-auto bg-red-100 rounded-full mb-4">
//               <AlertTriangle size={32} className="text-red-600" />
//             </div>

//             <h3 className="text-xl font-bold text-gray-900 text-center mb-2">
//               Soft Delete Student?
//             </h3>

//             {studentToDelete && (
//               <p className="text-gray-600 text-center mb-4">
//                 This is a{" "}
//                 <span className="font-semibold text-red-600">soft delete</span>.
//                 The student will not be removed from the database — only marked
//                 as deleted.
//                 <br />
//                 <br />
//                 To confirm deletion of{" "}
//                 <span className="font-semibold text-gray-900">
//                   {studentToDelete.name}
//                 </span>
//                 , type their Student ID below:
//                 <span className="font-mono font-bold text-indigo-600">
//                   {" "}
//                   {studentToDelete.userId}
//                 </span>
//               </p>
//             )}

//             <Input
//               placeholder="Enter Student ID to confirm"
//               value={confirmInput}
//               onChange={(e) => setConfirmInput(e.target.value)}
//               className="mb-6"
//             />

//             <div className="flex gap-3">
//               <button
//                 onClick={handleCancelDelete}
//                 className="flex-1 px-4 py-2.5 text-sm font-semibold text-gray-700 bg-gray-100 rounded-xl hover:bg-gray-200 transition-colors"
//               >
//                 Cancel
//               </button>
//               <button
//                 onClick={handleConfirmDelete}
//                 disabled={confirmInput !== studentToDelete?.userId}
//                 className={`flex-1 px-4 py-2.5 text-sm font-semibold text-white rounded-xl transition-colors ${
//                   confirmInput === studentToDelete?.userId
//                     ? "bg-red-600 hover:bg-red-700"
//                     : "bg-red-300 cursor-not-allowed"
//                 }`}
//               >
//                 Delete
//               </button>
//             </div>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }

import React, { useState, useEffect } from "react";
import {
  X,
  ChevronLeft,
  ChevronRight,
  Eye,
  Trash2,
  Edit,
  AlertTriangle,
  Filter,
} from "lucide-react";
import {
  useClasses,
  useDeleteStudent,
  useStudents,
} from "../../hooks/use.admin";
import { useNavigate } from "react-router-dom";
import Input from "../../components/common/CustomInput";
import toast from "react-hot-toast";
import SearchableDropdown from "../../components/common/SearchableDropDown";

export default function Students() {
  const [page, setPage] = useState(1);
  const navigate = useNavigate();
  const [confirmInput, setConfirmInput] = useState("");

  /* 🔹 UI ONLY STATE (ADDED) */
  const [showMobileFilters, setShowMobileFilters] = useState(false);

  const [filters, setFilters] = useState({
    name: "",
    admissionNumber: "",
    rollNumber: "",
    classId: "",
    gender: "",
  });

  const [debouncedFilters, setDebouncedFilters] = useState(filters);

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedFilters(filters);
    }, 300);
    return () => clearTimeout(timer);
  }, [filters]);

  const { mutate: deleteStudent } = useDeleteStudent();
  const limit = 10;

  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [studentToDelete, setStudentToDelete] = useState(null);

  const { data, isLoading, isFetching, isError } = useStudents(
    page,
    limit,
    debouncedFilters
  );

  const { data: classes = [] } = useClasses();

  const students = data?.data || [];
  const pagination = data?.pagination || { page: 1, totalPages: 1, total: 0 };

  const handleFilterChange = (key, value) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
    setPage(1);
  };

  const handleViewClick = (e, studentId) => {
    e.stopPropagation();
    navigate("/students/details/" + studentId);
  };

  const clearFilters = () => {
    setFilters({
      name: "",
      admissionNumber: "",
      rollNumber: "",
      classId: "",
      gender: "",
    });
    setPage(1);
  };

  const handleDeleteClick = (e, student) => {
    e.stopPropagation();
    setStudentToDelete(student);
    setShowDeleteModal(true);
  };

  const handleConfirmDelete = () => {
    deleteStudent(studentToDelete.id, {
      onSuccess: () => {
        toast.success("Student Deleted Successfully");
      },
      onError: () => {
        toast.error("Failed to delete");
      },
    });

    setShowDeleteModal(false);
    setStudentToDelete(null);
    setConfirmInput("");
  };

  if (isError) {
    return <div>Error loading students</div>;
  }

  return (
    <div className="min-h-screen bg-linear-to-br from-gray-50 to-purple-50 px-3 sm:px-0 py-3">
      <div className="max-w-7xl mx-auto space-y-4">
        {/* ================= MOBILE FILTER BUTTON ================= */}
        <div className="sm:hidden flex justify-end">
          <button
            onClick={() => setShowMobileFilters(true)}
            className="flex items-center gap-2 px-4 py-2 bg-purple-600 text-white rounded-lg"
          >
            <Filter size={16} />
            Filters
          </button>
        </div>

        {/* ================= DESKTOP FILTERS (UNCHANGED) ================= */}
        <div className="hidden sm:block bg-white rounded-xl shadow-md p-6 relative">
          {isFetching && (
            <div className="absolute top-2 right-2">
              <div className="w-5 h-5 border-2 border-purple-200 border-t-purple-600 rounded-full animate-spin"></div>
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-6 gap-4">
            <Input
              placeholder="Search by name"
              value={filters.name}
              onChange={(e) => handleFilterChange("name", e.target.value)}
            />
            <Input
              placeholder="Admission Number"
              value={filters.admissionNumber}
              onChange={(e) =>
                handleFilterChange("admissionNumber", e.target.value)
              }
            />
            <Input
              placeholder="Roll Number"
              value={filters.rollNumber}
              onChange={(e) => handleFilterChange("rollNumber", e.target.value)}
            />
            <SearchableDropdown
              value={filters.classId}
              onChange={(e) => handleFilterChange("classId", e.target.value)}
              options={classes.map((c) => ({
                value: c.id,
                label: `${c.grade} - ${c.section}`,
                secondaryLabel: c.year,
              }))}
              placeholder="Select class"
            />
            <select
              value={filters.gender}
              onChange={(e) => handleFilterChange("gender", e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg"
            >
              <option value="">All Genders</option>
              <option value="male">Male</option>
              <option value="female">Female</option>
              <option value="other">Other</option>
            </select>
            <button
              onClick={clearFilters}
              className="px-4 py-2 bg-gray-200 rounded-lg"
            >
              Clear Filters
            </button>
          </div>
        </div>

        {/* ================= DESKTOP TABLE (UNCHANGED) ================= */}
        {/* ================= DESKTOP TABLE ONLY ================= */}
        <div className="hidden sm:block">
          <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="bg-linear-to-r from-gray-50 to-gray-100 border-b border-gray-200">
                    <th className="px-6 py-4 text-left text-xs font-bold text-gray-700 uppercase tracking-wider">
                      Student
                    </th>
                    <th className="px-6 py-4 text-left text-xs font-bold text-gray-700 uppercase tracking-wider">
                      Admission No.
                    </th>
                    <th className="px-6 py-4 text-left text-xs font-bold text-gray-700 uppercase tracking-wider">
                      Roll No.
                    </th>
                    <th className="px-6 py-4 text-left text-xs font-bold text-gray-700 uppercase tracking-wider">
                      Gender
                    </th>
                    <th className="px-6 py-4 text-left text-xs font-bold text-gray-700 uppercase tracking-wider">
                      Blood Gr
                    </th>
                    <th className="px-6 py-4 text-left text-xs font-bold text-gray-700 uppercase tracking-wider">
                      Class
                    </th>
                    <th className="px-6 py-4 text-left text-xs font-bold text-gray-700 uppercase tracking-wider">
                      Actions
                    </th>
                  </tr>
                </thead>

                <tbody className="bg-white divide-y divide-gray-100">
                  {students.length === 0 ? (
                    <tr>
                      <td colSpan="7" className="px-6 py-12 text-center">
                        <p className="text-gray-500">No students found</p>
                      </td>
                    </tr>
                  ) : (
                    students.map((student) => (
                      <tr
                        key={student.id}
                        className="hover:bg-linear-to-r hover:from-purple-50 hover:to-indigo-50 transition-all duration-200 group"
                      >
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="flex items-center gap-4">
                            <div
                              className="relative cursor-pointer"
                              onClick={(e) => handleViewClick(e, student.id)}
                            >
                              <img
                                src={student.image}
                                alt={student.name}
                                className="w-12 h-12 rounded-full object-cover ring-2 ring-gray-200 group-hover:ring-purple-400 transition-all"
                              />
                              <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-green-500 rounded-full border-2 border-white"></div>
                            </div>
                            <div>
                              <div className="text-sm font-bold text-gray-900">
                                {student.name}
                              </div>
                              <div className="text-xs text-gray-500">
                                ID: {student.userId}
                              </div>
                            </div>
                          </div>
                        </td>

                        <td className="px-6 py-4 whitespace-nowrap">
                          <span className="text-sm font-medium text-gray-900">
                            {student.admissionNumber}
                          </span>
                        </td>

                        <td className="px-6 py-4 whitespace-nowrap">
                          <span className="w-10 h-10 text-sm font-bold">
                            {student.rollNumber}
                          </span>
                        </td>

                        <td className="px-6 py-4 whitespace-nowrap">
                          <span className="text-sm text-gray-700 capitalize font-medium">
                            {student.gender}
                          </span>
                        </td>

                        <td className="px-6 py-4 whitespace-nowrap">
                          <span className="text-sm">{student.bloodGroup}</span>
                        </td>

                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="flex items-center gap-2 text-sm text-gray-700">
                            {(() => {
                              const cls = classes.find(
                                (e) => e.id === student.classId
                              );
                              return cls
                                ? `${cls.grade} ${cls.section}`
                                : "N/A";
                            })()}
                          </div>
                        </td>

                        <td className="flex px-4 items-center gap-3 py-7 whitespace-nowrap">
                          <div
                            className="cursor-pointer hover:text-purple-600 transition-colors"
                            onClick={(e) => handleViewClick(e, student.id)}
                          >
                            <Eye size={16} />
                          </div>
                          <div
                            onClick={() =>
                              navigate("/students/add?id=" + student.id)
                            }
                            className="cursor-pointer hover:text-green-600 transition-colors"
                          >
                            <Edit size={14} />
                          </div>
                          <div
                            onClick={(e) => handleDeleteClick(e, student)}
                            className="text-red-500 cursor-pointer hover:text-red-700 transition-colors"
                          >
                            <Trash2 size={15} />
                          </div>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>

            {/* Pagination (UNCHANGED) */}
            <div className="bg-gray-50 px-8 py-2 border-t border-gray-200 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="text-sm font-medium text-gray-700">
                  Page {pagination.page} of {pagination.totalPages}
                </span>
                <span className="text-sm text-gray-500">
                  • Showing {students.length} of {pagination.total} students
                </span>
              </div>
              <div className="flex gap-3">
                <button
                  onClick={() => setPage((p) => Math.max(1, p - 1))}
                  disabled={page === 1}
                  className="px-3 py-1.5 text-sm font-semibold text-gray-700 bg-white border-2 border-gray-300 rounded-xl hover:bg-gray-50 hover:border-gray-400 disabled:opacity-40 disabled:cursor-not-allowed flex items-center gap-2 transition-all shadow-sm"
                >
                  <ChevronLeft size={18} />
                  Previous
                </button>
                <button
                  onClick={() =>
                    setPage((p) => Math.min(pagination.totalPages, p + 1))
                  }
                  disabled={page === pagination.totalPages}
                  className="px-3 py-1.5 text-sm font-semibold text-white bg-linear-to-r from-purple-600 to-indigo-600 rounded-xl hover:from-purple-700 hover:to-indigo-700 disabled:opacity-40 disabled:cursor-not-allowed flex items-center gap-1 transition-all shadow-sm"
                >
                  Next
                  <ChevronRight size={18} />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* ================= MOBILE CARDS (ADDED ONLY) ================= */}
        <div className="sm:hidden space-y-3">
          {students.map((student) => (
            <div
              key={student.id}
              className="bg-white rounded-xl shadow p-4 flex gap-4"
            >
              <img
                src={student.image}
                alt={student.name}
                className="w-14 h-14 rounded-full object-cover"
              />
              <div className="flex-1">
                <p className="font-semibold">{student.name}</p>
                <p className="text-sm">Adm: {student.admissionNumber}</p>
                <p className="text-sm capitalize">Gender: {student.gender}</p>
                <div className="flex gap-4 mt-3">
                  <Eye
                    size={14}
                    onClick={() => navigate("/students/details/" + student.id)}
                  />
                  <Edit
                    size={14}
                    onClick={() => navigate("/students/add?id=" + student.id)}
                  />
                  <Trash2
                    size={14}
                    className="text-red-600"
                    onClick={(e) => handleDeleteClick(e, student)}
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ================= MOBILE FILTER PANEL (TOP) ================= */}
      {showMobileFilters && (
        <div className="fixed inset-0 z-50 bg-black/40 flex justify-center">
          {/* backdrop click */}
          <div
            className="absolute inset-0"
            onClick={() => setShowMobileFilters(false)}
          />
          {/* FILTER CONTAINER */}

          <div
            className="
    relative
    bg-white
    mt-16
    w-[94%]
    max-w-md
    rounded-xl
    shadow-xl
    border
    border-gray-200
    flex
    flex-col
    max-h-[40vh]
  "
          >
            {/* Header */}
            <div className="flex items-center justify-between px-3 py-2.5 border-gray-800">
              <h3 className="text-sm font-semibold text-gray-900">Filters</h3>
              <button
                onClick={() => setShowMobileFilters(false)}
                className="p-1 rounded hover:bg-gray-100"
              >
                <X size={16} />
              </button>
            </div>

            {/* Body */}
            <div className="px-3 py-3 space-y-2.5 max-h-[60vh] overflow-y-auto">
              <Input
                placeholder="Search by name"
                value={filters.name}
                onChange={(e) => handleFilterChange("name", e.target.value)}
              />

              <Input
                placeholder="Admission Number"
                value={filters.admissionNumber}
                onChange={(e) =>
                  handleFilterChange("admissionNumber", e.target.value)
                }
              />

              <Input
                placeholder="Roll Number"
                value={filters.rollNumber}
                onChange={(e) =>
                  handleFilterChange("rollNumber", e.target.value)
                }
              />

              <SearchableDropdown
                value={filters.classId}
                onChange={(e) => handleFilterChange("classId", e.target.value)}
                options={
                  classes?.map((c) => ({
                    value: c.id,
                    label: `${c.grade} - ${c.section}`,
                    secondaryLabel: c.year,
                  })) || []
                }
                placeholder="Select class"
              />


              <SearchableDropdown
                value={filters.gender}
                onChange={(e) => handleFilterChange("gender", e.target.value)}
                options={[
                  { value: "", label: "All Genders" },
                  { value: "male", label: "Male" },
                  { value: "female", label: "Female" },
                  { value: "other", label: "Other" },
                ]}
                placeholder="All Genders"
              />
            </div>

            {/* Footer */}
            <div className="px-3 py-2.5 border-gray-800 bg-gray-50 flex gap-2">
              <button
                onClick={clearFilters}
                className="flex-1 py-2 bg-gray-200 rounded-lg text-sm font-medium"
              >
                Clear
              </button>
              <button
                onClick={() => setShowMobileFilters(false)}
                className="flex-1 py-2 bg-purple-600 text-white rounded-lg text-sm font-medium"
              >
                Apply
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ================= DELETE MODAL (UNCHANGED) ================= */}
      {showDeleteModal && (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl p-6 max-w-md w-full">
            <h3 className="font-bold mb-2">Confirm Delete</h3>
            <Input
              placeholder="Enter Student ID"
              value={confirmInput}
              onChange={(e) => setConfirmInput(e.target.value)}
            />
            <div className="flex gap-3 mt-4">
              <button
                onClick={() => setShowDeleteModal(false)}
                className="flex-1 bg-gray-200 py-2 rounded-lg"
              >
                Cancel
              </button>
              <button
                disabled={confirmInput !== studentToDelete?.userId}
                onClick={handleConfirmDelete}
                className="flex-1 bg-red-600 text-white py-2 rounded-lg"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
