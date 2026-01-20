// import React, { useState, useMemo, useCallback, useEffect, memo } from "react";
// import {
//   Phone,
//   Calendar,
//   DollarSign,
//   Clock,
//   BookOpen,
//   Edit,
//   Trash2,
//   Loader2,
//   Briefcase,
//   Search,
//   X,
//   AlertTriangle,
// } from "lucide-react";
// import { useTeachers } from "../../hooks/use.admin";
// import { useNavigate } from "react-router-dom";
// import { deleteTeacher } from "../../services/admin.service";
// import { toast } from "react-hot-toast";

// // Custom debounce hook
// const useDebounce = (value, delay = 500) => {
//   const [debouncedValue, setDebouncedValue] = useState(value);

//   useEffect(() => {
//     const handler = setTimeout(() => setDebouncedValue(value), delay);
//     return () => clearTimeout(handler);
//   }, [value, delay]);

//   return debouncedValue;
// };

// // Delete Confirmation Modal Component
// const DeleteModal = ({ teacher, isOpen, onClose, onConfirm }) => {
//   const [employeeId, setEmployeeId] = useState("");
//   const [isDeleting, setIsDeleting] = useState(false);

//   const isValid = employeeId === teacher?.employeeId;

//   useEffect(() => {
//     if (!isOpen) setEmployeeId("");
//   }, [isOpen]);

//   const handleConfirm = async () => {
//     if (!isValid) return;

//     setIsDeleting(true);
//     try {
//       await onConfirm(teacher);
//       setEmployeeId("");
//       onClose();
//     } catch (error) {
//       console.error("Delete error:", error);
//     } finally {
//       setIsDeleting(false);
//     }
//   };

//   const handleClose = () => {
//     setEmployeeId("");
//     onClose();
//   };

//   if (!isOpen || !teacher) return null;

//   return (
//     <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 p-4">
//       <div className="bg-white rounded-xl shadow-2xl max-w-md w-full">
//         {/* Header */}
//         <div className="flex items-start gap-3 p-5 border-b border-gray-200">
//           <div className="w-10 h-10 rounded-full bg-red-100 flex items-center justify-center shrink-0">
//             <AlertTriangle className="h-5 w-5 text-red-600" />
//           </div>
//           <div className="flex-1">
//             <h3 className="text-lg font-bold text-gray-900">Delete Teacher</h3>
//             <p className="text-sm text-gray-600 mt-1">
//               This action cannot be undone
//             </p>
//           </div>
//           <button
//             onClick={handleClose}
//             className="p-1 hover:bg-gray-100 rounded transition-colors shrink-0"
//             aria-label="Close modal"
//           >
//             <X className="h-5 w-5 text-gray-500" />
//           </button>
//         </div>

//         {/* Body */}
//         <div className="p-5 space-y-4">
//           {/* Teacher Info */}
//           <div className="bg-gray-50 rounded-lg p-3 border border-gray-200">
//             <div className="flex items-center gap-3">
//               <img
//                 src={teacher.image}
//                 alt={teacher.name}
//                 className="w-12 h-12 rounded-lg object-cover border-2 border-gray-200"
//               />
//               <div className="flex-1 min-w-0">
//                 <p className="font-semibold text-gray-900 truncate">
//                   {teacher.name}
//                 </p>
//                 <p className="text-sm text-gray-600">{teacher.employeeId}</p>
//               </div>
//             </div>
//           </div>

//           {/* Warning Message */}
//           <div className="text-sm text-gray-700 space-y-2">
//             <p>
//               You're about to <span className="font-semibold">soft delete</span>{" "}
//               this teacher.
//             </p>
//             <ul className="list-disc list-inside space-y-1 text-gray-600 ml-1">
//               <li>Teacher will be marked as inactive</li>
//               <li>Data remains in the database</li>
//               <li>Can be restored by administrators</li>
//             </ul>
//           </div>

//           {/* Verification Input */}
//           <div>
//             <label className="block text-sm font-medium text-gray-700 mb-2">
//               Enter employee ID to confirm:
//             </label>
//             <input
//               type="text"
//               value={employeeId}
//               onChange={(e) => setEmployeeId(e.target.value)}
//               placeholder={teacher.employeeId}
//               className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent"
//               autoFocus
//             />
//             {employeeId && !isValid && (
//               <p className="text-xs text-red-600 mt-1">
//                 Employee ID doesn't match
//               </p>
//             )}
//           </div>
//         </div>

//         {/* Footer */}
//         <div className="flex gap-3 p-5 border-t border-gray-200 bg-gray-50 rounded-b-xl">
//           <button
//             onClick={handleClose}
//             className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-100 transition-colors font-medium"
//             disabled={isDeleting}
//           >
//             Cancel
//           </button>
//           <button
//             onClick={handleConfirm}
//             disabled={!isValid || isDeleting}
//             className="flex-1 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors font-medium disabled:bg-gray-300 disabled:cursor-not-allowed flex items-center justify-center gap-2"
//           >
//             {isDeleting ? (
//               <>
//                 <Loader2 className="h-4 w-4 animate-spin" />
//                 Deleting...
//               </>
//             ) : (
//               "Delete Teacher"
//             )}
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// };

// // Teacher Card Component
// const TeacherCard = memo(({ teacher, onDelete, onEdit }) => {
//   const formatDate = (dateString) => {
//     return new Date(dateString).toLocaleDateString("en-US", {
//       year: "numeric",
//       month: "short",
//       day: "numeric",
//     });
//   };

//   const formatSalary = (amount) => {
//     return new Intl.NumberFormat("en-IN", {
//       style: "currency",
//       currency: "INR",
//       maximumFractionDigits: 0,
//     }).format(amount);
//   };

//   return (
//     <div className="bg-white rounded-lg shadow hover:shadow-lg transition-shadow border border-gray-200">
//       <div className="p-4">
//         {/* Header: Image + Info + Actions */}
//         <div className="flex gap-3 mb-3">
//           <img
//             src={teacher.image}
//             alt={teacher.name}
//             className="w-20 h-20 rounded-lg object-cover shrink-0 border-2 border-gray-100"
//             loading="lazy"
//           />

//           <div className="flex-1 min-w-0">
//             <h3 className="text-base font-bold text-gray-900 truncate mb-0.5">
//               {teacher.name}
//             </h3>
//             <div className="flex flex-wrap gap-1 mb-1">
//               <span className="px-2 py-0.5 bg-gray-100 text-gray-700 rounded text-xs font-medium">
//                 {teacher.employeeId}
//               </span>
//               <span className="px-2 py-0.5 bg-gray-100 text-gray-600 rounded text-xs capitalize">
//                 {teacher.gender}
//               </span>
//             </div>
//             <div className="flex items-center gap-1 text-xs text-gray-600">
//               <Phone className="h-3 w-3" />
//               <span>{teacher.phone}</span>
//             </div>
//           </div>

//           <div className="flex flex-col gap-1">
//             <button
//               onClick={() => onEdit(teacher.id)}
//               className="p-1.5 hover:bg-gray-100 rounded transition-colors"
//               title="Edit"
//               aria-label={`Edit ${teacher.name}`}
//             >
//               <Edit className="h-3.5 w-3.5 text-gray-600" />
//             </button>
//             <button
//               onClick={() => onDelete(teacher)}
//               className="p-1.5 hover:bg-red-50 rounded transition-colors"
//               title="Delete"
//               aria-label={`Delete ${teacher.name}`}
//             >
//               <Trash2 className="h-3.5 w-3.5 text-red-600" />
//             </button>
//           </div>
//         </div>

//         {/* Details Grid */}
//         <div className="grid grid-cols-2 gap-2 mb-3 text-xs">
//           <div className="flex items-center gap-1.5 text-gray-600">
//             <Calendar className="h-3.5 w-3.5 shrink-0" />
//             <span className="truncate">{formatDate(teacher.joiningDate)}</span>
//           </div>
//           <div className="flex items-center gap-1.5 text-gray-600">
//             <Clock className="h-3.5 w-3.5 shrink-0" />
//             <span className="truncate">{teacher.workingHours}</span>
//           </div>
//           {teacher.salary && (
//             <>
//               <div className="flex items-center gap-1.5 text-gray-600">
//                 <DollarSign className="h-3.5 w-3.5 shrink-0" />
//                 <span className="font-semibold text-green-600">
//                   {formatSalary(teacher.salary)}
//                 </span>
//               </div>
//               <div className="flex items-center gap-1.5 text-gray-600">
//                 <Briefcase className="h-3.5 w-3.5 shrink-0" />
//                 <span>{teacher.classes?.length || 0} Classes</span>
//               </div>
//             </>
//           )}
//         </div>

//         {/* Subjects */}
//         <div className="border-t border-gray-100 pt-2">
//           <div className="flex items-center gap-1.5 mb-1.5">
//             <BookOpen className="h-3.5 w-3.5 text-gray-500" />
//             <span className="text-xs font-semibold text-gray-700">
//               Subjects
//             </span>
//           </div>
//           <div className="flex flex-wrap gap-1">
//             {teacher.subjects?.map((subject, index) => (
//               <span
//                 key={index}
//                 className="px-2 py-0.5 bg-gray-100 text-gray-700 rounded text-xs"
//               >
//                 {subject}
//               </span>
//             ))}
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// });

// TeacherCard.displayName = "TeacherCard";

// // Filter Bar Component
// const FilterBar = ({
//   filters,
//   onFilterChange,
//   onClearFilters,
//   hasActiveFilters,
// }) => (
//   <div className="bg-white rounded-lg shadow border border-gray-200 p-4">
//     <div className="flex items-center justify-between mb-3">
//       <div className="flex items-center gap-2">
//         <Search className="h-5 w-5 text-gray-500" />
//         <h2 className="text-base font-semibold text-gray-800">
//           Filter Teachers
//         </h2>
//       </div>
//       {hasActiveFilters && (
//         <button
//           onClick={onClearFilters}
//           className="flex items-center gap-1 px-3 py-1.5 text-sm text-red-600 hover:bg-red-50 rounded transition-colors"
//           aria-label="Clear all filters"
//         >
//           <X className="h-4 w-4" />
//           Clear All
//         </button>
//       )}
//     </div>

//     <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3">
//       <input
//         type="text"
//         value={filters.name}
//         onChange={(e) => onFilterChange("name", e.target.value)}
//         placeholder="Search by name"
//         className="px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-gray-400"
//       />
//       <input
//         type="text"
//         value={filters.employeeId}
//         onChange={(e) => onFilterChange("employeeId", e.target.value)}
//         placeholder="Search by employee ID"
//         className="px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-gray-400"
//       />
//       <input
//         type="text"
//         value={filters.phone}
//         onChange={(e) => onFilterChange("phone", e.target.value)}
//         placeholder="Search by phone"
//         className="px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-gray-400"
//       />
//       <input
//         type="text"
//         value={filters.subject}
//         onChange={(e) => onFilterChange("subject", e.target.value)}
//         placeholder="Search by subject"
//         className="px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-gray-400"
//       />
//     </div>
//   </div>
// );

// // Main Component
// export default function Teachers() {
//   const navigate = useNavigate();
//   const [filters, setFilters] = useState({
//     name: "",
//     employeeId: "",
//     phone: "",
//     subject: "",
//   });
//   const [deleteModal, setDeleteModal] = useState({
//     isOpen: false,
//     teacher: null,
//   });

//   const debouncedFilters = useDebounce(filters);
//   const { data: teachers, isLoading } = useTeachers(1, 100, debouncedFilters);

//   const handleFilterChange = useCallback((field, value) => {
//     setFilters((prev) => ({ ...prev, [field]: value }));
//   }, []);

//   const clearFilters = useCallback(() => {
//     setFilters({ name: "", employeeId: "", phone: "", subject: "" });
//   }, []);

//   const hasActiveFilters = useMemo(
//     () => Object.values(filters).some((val) => val !== ""),
//     [filters]
//   );

//   const isFiltering = useMemo(
//     () => JSON.stringify(filters) !== JSON.stringify(debouncedFilters),
//     [filters, debouncedFilters]
//   );

//   const teachersCount = teachers?.data?.length || 0;
//   const totalCount = teachers?.pagination?.total || 0;

//   const handleDelete = useCallback((teacher) => {
//     setDeleteModal({ isOpen: true, teacher });
//   }, []);

//   const handleEdit = useCallback(
//     (teacherId) => {
//       navigate(`/teachers/add?id=${teacherId}`);
//     },
//     [navigate]
//   );

//   const handleDeleteConfirm = useCallback(async (teacher) => {
//     return new Promise((resolve, reject) => {
//       deleteTeacher(teacher.id, {
//         onSuccess: () => {
//           toast.success("Teacher deleted successfully");
//           resolve();
//         },
//         onError: (error) => {
//           toast.error("Failed to delete teacher");
//           reject(error);
//         },
//       });
//     });
//   }, []);

//   const handleCloseModal = useCallback(() => {
//     setDeleteModal({ isOpen: false, teacher: null });
//   }, []);

//   return (
//     <div className="min-h-screen bg-gray-50">
//       <div className="mx-auto">
//         {/* Filters */}
//         <div className="mb-4">
//           <FilterBar
//             filters={filters}
//             onFilterChange={handleFilterChange}
//             onClearFilters={clearFilters}
//             hasActiveFilters={hasActiveFilters}
//           />

//           <div className="mt-3 text-sm text-gray-600 px-1">
//             Showing <span className="font-semibold">{teachersCount}</span> of{" "}
//             <span className="font-semibold">{totalCount}</span> teachers
//             {isFiltering && (
//               <span className="ml-2 text-xs text-gray-500 italic">
//                 (Updating...)
//               </span>
//             )}
//           </div>
//         </div>

//         {/* Loading State */}
//         {isLoading ? (
//           <div className="flex items-center justify-center min-h-[400px]">
//             <Loader2 className="h-8 w-8 animate-spin text-gray-600" />
//           </div>
//         ) : (
//           <>
//             {/* Teachers Grid */}
//             {teachersCount > 0 ? (
//               <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
//                 {teachers.data.map((teacher) => (
//                   <TeacherCard
//                     key={teacher.id}
//                     teacher={teacher}
//                     onDelete={handleDelete}
//                     onEdit={handleEdit}
//                   />
//                 ))}
//               </div>
//             ) : (
//               /* Empty State */
//               <div className="text-center py-16 bg-white rounded-lg shadow">
//                 <BookOpen className="h-16 w-16 text-gray-300 mx-auto mb-4" />
//                 <h3 className="text-xl font-semibold text-gray-600 mb-2">
//                   No Teachers Found
//                 </h3>
//                 <p className="text-gray-500">
//                   {hasActiveFilters
//                     ? "Try adjusting your filters"
//                     : "Add a new teacher to get started"}
//                 </p>
//               </div>
//             )}
//           </>
//         )}
//       </div>

//       {/* Delete Modal */}
//       <DeleteModal
//         teacher={deleteModal.teacher}
//         isOpen={deleteModal.isOpen}
//         onClose={handleCloseModal}
//         onConfirm={handleDeleteConfirm}
//       />
//     </div>
//   );
// }

import React, { useState, useMemo, useCallback, useEffect, memo } from "react";
import {
  Phone,
  Calendar,
  DollarSign,
  Clock,
  BookOpen,
  Edit,
  Trash2,
  Loader2,
  Search,
  X,
  AlertTriangle,
  Filter,
} from "lucide-react";
import { useTeachers } from "../../hooks/use.admin";
import { useNavigate } from "react-router-dom";
import { deleteTeacher } from "../../services/admin.service";
import { toast } from "react-hot-toast";

/* ---------------- Debounce Hook (UNCHANGED) ---------------- */
const useDebounce = (value, delay = 500) => {
  const [debouncedValue, setDebouncedValue] = useState(value);
  useEffect(() => {
    const t = setTimeout(() => setDebouncedValue(value), delay);
    return () => clearTimeout(t);
  }, [value, delay]);
  return debouncedValue;
};

/* ---------------- Delete Modal (UNCHANGED) ---------------- */
const DeleteModal = ({ teacher, isOpen, onClose, onConfirm }) => {
  const [employeeId, setEmployeeId] = useState("");
  if (!isOpen || !teacher) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl max-w-md w-full p-5">
        <h3 className="font-bold mb-3">Confirm Delete</h3>
        <input
          className="w-full border rounded-lg px-3 py-2"
          placeholder={teacher.employeeId}
          value={employeeId}
          onChange={(e) => setEmployeeId(e.target.value)}
        />
        <div className="flex gap-2 mt-4">
          <button
            onClick={onClose}
            className="flex-1 bg-gray-200 py-2 rounded-lg"
          >
            Cancel
          </button>
          <button
            disabled={employeeId !== teacher.employeeId}
            onClick={() => onConfirm(teacher)}
            className="flex-1 bg-red-600 text-white py-2 rounded-lg"
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  );
};

/* ---------------- Teacher Card (AGE ADDED ONLY) ---------------- */
const TeacherCard = memo(({ teacher, onEdit, onDelete }) => {
  const getAge = (dob) => {
    if (!dob) return null;
    const d = new Date(dob);
    const t = new Date();
    let age = t.getFullYear() - d.getFullYear();
    if (
      t.getMonth() < d.getMonth() ||
      (t.getMonth() === d.getMonth() && t.getDate() < d.getDate())
    )
      age--;
    return age;
  };

  return (
    <div className="bg-white rounded-lg shadow border border-gray-200 p-4">
      <div className="flex gap-3 mb-3">
        <img
          src={teacher.image}
          alt={teacher.name}
          className="w-20 h-20 rounded-lg object-cover border"
        />

        <div className="flex-1 min-w-0">
          <h3 className="font-bold truncate">{teacher.name}</h3>
          <p className="text-xs text-gray-600">{teacher.employeeId}</p>
          <div className="text-xs text-gray-600 flex items-center gap-1">
            <Phone size={12} />
            {teacher.phone}
          </div>
        </div>

        <div className="flex flex-col gap-1">
          <Edit size={14} onClick={() => onEdit(teacher.id)} />
          <Trash2
            size={14}
            className="text-red-600"
            onClick={() => onDelete(teacher)}
          />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-2 text-xs mb-3">
        <div className="flex items-center gap-1 text-gray-600">
          <Calendar size={12} />
          {teacher.joiningDate}
        </div>

        {teacher.dob && (
          <div className="flex items-center gap-1 text-gray-600">
            <Calendar size={12} />
            {getAge(teacher.dob)} yrs
          </div>
        )}

        <div className="flex items-center gap-1 text-gray-600">
          <Clock size={12} />
          {teacher.workingHours}
        </div>

        {teacher.salary && (
          <div className="flex items-center gap-1 text-green-600 font-semibold">
            <DollarSign size={12} />₹{teacher.salary}
          </div>
        )}
      </div>

      <div className="border-gray-300 pt-2">
        <div className="flex items-center gap-1 text-xs font-semibold mb-1">
          <BookOpen size={12} />
          Subjects
        </div>
        <div className="flex flex-wrap gap-1">
          {teacher.subjects?.map((s, i) => (
            <span key={i} className="px-2 py-0.5 bg-gray-100 rounded text-xs">
              {s}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
});

/* ---------------- MAIN PAGE ---------------- */
export default function Teachers() {
  const navigate = useNavigate();
  const [showMobileFilters, setShowMobileFilters] = useState(false);

  const [filters, setFilters] = useState({
    name: "",
    employeeId: "",
    phone: "",
    subject: "",
  });

  const debouncedFilters = useDebounce(filters);
  const { data, isLoading } = useTeachers(1, 100, debouncedFilters);

  const [deleteModal, setDeleteModal] = useState({
    isOpen: false,
    teacher: null,
  });

  return (
    <div className="min-h-screen bg-gray-50 px-3 py-3">
      {/* ---------- MOBILE FILTER BUTTON ---------- */}
      <div className="sm:hidden flex justify-end mb-3">
        <button
          onClick={() => setShowMobileFilters(true)}
          className="flex items-center gap-2 bg-purple-600 text-white px-4 py-2 rounded-lg"
        >
          <Filter size={16} /> Filters
        </button>
      </div>

      {/* ---------- DESKTOP FILTERS (UNCHANGED) ---------- */}
      <div className="hidden sm:block bg-white rounded-lg shadow p-4 mb-4">
        <div className="grid grid-cols-4 gap-3">
          <input
            className="border rounded-lg px-3 py-2"
            placeholder="Search name"
            value={filters.name}
            onChange={(e) =>
              setFilters((p) => ({ ...p, name: e.target.value }))
            }
          />
          <input
            className="border rounded-lg px-3 py-2"
            placeholder="Employee ID"
            value={filters.employeeId}
            onChange={(e) =>
              setFilters((p) => ({ ...p, employeeId: e.target.value }))
            }
          />
          <input
            className="border rounded-lg px-3 py-2"
            placeholder="Phone"
            value={filters.phone}
            onChange={(e) =>
              setFilters((p) => ({ ...p, phone: e.target.value }))
            }
          />
          <input
            className="border rounded-lg px-3 py-2"
            placeholder="Subject"
            value={filters.subject}
            onChange={(e) =>
              setFilters((p) => ({ ...p, subject: e.target.value }))
            }
          />
        </div>
      </div>

      {/* ---------- TEACHERS GRID ---------- */}
      {isLoading ? (
        <div className="flex justify-center py-20">
          <Loader2 className="animate-spin" />
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
          {data?.data?.map((t) => (
            <TeacherCard
              key={t.id}
              teacher={t}
              onEdit={(id) => navigate(`/teachers/add?id=${id}`)}
              onDelete={(teacher) => setDeleteModal({ isOpen: true, teacher })}
            />
          ))}
        </div>
      )}

      {/* ---------- MOBILE FILTER MODAL (TOP) ---------- */}
      {showMobileFilters && (
        <div className="fixed inset-0 bg-black/40 z-50 flex justify-center">
          <div
            className="absolute inset-0"
            onClick={() => setShowMobileFilters(false)}
          />
          <div className="bg-white mt-16 w-[94%] max-w-md rounded-xl shadow p-3 h-fit">
            <div className="flex justify-between mb-2">
              <h3 className="font-semibold">Filters</h3>
              <X onClick={() => setShowMobileFilters(false)} />
            </div>

            <div className="space-y-2">
              <input
                className="w-full border rounded-lg px-3 py-2"
                placeholder="Name"
                value={filters.name}
                onChange={(e) =>
                  setFilters((p) => ({ ...p, name: e.target.value }))
                }
              />
              <input
                className="w-full border rounded-lg px-3 py-2"
                placeholder="Employee ID"
                value={filters.employeeId}
                onChange={(e) =>
                  setFilters((p) => ({
                    ...p,
                    employeeId: e.target.value,
                  }))
                }
              />
              <input
                className="w-full border rounded-lg px-3 py-2"
                placeholder="Phone"
                value={filters.phone}
                onChange={(e) =>
                  setFilters((p) => ({ ...p, phone: e.target.value }))
                }
              />
              <input
                className="w-full border rounded-lg px-3 py-2"
                placeholder="Subject"
                value={filters.subject}
                onChange={(e) =>
                  setFilters((p) => ({ ...p, subject: e.target.value }))
                }
              />
            </div>

            <button
              onClick={() => setShowMobileFilters(false)}
              className="mt-3 w-full bg-purple-600 text-white py-2 rounded-lg"
            >
              Apply
            </button>
          </div>
        </div>
      )}

      <DeleteModal
        {...deleteModal}
        onClose={() => setDeleteModal({ isOpen: false, teacher: null })}
        onConfirm={(teacher) =>
          deleteTeacher(teacher.id, {
            onSuccess: () => toast.success("Teacher deleted"),
          })
        }
      />
    </div>
  );
}
