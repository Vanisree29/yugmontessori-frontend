import React, { useState, useEffect } from "react";
import {
  ChevronRight,
  ChevronLeft,
  Check,
  Upload,
  X,
  Search,
  Image as ImageIcon,
  FileText,
} from "lucide-react";

import SearchableDropdown from "../../components/common/SearchableDropDown";
import Input from "../../components/common/CustomInput";
import FileUpload from "../../components/common/CustomFileInput";
import {
  useClasses,
  useRegisterStudent,
  useStudent,
} from "../../hooks/use.admin";
import toast from "react-hot-toast";
import { useNavigate, useSearchParams } from "react-router-dom";

// Main Component
const AddStudent = () => {
  const [currentStep, setCurrentStep] = useState(0);
  const { data: classesData, isLoading, error } = useClasses();
  const { mutate: registerStudent, isPending } = useRegisterStudent();
  const [searchParams] = useSearchParams();
  const id = searchParams.get("id");
const [fieldErrors, setFieldErrors] = useState({});
const [checking, setChecking] = useState(false);

  const {
    data: student,
    isLoading: studentLoading,
    isError,
  } = useStudent(id, {
    enabled: !!id,
  });

  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    admissionNumber: "",
    fullName: "",
    classId: "",
    rollNumber: "",
    dateOfBirth: "",
    gender: "",
    bloodGroup: "",
    address: "",
    admissionDate: "",
    studentImage: null,
    aadhaarNumber: "",
    tcNumber: "",
    previousSchoolName: "",
    previousSchoolCity: "",
    previousClass: "",
    previousGPA: "",
    otherDocuments: [],
    fatherName: "",
    fatherPhone: "",
    fatherWhatsapp: "",
    fatherImage: null,
    motherName: "",
    motherPhone: "",
    motherWhatsapp: "",
    motherImage: null,
    guardianName: "",
    guardianPhone: "",
    guardianImage: null,
    tuitionFee: "",
    busFee: "",
    foodFee: "",
    libraryFee: "",
    sportsFee: "",
    isNegotiated: false,
  });

  // Pre-fill form data when editing
  useEffect(() => {
    if (id && student) {
      setFormData({
        admissionNumber: student.admissionNumber || "",
        fullName: student.name || "",
        classId: student.classId || "",
        rollNumber: student.rollNumber || "",
        dateOfBirth: student.dateOfBirth
          ? student.dateOfBirth.split("T")[0]
          : "",
        gender: student.gender || "",
        bloodGroup: student.bloodGroup || "",
        address: student.address || "",
        admissionDate: student.admissionDate
          ? student.admissionDate.split("T")[0]
          : "",
        studentImage: student.image || null,
        aadhaarNumber: student.adhaarNumber || "",
        tcNumber: student.TCNumber || "",
        previousSchoolName: student.previousSchool?.school || "",
        previousSchoolCity: student.previousSchool?.city || "",
        previousClass: student.previousSchool?.class || "",
        previousGPA: student.previousSchool?.percentage || "",
        otherDocuments:
          student.documents?.others?.map((doc) => ({
            name: doc.name || "",
            file: doc.file || null,
          })) || [],
        fatherName: student.fatherName || "",
        fatherPhone: student.fatherPhone || "",
        fatherWhatsapp: student.fatherWhatsapp || "",
        fatherImage: student.fatherImage || null,
        motherName: student.motherName || "",
        motherPhone: student.motherPhone || "",
        motherWhatsapp: student.motherWhatsapp || "",
        motherImage: student.motherImage || null,
        guardianName: student.guardianName || "",
        guardianPhone: student.guardianPhone || "",
        guardianImage: student.guardianImage || null,
        tuitionFee: student.feeNegotiated?.tuitionFee?.toString() || "15000",
        busFee: student.feeNegotiated?.busFee?.toString() || "3000",
        foodFee: student.feeNegotiated?.foodFee?.toString() || "2000",
        libraryFee: student.feeNegotiated?.libraryFee?.toString() || "500",
        sportsFee: student.feeNegotiated?.sportsFee?.toString() || "1000",
        isNegotiated: !!student.feeNegotiated,
      });
    }
  }, [id, student]);

  const classOptions =
    classesData?.map((c) => ({
      value: c.id,
      label: `${c.grade} - ${c.section}`,
      secondaryLabel: c.year,
    })) || [];

  const selectedClass = classesData?.find((c) => c.id === formData.classId);

  useEffect(() => {
    if (!id && selectedClass && !formData.isNegotiated) {
      setFormData((prev) => ({
        ...prev,
        tuitionFee: "15000",
        busFee: "3000",
        foodFee: "2000",
        libraryFee: "500",
        sportsFee: "1000",
      }));
    }
  }, [selectedClass, formData.isNegotiated, id]);

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const addDocument = () => {
    setFormData((prev) => ({
      ...prev,
      otherDocuments: [...prev.otherDocuments, { name: "", file: null }],
    }));
  };

  const updateDocument = (index, field, value) => {
    const newDocs = [...formData.otherDocuments];
    newDocs[index][field] = value;
    setFormData((prev) => ({ ...prev, otherDocuments: newDocs }));
  };

  const removeDocument = (index) => {
    setFormData((prev) => ({
      ...prev,
      otherDocuments: prev.otherDocuments.filter((_, i) => i !== index),
    }));
  };

  const steps = [
    { title: "Student Details", icon: "1" },
    { title: "Documents", icon: "2" },
    { title: "Parent/Guardian", icon: "3" },
    { title: "Fee Structure", icon: "4" },
  ];
  const validateStep = () => {
  switch (currentStep) {
    case 0: // Student Details
      if (
        !formData.admissionNumber ||
        !formData.fullName ||
        !formData.classId ||
        !formData.dateOfBirth ||
        !formData.gender ||
        !formData.admissionDate
      ) {
        toast.error("Please fill all required student details (*)");
        return false;
      }
      return true;

    case 1: // Documents
      if (!id && !formData.studentImage) {
        toast.error("Please upload student photo (*)");
        return false;
      }
      return true;

    case 2: // Parent / Guardian
      if (
        !formData.fatherName ||
        !formData.fatherPhone ||
        !formData.motherName ||
        !formData.motherPhone
      ) {
        toast.error("Please fill all required parent details (*)");
        return false;
      }
      return true;

    case 3: // Fee Structure
      if (
        !formData.tuitionFee ||
        !formData.busFee ||
        !formData.foodFee ||
        !formData.libraryFee ||
        !formData.sportsFee
      ) {
        toast.error("Please fill all fee details (*)");
        return false;
      }
      return true;

    default:
      return true;
  }
};
const nextStep = () => {
    
  const isValid = validateStep();

  if (!isValid) return;

  if (currentStep < steps.length - 1) {
    setCurrentStep(currentStep + 1);
  }
};

  // const nextStep = () => {
  //   if (currentStep < steps.length - 1) setCurrentStep(currentStep + 1);
  // };

  const prevStep = () => {
    if (currentStep > 0) setCurrentStep(currentStep - 1);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Add studentId to formData if editing
    const dataToSend = {
      ...formData,
      ...(id && { studentId: id }), // Include studentId only if editing
    };

    registerStudent(dataToSend, {
      onSuccess: () => {
        toast.success(
          id
            ? "Student updated successfully!"
            : "Student registration submitted successfully!",
        );
        navigate("/students");
      },
      // onError: (error) => {
      //   console.error("Registration error:", error);
      //   toast.error(id ? "Update failed!" : "Registration failed!");
      // },
      onError: (error) => {
  const message =
    error?.response?.data?.message || "Already exists";

  toast.error(message);
},

    });
  };

//   const checkDuplicate = async (field, value) => {
//   if (!value) return;

//   try {
//     setChecking(true);

//     await axios.get("/student/check-duplicate", {
//       params: {
//         [field]: value,
//         classId: formData.classId,
//         studentId: id,
//       },
//     });

//     setFieldErrors((prev) => ({ ...prev, [field]: "" }));
//   } catch (err) {
//     if (err.response?.status === 409) {
//       setFieldErrors((prev) => ({
//         ...prev,
//         [field]: err.response.data.message,
//       }));
//     }
//   } finally {
//     setChecking(false);
//   }
// };

  const documentTypeOptions = [
    { value: "birth_certificate", label: "Birth Certificate" },
    { value: "transfer_certificate", label: "Transfer Certificate" },
    { value: "income_certificate", label: "Income Certificate" },
    { value: "marksheet", label: "Marksheet" },
    { value: "aadhaar_card", label: "Aadhaar Card" },
    { value: "residence_proof", label: "Residence Proof" },
    { value: "caste_certificate", label: "Caste Certificate" },
    { value: "other", label: "Other" },
  ];

  if (id && studentLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading student data...</p>
        </div>
      </div>
    );
  }

  

  return (
    <div className="min-h-screen bg-gray-50 overflow-x-hidden">
      <div className="">
        <div className="mb-2 px-3">
          <p className="text-xl sm:text-2xl font-bold text-gray-900">
            {id ? "Edit Student" : "Add New Student"}
          </p>
          <p className="text-sm text-gray-600 mt-1">
            {id
              ? "Update student information below"
              : "Fill in the details to register a new student"}
          </p>
        </div>

        {/* Stepper */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-3 mb-3">
          <div className="flex items-start justify-between">
            {steps.map((step, index) => (
              <div key={index} className="flex items-center flex-1">
                <div className="flex flex-col items-center flex-1">
                  <div
                    className={`w-10 h-10 rounded-full flex items-center justify-center font-semibold transition-all ${
                      index <= currentStep
                        ? "bg-purple-600 text-white shadow-sm"
                        : "bg-gray-100 text-gray-400"
                    }`}
                  >
                    {index < currentStep ? (
                      <Check className="h-5 w-5" />
                    ) : (
                      step.icon
                    )}
                  </div>
                  <span
                    className={`text-xs mt-2 font-medium ${
                      index <= currentStep ? "text-purple-600" : "text-gray-400"
                    }`}
                  >
                    {step.title}
                  </span>
                </div>
                {index < steps.length - 1 && (
                  <div
                    className={`h-0.5 flex-1 mx-2 rounded ${
                      index < currentStep ? "bg-purple-600" : "bg-gray-200"
                    }`}
                  />
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Form Container */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100">
          <div className="p-8">
            {/* Step 1: Student Details */}
            {currentStep === 0 && (
              <div className="space-y-5">
                <div>
                  <h2 className="text-xl font-semibold text-gray-900 mb-3">
                    Student Information
                  </h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    <Input
                      label="Admission Number"
                      name="admissionNumber"
                      value={formData.admissionNumber}
                      onChange={handleInputChange}
                      required
                    />
                    <Input
                      label="Full Name"
                      name="fullName"
                      value={formData.fullName}
                      onChange={handleInputChange}
                      required
                    />
                    <SearchableDropdown
                      label="Class"
                      name="classId"
                      value={formData.classId}
                      onChange={handleInputChange}
                      options={classOptions}
                      valueKey="value"
                      labelKey="label"
                      secondaryLabelKey="secondaryLabel"
                      placeholder="Select class"
                      required
                    />
                    <Input
                      label="Roll Number"
                      name="rollNumber"
                      value={formData.rollNumber}
                      onChange={handleInputChange}
        
                    />
                    <Input
                      label="Date of Birth"
                      name="dateOfBirth"
                      type="date"
                      value={formData.dateOfBirth}
                      onChange={handleInputChange}
                      required
                    />
                    <div className="flex flex-col space-y-1.5">
                      <label className="text-sm font-medium text-gray-700">
                        Gender <span className="text-rose-500 ml-1">*</span>
                      </label>
                      <select
                        name="gender"
                        value={formData.gender}
                        onChange={handleInputChange}
                        required
                        className="px-3.5 py-2.5 bg-white border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-purple-400 focus:ring-2 focus:ring-purple-50 transition-all"
                      >
                        <option value="">Select gender</option>
                        <option value="male">Male</option>
                        <option value="female">Female</option>
                        <option value="other">Other</option>
                      </select>
                    </div>
                    <Input
                      label="Blood Group"
                      name="bloodGroup"
                      value={formData.bloodGroup}
                      onChange={handleInputChange}
                      placeholder="e.g., A+"
                    />
                    <Input
                      label="Admission Date"
                      name="admissionDate"
                      type="date"
                      value={formData.admissionDate}
                      onChange={handleInputChange}
                      required
                    />
                  </div>
                  <div className="mt-3">
                    <Input
                      label="Address"
                      name="address"
                      value={formData.address}
                      onChange={handleInputChange}
                      placeholder="House number, street address, city, state, pincode"
                    />
                  </div>
                </div>

                <div className="border-t border-gray-100 pt-4">
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">
                    Previous School Details
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    <Input
                      label="Previous School Name"
                      name="previousSchoolName"
                      value={formData.previousSchoolName}
                      onChange={handleInputChange}
                    />
                    <Input
                      label="Previous School City"
                      name="previousSchoolCity"
                      value={formData.previousSchoolCity}
                      onChange={handleInputChange}
                    />
                    <Input
                      label="Last Class Studied"
                      name="previousClass"
                      value={formData.previousClass}
                      onChange={handleInputChange}
                      placeholder="e.g., Grade 4"
                    />
                    <Input
                      label="Percentage/GPA in Last Class"
                      name="previousGPA"
                      value={formData.previousGPA}
                      onChange={handleInputChange}
                      placeholder="e.g., 85% or 8.5 GPA"
                    />
                  </div>
                </div>
              </div>
            )}

            {/* Step 2: Documents */}
            {currentStep === 1 && (
              <div className="space-y-8">
                <div>
                  <h2 className="text-xl font-semibold text-gray-900 mb-3">
                    Student Documents
                  </h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    <FileUpload
                      label="Student Photo (Passport Size)"
                      name="studentImage"
                      onChange={handleInputChange}
                      existingFile={formData.studentImage}
                      required={!id}
                    />
                    <div className="space-y-6">
                      <Input
                        label="Aadhaar Number"
                        name="aadhaarNumber"
                        value={formData.aadhaarNumber}
                        onChange={handleInputChange}
                        placeholder="XXXX-XXXX-XXXX"
                      />
                      <Input
                        label="TC Number"
                        name="tcNumber"
                        value={formData.tcNumber}
                        onChange={handleInputChange}
                      />
                    </div>
                  </div>
                </div>

                <div className="border-t border-gray-100 pt-4">
                  <div className="flex justify-between items-center mb-3">
                    <h3 className="text-lg font-semibold text-gray-900">
                      Other Documents
                    </h3>
                    <button
                      type="button"
                      onClick={addDocument}
                      className="px-4 py-2 bg-purple-600 text-white rounded-lg text-sm font-medium hover:bg-purple-700 transition-colors shadow-sm"
                    >
                      + Add Document
                    </button>
                  </div>
                  <div className="space-y-4">
                    {formData.otherDocuments.map((doc, index) => (
                      <div
                        key={index}
                        className="grid grid-cols-1 md:grid-cols-2 gap-4 p-5 border border-gray-200 rounded-lg bg-gray-50"
                      >
                        <SearchableDropdown
                          label="Document Type"
                          name={`document-type-${index}`}
                          value={doc.name}
                          onChange={(e) =>
                            updateDocument(index, "name", e.target.value)
                          }
                          options={documentTypeOptions}
                          valueKey="value"
                          labelKey="label"
                          placeholder="Select document type"
                          required
                        />
                        <div className="flex items-start gap-2">
                          <div className="flex-1">
                            <FileUpload
                              label="Upload File"
                              name={`doc-${index}`}
                              onChange={(e) =>
                                updateDocument(index, "file", e.target.value)
                              }
                              existingFile={doc.file}
                            />
                          </div>
                          <button
                            type="button"
                            onClick={() => removeDocument(index)}
                            className="mt-8 px-3 py-2.5 bg-rose-500 text-white rounded-lg hover:bg-rose-600 transition-colors"
                          >
                            <X className="h-4 w-4" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* Step 3: Parent/Guardian Details */}
            {currentStep === 2 && (
              <div className="space-y-6">
                <h2 className="text-xl font-semibold text-gray-900 mb-3">
                  Parent & Guardian Information
                </h2>

                {/* Father Details */}
                <div className="border border-purple-100 rounded-xl p-3 ">
                  <h3 className="text-lg font-semibold text-gray-900 mb-5">
                    Father's Details
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <Input
                      label="Father's Name"
                      name="fatherName"
                      value={formData.fatherName}
                      onChange={handleInputChange}
                      required
                    />
                    <Input
                      label="Father's Phone"
                      name="fatherPhone"
                      type="tel"
                      value={formData.fatherPhone}
                      onChange={handleInputChange}
                      required
                    />
                    <Input
                      label="Father's WhatsApp"
                      name="fatherWhatsapp"
                      type="tel"
                      value={formData.fatherWhatsapp}
                      onChange={handleInputChange}
                      placeholder="Leave blank if same as phone"
                    />
                    <FileUpload
                      label="Father's Photo (Passport Size)"
                      name="fatherImage"
                      onChange={handleInputChange}
                      existingFile={formData.fatherImage}
                    />
                  </div>
                </div>

                {/* Mother Details */}
                <div className="border border-pink-100 rounded-xl p-3 ">
                  <h3 className="text-lg font-semibold text-gray-900 mb-5">
                    Mother's Details
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    <Input
                      label="Mother's Name"
                      name="motherName"
                      value={formData.motherName}
                      onChange={handleInputChange}
                      required
                    />
                    <Input
                      label="Mother's Phone"
                      name="motherPhone"
                      type="tel"
                      value={formData.motherPhone}
                      onChange={handleInputChange}
                      required
                    />
                    <Input
                      label="Mother's WhatsApp"
                      name="motherWhatsapp"
                      type="tel"
                      value={formData.motherWhatsapp}
                      onChange={handleInputChange}
                      placeholder="Leave blank if same as phone"
                    />
                    <FileUpload
                      label="Mother's Photo (Passport Size)"
                      name="motherImage"
                      onChange={handleInputChange}
                      existingFile={formData.motherImage}
                    />
                  </div>
                </div>

                {/* Guardian Details */}
                <div className="border border-emerald-100 rounded-xl p-3 ">
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">
                    Guardian's Details (Optional)
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    <Input
                      label="Guardian's Name"
                      name="guardianName"
                      value={formData.guardianName}
                      onChange={handleInputChange}
                    />
                    <Input
                      label="Guardian's Phone"
                      name="guardianPhone"
                      type="tel"
                      value={formData.guardianPhone}
                      onChange={handleInputChange}
                    />
                    <div className="md:col-span-2">
                      <FileUpload
                        label="Guardian's Photo (Passport Size)"
                        name="guardianImage"
                        onChange={handleInputChange}
                        existingFile={formData.guardianImage}
                      />
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Step 4: Fee Structure */}
            {currentStep === 3 && (
              <div className="space-y-6">
                <h2 className="text-xl font-semibold text-gray-900 mb-3">
                  Fee Structure
                </h2>

                {selectedClass && (
                  <div className="bg-purple-50 border border-purple-200 rounded-lg p-4 mb-3">
                    <p className="text-sm text-purple-900">
                      <span className="font-semibold">Selected Class:</span>{" "}
                      {selectedClass.grade} - {selectedClass.section} (
                      {selectedClass.year})
                    </p>
                  </div>
                )}

                <div className="flex items-center space-x-3 mb-3">
                  <input
                    type="checkbox"
                    id="negotiated"
                    name="isNegotiated"
                    checked={formData.isNegotiated}
                    onChange={handleInputChange}
                    className="w-5 h-5 text-purple-600 rounded focus:ring-purple-500 border-gray-300"
                  />
                  <label
                    htmlFor="negotiated"
                    className="text-sm font-medium text-gray-700"
                  >
                    Negotiated Fee Structure
                  </label>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  <Input
                    label="Tuition Fee"
                    name="tuitionFee"
                    type="number"
                    value={formData.tuitionFee}
                    onChange={handleInputChange}
                    disabled={!formData.isNegotiated}
                    required
                  />
                  <Input
                    label="Bus Fee"
                    name="busFee"
                    type="number"
                    value={formData.busFee}
                    onChange={handleInputChange}
                    disabled={!formData.isNegotiated}
                    required
                  />
                  <Input
                    label="Food Fee"
                    name="foodFee"
                    type="number"
                    value={formData.foodFee}
                    onChange={handleInputChange}
                    disabled={!formData.isNegotiated}
                    required
                  />
                  <Input
                    label="Library Fee"
                    name="libraryFee"
                    type="number"
                    value={formData.libraryFee}
                    onChange={handleInputChange}
                    disabled={!formData.isNegotiated}
                    required
                  />
                  <Input
                    label="Sports Fee"
                    name="sportsFee"
                    type="number"
                    value={formData.sportsFee}
                    onChange={handleInputChange}
                    disabled={!formData.isNegotiated}
                    required
                  />
                </div>

                <div className="bg-gradient-to-r from-purple-600 to-indigo-600 text-white rounded-xl p-4 mt-3 shadow-lg">
                  <div className="flex justify-between items-center">
                    <span className="text-lg font-semibold">Total Fee:</span>
                    <span className="text-3xl font-bold">
                      ₹
                      {(
                        parseInt(formData.tuitionFee || 0) +
                        parseInt(formData.busFee || 0) +
                        parseInt(formData.foodFee || 0) +
                        parseInt(formData.libraryFee || 0) +
                        parseInt(formData.sportsFee || 0)
                      ).toLocaleString()}
                    </span>
                  </div>
                </div>
              </div>
            )}

            {/* Navigation Buttons */}
            <div className="flex justify-between mt-8 pt-3 border-t border-gray-100">
              <button
                type="button"
                onClick={prevStep}
                disabled={currentStep === 0}
                className={`flex items-center px-6 py-2.5 rounded-lg font-medium transition-all ${
                  currentStep === 0
                    ? "bg-gray-100 text-gray-400 cursor-not-allowed"
                    : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                }`}
              >
                <ChevronLeft className="h-5 w-5 mr-1" />
                Previous
              </button>

              {currentStep < steps.length - 1 ? (
                <button
                  type="button"
                  onClick={nextStep}
                  className="flex items-center px-6 py-2.5 bg-purple-600 text-white rounded-lg font-medium hover:bg-purple-700 transition-all shadow-sm"
                >
                  Next
                  <ChevronRight className="h-5 w-5 ml-1" />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={handleSubmit}
                  disabled={isPending}
                  className="flex items-center px-8 py-2.5 bg-emerald-600 text-white rounded-lg font-medium hover:bg-emerald-700 transition-all shadow-sm disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isPending ? (
                    <>
                      <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                      {id ? "Updating..." : "Submitting..."}
                    </>
                  ) : (
                    <>
                      <Check className="h-5 w-5 mr-2" />
                      {id ? "Update Student" : "Submit Registration"}
                    </>
                  )}
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AddStudent;
