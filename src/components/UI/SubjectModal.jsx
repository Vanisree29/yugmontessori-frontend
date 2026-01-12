import { useState } from "react";
import { useTeachers } from "../../hooks/use.admin";
import { X } from "lucide-react";

export default function SubjectModal({ isOpen, onClose, onSave, subject }) {
  const { data: teachers, isLoading, isError } = useTeachers(1, 100, {});
  const [formData, setFormData] = useState(
    subject || { name: "", teacherId: "", teacherName: "" }
  );

  if (!isOpen) return null;
  return (
    <div className="fixed inset-0 bg-black/60 bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg shadow-xl max-w-md w-full">
        <div className="border-b border-gray-200 px-5 py-3 flex items-center justify-between">
          <h2 className="text-base font-semibold text-gray-900">
            {subject ? "Edit Subject" : "Add Subject"}
          </h2>
          <button onClick={onClose} className="p-1 hover:bg-gray-100 rounded">
            <X className="h-4 w-4 text-gray-500" />
          </button>
        </div>
        <div className="p-5 space-y-3">
          <div>
            <label className="block text-xs font-medium text-gray-700 mb-1.5">
              Subject Name
            </label>
            <input
              type="text"
              value={formData.name}
              onChange={(e) =>
                setFormData({ ...formData, name: e.target.value })
              }
              placeholder="e.g., Mathematics"
              className="w-full px-3 py-1.5 border border-gray-300 rounded-lg focus:ring-1 focus:ring-purple-500 focus:outline-none text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-gray-700 mb-1.5">
              Teacher
            </label>
            <select
              value={formData.teacherId}
              onChange={(e) => {
                const teacher = teachers?.data.find(
                  (t) => t.id === e.target.value
                );
                setFormData({
                  ...formData,
                  teacherId: e.target.value,
                  teacherName: teacher?.name || "",
                });
              }}
              className="w-full px-3 py-1.5 border border-gray-300 rounded-lg focus:ring-1 focus:ring-purple-500 focus:outline-none text-sm"
            >
              <option value="">Select Teacher</option>
              {teachers?.data.map((teacher) => (
                <option key={teacher.id} value={teacher.id}>
                  {teacher.name}
                </option>
              ))}
            </select>
          </div>
        </div>
        <div className="bg-gray-50 px-5 py-3 border-t border-gray-200 flex gap-2">
          <button
            onClick={onClose}
            className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-100 text-sm font-medium"
          >
            Cancel
          </button>
          <button
            onClick={() => {
              if (formData.name && formData.teacherId) {
                onSave(formData);
                onClose();
              }
            }}
            disabled={!formData.name || !formData.teacherId}
            className="flex-1 px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 disabled:opacity-50 text-sm font-medium"
          >
            {subject ? "Update" : "Add"}
          </button>
        </div>
      </div>
    </div>
  );
}
