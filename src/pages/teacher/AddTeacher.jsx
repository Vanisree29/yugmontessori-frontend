import React, { useState, useEffect } from "react";
import { Save, Loader2, Briefcase, Clock, BookOpen } from "lucide-react";
import Input from "../../components/common/CustomInput";
import FileUpload from "../../components/common/CustomFileInput";
import { useRegisterTeacher, useTeacher } from "../../hooks/use.admin";
import toast from "react-hot-toast";
import { useNavigate, useSearchParams } from "react-router-dom";

export default function AddTeacher() {
  const [searchParams] = useSearchParams();
  const id = searchParams.get("id");
  const navigate = useNavigate();

  const { data: teacherData, isLoading: isFetchingTeacher } = useTeacher(id);
  const { mutate: registerTeacher, isPending } = useRegisterTeacher();

  const [formData, setFormData] = useState({
    employeeId: "",
    image: "",
    name: "",
    gender: "",
    phone: "",
    subjects: [],
    workingHours: "",
    joiningDate: "",
    salary: "",
  });

  const [subjectInput, setSubjectInput] = useState("");
  const [errors, setErrors] = useState({});

  // Populate form when editing
  useEffect(() => {
    if (id && teacherData) {
      const teacher = teacherData;

      // Parse subjects
      let parsedSubjects = [];
      if (typeof teacher.subjects === "string") {
        try {
          parsedSubjects = JSON.parse(teacher.subjects);
        } catch (e) {
          parsedSubjects = [];
        }
      } else if (Array.isArray(teacher.subjects)) {
        parsedSubjects = teacher.subjects;
      }

      // Format joining date (YYYY-MM-DD)
      let formattedDate = "";
      if (teacher.joiningDate) {
        formattedDate = new Date(teacher.joiningDate)
          .toISOString()
          .split("T")[0];
      }

      setFormData({
        employeeId: teacher.employeeId || "",
        image: teacher.image || "",
        name: teacher.name || "",
        gender: teacher.gender || "",
        phone: teacher.phone || "",
        subjects: parsedSubjects,
        workingHours: teacher.workingHours || "",
        joiningDate: formattedDate,
        salary: teacher.salary ? teacher.salary.toString() : "",
      });
    }
  }, [id, teacherData]);
<<<<<<< HEAD
  console.log(formData.image);
=======

>>>>>>> 974c943 (Haneesh changes)
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    // Clear error when user types
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const addSubject = () => {
    const trimmed = subjectInput.trim();
    if (trimmed && !formData.subjects.includes(trimmed)) {
      setFormData((prev) => ({
        ...prev,
        subjects: [...prev.subjects, trimmed],
      }));
      setSubjectInput("");
      // Clear subjects error
      if (errors.subjects) {
        setErrors((prev) => ({ ...prev, subjects: "" }));
      }
    }
  };

  const removeSubject = (subjectToRemove) => {
    const newSubjects = formData.subjects.filter((s) => s !== subjectToRemove);
    setFormData((prev) => ({ ...prev, subjects: newSubjects }));

    // Show error if removing last subject
    if (newSubjects.length === 0) {
      setErrors((prev) => ({
        ...prev,
        subjects: "At least one subject is required",
      }));
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      addSubject();
    }
  };

  const validateForm = () => {
    const newErrors = {};

    // Required fields
    if (!formData.employeeId.trim()) {
      newErrors.employeeId = "Employee ID is required";
    }

    if (!formData.image || formData.image === "") {
      newErrors.image = "Photo is required";
    }

    if (!formData.name.trim()) {
      newErrors.name = "Name is required";
    }

    if (!formData.gender) {
      newErrors.gender = "Gender is required";
    }

    // Phone validation
    if (!formData.phone.trim()) {
      newErrors.phone = "Phone number is required";
    } else if (!/^\+?[\d\s\-()]+$/.test(formData.phone)) {
      newErrors.phone = "Invalid phone number format";
    }

    if (formData.subjects.length === 0) {
      newErrors.subjects = "At least one subject is required";
    }

    if (!formData.joiningDate) {
      newErrors.joiningDate = "Joining date is required";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) {
      toast.error("Please fix the errors in the form");
      return;
    }

    const submitData = {
      ...formData,
      salary: formData.salary ? parseFloat(formData.salary) : null,
    };

    if (id) {
      submitData.teacherId = id;
    }

    registerTeacher(submitData, {
      onSuccess: () => {
        toast.success(
          id
            ? "Teacher updated successfully!"
            : "Teacher registered successfully!",
        );
        navigate("/teachers");
      },
      onError: (error) => {
        console.error("Registration error:", error);
        toast.error(
          id ? "Failed to update teacher" : "Failed to register teacher",
        );
      },
    });
  };

  // Loading state
  if (id && isFetchingTeacher) {
    return (
      <div className="bg-white rounded-xl shadow-lg border border-gray-200 p-8 flex items-center justify-center min-h-[400px]">
        <Loader2 className="h-8 w-8 animate-spin text-gray-600" />
      </div>
    );
  }

  return (
    // <div className="bg-white rounded-xl shadow-lg border border-gray-200 overflow-hidden">
    <div className="min-h-screen bg-gray-50">
      <div className="px-3 py-4 sm:px-0 sm:py-0">
        <div className="bg-white rounded-xl shadow-lg border border-gray-200 overflow-hidden sm:rounded-none sm:shadow-none sm:border-0">
          {/* Form */}
          <form onSubmit={handleSubmit} className="p-6 space-y-5">
            {/* Profile Photo */}
            <div className="flex justify-center pb-4 border-b border-gray-200">
              <FileUpload
                label="Profile Photo"
                name="image"
                onChange={handleChange}
                required={!id}
                error={errors.image}
                accept="image/*"
                maxSizeMB={3}
                existingFile={formData.image}
              />
            </div>

            {/* Basic Information */}
            <div className="space-y-4">
              <h2 className="text-lg font-semibold text-gray-800 flex items-center gap-2 pb-2 border-b border-gray-200">
                <Briefcase className="h-5 w-5 text-purple-600" />
                Basic Information
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <Input
                  label="Employee ID"
                  name="employeeId"
                  value={formData.employeeId}
                  onChange={handleChange}
                  placeholder="EMP001"
                  required
                  error={errors.employeeId}
                  disabled={!!id}
                />

                <Input
                  label="Full Name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="John Doe"
                  required
                  error={errors.name}
                />
                <Input
                  label="Phone Number"
                  name="phone"
                  type="tel"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="+1 (555) 123-4567"
                  required
                  error={errors.phone}
                />

                <div className="flex flex-col space-y-1.5">
                  <label className="text-sm font-medium text-gray-700">
                    Gender
                    <span className="text-red-500 ml-1">*</span>
                  </label>
                  <select
                    name="gender"
                    value={formData.gender}
                    onChange={handleChange}
                    required
                    className={`
                    px-3 py-2 border rounded-lg text-sm
                    focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent
                    bg-white
                    ${errors.gender ? "border-red-500" : "border-gray-300"}
                  `}
                  >
                    <option value="">Select Gender</option>
                    <option value="male">Male</option>
                    <option value="female">Female</option>
                    <option value="other">Other</option>
                  </select>
                  {errors.gender && (
                    <span className="text-xs text-red-500">
                      {errors.gender}
                    </span>
                  )}
                </div>
              </div>
            </div>

            {/* Subjects */}
            <div className="space-y-3">
              <h2 className="text-lg font-semibold text-gray-800 flex items-center gap-2 pb-2 border-b border-gray-200">
                <BookOpen className="h-5 w-5 text-purple-600" />
                Subjects Eligible
              </h2>

              <div className="flex gap-2">
                <input
                  type="text"
                  value={subjectInput}
                  onChange={(e) => setSubjectInput(e.target.value)}
                  onKeyPress={handleKeyPress}
                  placeholder="Enter subject name and press Enter"
                  className="flex-1 px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-purple-500"
                />
                <button
                  type="button"
                  onClick={addSubject}
                  className="px-4 py-2 bg-purple-600 text-white rounded-lg text-sm font-medium hover:bg-purple-700 transition-colors"
                >
                  Add
                </button>
              </div>

              {formData.subjects.length > 0 && (
                <div className="flex flex-wrap gap-2 p-3 bg-gray-50 rounded-lg border border-gray-200">
                  {formData.subjects.map((subject, index) => (
                    <span
                      key={index}
                      className="inline-flex items-center gap-1 px-3 py-1 bg-purple-100 text-purple-700 rounded-full text-sm font-medium"
                    >
                      {subject}
                      <button
                        type="button"
                        onClick={() => removeSubject(subject)}
                        className="ml-1 text-purple-600 hover:text-purple-800"
                      >
                        ×
                      </button>
                    </span>
                  ))}
                </div>
              )}
              {errors.subjects && (
                <span className="text-xs text-red-500">{errors.subjects}</span>
              )}
            </div>

            {/* Work Details */}
            <div className="space-y-4">
              <h2 className="text-lg font-semibold text-gray-800 flex items-center gap-2 pb-2 border-b border-gray-200">
                <Clock className="h-5 w-5 text-purple-600" />
                Work Details
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <Input
                  label="Working Hours"
                  name="workingHours"
                  value={formData.workingHours}
                  onChange={handleChange}
                  placeholder="9:00 AM - 5:00 PM"
                  error={errors.workingHours}
                />

                <Input
                  label="Joining Date"
                  name="joiningDate"
                  type="date"
                  value={formData.joiningDate}
                  onChange={handleChange}
                  required
                  error={errors.joiningDate}
                />
                <Input
                  label="Salary (Optional)"
                  name="salary"
                  type="number"
                  value={formData.salary}
                  onChange={handleChange}
                  placeholder="50000"
                  step="0.01"
                  error={errors.salary}
                />
              </div>
            </div>

            {/* Submit Button */}
            <div className="flex gap-3 pt-4 border-t border-gray-200">
              <button
                type="button"
                onClick={() => navigate("/teachers")}
                className="px-6 py-3 border border-gray-300 text-gray-700 rounded-lg font-medium hover:bg-gray-50 transition-colors"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={isSubmitting || isPending}
                className="flex-1 px-6 py-3 bg-gradient-to-r from-purple-600 to-indigo-600 text-white rounded-lg font-medium hover:from-purple-700 hover:to-indigo-700 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
              >
                {isSubmitting || isPending ? (
                  <>
                    <Loader2 className="h-5 w-5 animate-spin" />
                    {id ? "Updating..." : "Creating..."}
                  </>
                ) : (
                  <>
                    <Save className="h-5 w-5" />
                    {id ? "Update Teacher" : "Create Teacher"}
                  </>
                )}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
