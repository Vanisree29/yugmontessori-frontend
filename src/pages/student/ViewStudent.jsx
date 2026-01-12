import React, { useState } from "react";
import {
  User,
  Phone,
  Calendar,
  MapPin,
  FileText,
  School,
  Users,
  Mail,
  Download,
  MessageCircle,
  Shield,
  ShieldCheck,
  ShieldOff,
  X,
  AlertCircle,
} from "lucide-react";
import { useStudent, useToggleLoginAccess } from "../../hooks/use.admin";
import { useParams } from "react-router-dom";
import toast from "react-hot-toast";

function LoginAccessModal({ isOpen, onClose, parentInfo, onConfirm }) {
  if (!isOpen) return null;

  const isEnabling = !parentInfo.loginEnabled;

  return (
    <div className="fixed inset-0 bg-black/40 bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl shadow-2xl max-w-md w-full">
        {/* Header */}
        <div className="flex items-center justify-between p-5 border-b border-gray-300">
          <div className="flex items-center gap-3">
            <div
              className={`p-2.5 rounded-lg ${
                isEnabling ? "bg-green-100" : "bg-red-100"
              }`}
            >
              {isEnabling ? (
                <ShieldCheck className="text-green-600" size={24} />
              ) : (
                <ShieldOff className="text-red-600" size={24} />
              )}
            </div>
            <p className="text-lg font-bold text-gray-900">
              {isEnabling ? "Enable" : "Disable"} Portal Access
            </p>
          </div>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 transition-colors"
          >
            <X size={20} />
          </button>
        </div>

        {/* Body */}
        <div className="p-5">
          {/* Parent Info */}
          <div className="flex items-center gap-3 mb-4 p-3 bg-gray-50 rounded-lg">
            {parentInfo.image && (
              <img
                src={parentInfo.image}
                alt={parentInfo.name}
                className="w-12 h-12 rounded-full object-cover border-2 border-gray-200"
              />
            )}
            <div>
              <p className="text-sm font-semibold text-gray-900">
                {parentInfo.name}
              </p>
              <p className="text-xs text-gray-600">{parentInfo.role}</p>
            </div>
          </div>

          {/* Warning/Info Message */}
          <div
            className={`flex gap-3 p-3 rounded-lg mb-4 ${
              isEnabling ? "bg-purple-50" : "bg-amber-50"
            }`}
          >
            <AlertCircle
              className={isEnabling ? "text-purple-600" : "text-amber-600"}
              size={20}
            />
            <div>
              <p className="text-sm font-medium text-gray-900 mb-1">
                {isEnabling ? "Grant Portal Access" : "Revoke Portal Access"}
              </p>
              <p className="text-xs text-gray-600">
                {isEnabling ? (
                  <>
                    <strong>{parentInfo.name}</strong> will be able to log in to
                    the parent portal using their phone number{" "}
                    <strong>{parentInfo.phone}</strong>. They will have access
                    to student records, attendance, and reports.
                  </>
                ) : (
                  <>
                    <strong>{parentInfo.name}</strong> will no longer be able to
                    access the parent portal. They will need to be re-enabled to
                    regain access.
                  </>
                )}
              </p>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="flex gap-3 p-5 border-t border-gray-300 bg-gray-50 rounded-b-xl">
          <button
            onClick={onClose}
            className="flex-1 px-4 py-2.5 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={() => {
              onConfirm();
              onClose();
            }}
            className={`flex-1 px-4 py-2.5 text-sm font-medium text-white rounded-lg transition-colors ${
              isEnabling
                ? "bg-green-600 hover:bg-green-700"
                : "bg-red-600 hover:bg-red-700"
            }`}
          >
            {isEnabling ? "Enable Access" : "Disable Access"}
          </button>
        </div>
      </div>
    </div>
  );
}

export default function ViewStudent() {
  const { id } = useParams();
  const { data: student, isLoading, error } = useStudent(id);

  const toggleLoginAccessMutate = useToggleLoginAccess();

  const [loginAccess, setLoginAccess] = useState({
    father: student?.fatherLoginEnabled,
    mother: student?.motherLoginEnabled,
  });
  const [modalState, setModalState] = useState({
    isOpen: false,
    parentInfo: null,
  });

  if (isLoading) {
    return (
      <div className="bg-gray-50 p-3 min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-purple-600 mx-auto"></div>
          <p className="mt-3 text-gray-600 text-sm">Loading settings...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-gray-50 p-3 min-h-screen flex items-center justify-center">
        <div className="text-center text-red-600">
          <p className="text-base font-semibold">Error loading settings</p>
          <p className="text-xs mt-1">{error.message}</p>
        </div>
      </div>
    );
  }

  const formatDate = (date) => {
    return new Date(date).toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  const openModal = (parentType) => {
    const parentData = {
      father: {
        name: student.fatherName,
        phone: student.fatherPhone,
        image: student.fatherImage,
        role: "Father",
        loginEnabled: student.fatherLogin,
      },
      mother: {
        name: student.motherName,
        phone: student.motherPhone,
        image: student.motherImage,
        role: "Mother",
        loginEnabled: student.motherLogin,
      },
    };

    setModalState({
      isOpen: true,
      parentInfo: parentData[parentType],
      parentType,
    });
  };

  const handleConfirm = async () => {
    try {
      await toggleLoginAccessMutate.mutateAsync({
        phone: modalState.parentInfo.phone,
        studentId: id,
        role: "PARENT",
        name: modalState.parentInfo.name,
      });

      // ✅ success handling
      toast.success("Login access updated");
    } catch (error) {
      // ❌ error handling
      console.log(error);
      toast.error(error?.response?.data?.error || "Something went wrong");
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {modalState.isOpen && (
        <LoginAccessModal
          isOpen={modalState.isOpen}
          onClose={() => setModalState({ isOpen: false, parentInfo: null })}
          parentInfo={modalState.parentInfo}
          onConfirm={handleConfirm}
        />
      )}
      <div className="max-w-7xl mx-auto">
        {/* Hero Section */}
        <div className="bg-white rounded-lg shadow mb-4">
          <div className="px-5 py-4">
            <div className="flex items-end gap-5">
              <div className="relative">
                <img
                  src={student.image}
                  alt={student.name}
                  className="w-28 h-28 rounded-lg object-cover border-2 border-white shadow-lg"
                />
                <div
                  className={`absolute -bottom-1 -right-1 px-2 py-0.5 rounded-full text-xs font-semibold ${
                    student.isActive
                      ? "bg-green-500 text-white"
                      : "bg-gray-400 text-white"
                  }`}
                >
                  {student.isActive ? "● Active" : "○ Inactive"}
                </div>
              </div>

              <div className="flex-1">
                <p className="text-2xl font-bold text-gray-900 mb-1">
                  {student.name}
                </p>
                <p className="text-sm text-gray-500 mb-2">
                  Student ID: {student.userId}
                </p>
                <div className="flex flex-wrap gap-2">
                  <div className="flex items-center gap-1.5 px-3 py-1 bg-purple-50 rounded-md">
                    <FileText size={14} className="text-purple-600" />
                    <span className="text-xs font-medium text-gray-700">
                      {student.admissionNumber}
                    </span>
                  </div>
                  <div className="flex items-center gap-1.5 px-3 py-1 bg-purple-50 rounded-md">
                    <User size={14} className="text-purple-600" />
                    <span className="text-xs font-medium text-gray-700">
                      Roll: {student.rollNumber}
                    </span>
                  </div>
                  <div className="flex items-center gap-1.5 px-3 py-1 bg-pink-50 rounded-md">
                    <User size={14} className="text-pink-600" />
                    <span className="text-xs font-medium text-gray-700 capitalize">
                      {student.gender}
                    </span>
                  </div>
                  <div className="flex items-center gap-1.5 px-3 py-1 bg-red-50 rounded-md">
                    <span className="text-xs text-red-600 font-semibold">
                      {student.bloodGroup}
                    </span>
                  </div>
                  {student.feeNegotiated && (
                    <div className="flex items-center gap-1.5 px-3 py-1 bg-amber-50 rounded-md">
                      <span className="text-xs text-amber-600 font-semibold">
                        Fee Negotiated
                      </span>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Two Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          {/* Left Column */}
          <div className="lg:col-span-2 space-y-4">
            {/* Personal Information */}
            <div className="bg-white rounded-lg shadow p-4">
              <div className="text-lg font-bold text-gray-900 mb-3 flex items-center gap-2">
                <div className="bg-purple-100 p-1.5 rounded-lg">
                  <User size={18} className="text-purple-600" />
                </div>
                Personal Information
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="flex items-start gap-2">
                  <div className="bg-gray-100 p-1.5 rounded-md mt-0.5">
                    <Calendar size={14} className="text-gray-600" />
                  </div>
                  <div>
                    <p className="text-xs text-gray-500">Date of Birth</p>
                    <p className="text-sm font-semibold text-gray-900">
                      {formatDate(student.dateOfBirth)}
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-2">
                  <div className="bg-gray-100 p-1.5 rounded-md mt-0.5">
                    <Calendar size={14} className="text-gray-600" />
                  </div>
                  <div>
                    <p className="text-xs text-gray-500">Admission Date</p>
                    <p className="text-sm font-semibold text-gray-900">
                      {formatDate(student.admissionDate)}
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-2 col-span-2">
                  <div className="bg-gray-100 p-1.5 rounded-md mt-0.5">
                    <MapPin size={14} className="text-gray-600" />
                  </div>
                  <div>
                    <p className="text-xs text-gray-500">Address</p>
                    <p className="text-sm font-semibold text-gray-900">
                      {student.address}
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-2">
                  <div className="bg-gray-100 p-1.5 rounded-md mt-0.5">
                    <Calendar size={14} className="text-gray-600" />
                  </div>
                  <div>
                    <p className="text-xs text-gray-500">Created At</p>
                    <p className="text-sm font-semibold text-gray-900">
                      {formatDate(student.createdAt)}
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-2">
                  <div className="bg-gray-100 p-1.5 rounded-md mt-0.5">
                    <Calendar size={14} className="text-gray-600" />
                  </div>
                  <div>
                    <p className="text-xs text-gray-500">Last Updated</p>
                    <p className="text-sm font-semibold text-gray-900">
                      {formatDate(student.updatedAt)}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Documents */}
            <div className="bg-white rounded-lg shadow p-4">
              <div className="text-lg font-bold text-gray-900 mb-3 flex items-center gap-2">
                <div className="bg-green-100 p-1.5 rounded-lg">
                  <FileText size={18} className="text-green-600" />
                </div>
                Documents
              </div>
              <div className="space-y-3">
                <div className="grid grid-cols-2 gap-4">
                  <div className="flex items-start gap-2">
                    <div className="bg-gray-100 p-1.5 rounded-md mt-0.5">
                      <FileText size={14} className="text-gray-600" />
                    </div>
                    <div>
                      <p className="text-xs text-gray-500">Aadhaar Number</p>
                      <p className="text-sm font-semibold text-gray-900">
                        {student.documents?.aadhaar}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-2">
                    <div className="bg-gray-100 p-1.5 rounded-md mt-0.5">
                      <FileText size={14} className="text-gray-600" />
                    </div>
                    <div>
                      <p className="text-xs text-gray-500">TC Number</p>
                      <p className="text-sm font-semibold text-gray-900">
                        {student.documents?.tc}
                      </p>
                    </div>
                  </div>
                </div>

                {student.documents?.others &&
                  student.documents.others.length > 0 && (
                    <div>
                      <p className="text-xs text-gray-500 mb-2">
                        Other Documents
                      </p>
                      <div className="space-y-2">
                        {student.documents.others.map((doc, idx) => (
                          <div
                            key={idx}
                            className="flex items-center justify-between p-2 bg-gray-50 rounded-md"
                          >
                            <div className="flex items-center gap-2">
                              <FileText size={14} className="text-gray-600" />
                              <span className="text-xs font-medium text-gray-700">
                                {doc.name.replace(/_/g, " ").toUpperCase()}
                              </span>
                            </div>
                            <a
                              href={doc.file}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-purple-600 hover:text-purple-700"
                            >
                              <Download size={14} />
                            </a>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
              </div>
            </div>

            {/* Previous School */}
            {student.previousSchool && (
              <div className="bg-gradient-to-br from-amber-50 to-white rounded-lg shadow p-4">
                <div className="text-lg font-bold text-gray-900 mb-3 flex items-center gap-2">
                  <div className="bg-amber-100 p-1.5 rounded-lg">
                    <School size={18} className="text-amber-600" />
                  </div>
                  Previous School
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-xs text-gray-500 mb-1">School Name</p>
                    <p className="text-sm font-semibold text-gray-900">
                      {student.previousSchool.school}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 mb-1">Class</p>
                    <p className="text-sm font-semibold text-gray-900">
                      {student.previousSchool.class}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 mb-1">City</p>
                    <p className="text-sm font-semibold text-gray-900">
                      {student.previousSchool.city}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 mb-1">Performance</p>
                    <div className="flex items-center gap-2">
                      <div className="flex-1 bg-gray-200 rounded-full h-2">
                        <div
                          className="bg-gradient-to-r from-amber-400 to-amber-600 h-2 rounded-full"
                          style={{
                            width: `${student.previousSchool.percentage}%`,
                          }}
                        />
                      </div>
                      <p className="text-sm font-bold text-amber-600">
                        {student.previousSchool.percentage}%
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Right Column */}
          <div className="space-y-4">
            {/* Family Information */}
            <div className="bg-white rounded-lg shadow p-4">
              <div className="text-lg font-bold text-gray-900 mb-3 flex items-center gap-2">
                <div className="bg-purple-100 p-1.5 rounded-lg">
                  <Users size={18} className="text-purple-600" />
                </div>
                Family
              </div>

              <div className="space-y-3">
                {/* Father */}
                <div className="bg-purple-50 rounded-lg p-3">
                  <div className="flex items-center gap-2 mb-2">
                    {student.fatherImage && (
                      <img
                        src={student.fatherImage}
                        alt={student.fatherName}
                        className="w-10 h-10 rounded-full object-cover border-2 border-purple-200"
                      />
                    )}
                    <div className="flex-1">
                      <div className="flex items-center gap-1.5 mb-1">
                        <div className="bg-purple-100 p-1 rounded">
                          <User size={12} className="text-purple-600" />
                        </div>
                        <p className="text-xs font-bold text-gray-900">
                          Father
                        </p>
                      </div>
                      <p className="text-sm font-semibold text-gray-900">
                        {student.fatherName}
                      </p>
                    </div>
                  </div>
                  <div className="space-y-1.5 mb-3">
                    <div className="flex items-center gap-1.5">
                      <Phone size={12} className="text-gray-400" />
                      <p className="text-xs text-gray-600">
                        {student.fatherPhone}
                      </p>
                    </div>
                    {student.fatherWhatsapp && (
                      <div className="flex items-center gap-1.5">
                        <MessageCircle size={12} className="text-green-500" />
                        <p className="text-xs text-gray-600">
                          {student.fatherWhatsapp}
                        </p>
                      </div>
                    )}
                  </div>

                  {/* Portal Access Status */}
                  <div className="pt-3 border-t border-gray-300">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Shield size={14} className="text-gray-500" />
                        <span className="text-xs font-medium text-gray-700">
                          Portal Access
                        </span>
                      </div>
                      <button
                        onClick={() => openModal("father")}
                        className={`flex items-center cursor-pointer gap-1.5 px-2.5 py-1 rounded-md text-xs font-medium transition-colors ${
                          student.fatherLogin
                            ? "bg-green-400 text-white"
                            : "bg-red-300 text-white"
                        }`}
                      >
                        {student.fatherLogin ? (
                          <>
                            <ShieldCheck size={12} />
                            Enabled
                          </>
                        ) : (
                          <>
                            <ShieldOff size={12} />
                            Disabled
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                </div>

                {/* Mother */}
                <div className="bg-pink-50 rounded-lg p-3">
                  <div className="flex items-center gap-2 mb-2">
                    {student.motherImage && (
                      <img
                        src={student.motherImage}
                        alt={student.motherName}
                        className="w-10 h-10 rounded-full object-cover border-2 border-pink-200"
                      />
                    )}
                    <div className="flex-1">
                      <div className="flex items-center gap-1.5 mb-1">
                        <div className="bg-pink-100 p-1 rounded">
                          <User size={12} className="text-pink-600" />
                        </div>
                        <p className="text-xs font-bold text-gray-900">
                          Mother
                        </p>
                      </div>
                      <p className="text-sm font-semibold text-gray-900">
                        {student.motherName}
                      </p>
                    </div>
                  </div>
                  <div className="space-y-1.5 mb-3">
                    <div className="flex items-center gap-1.5">
                      <Phone size={12} className="text-gray-400" />
                      <p className="text-xs text-gray-600">
                        {student.motherPhone}
                      </p>
                    </div>
                    {student.motherWhatsapp && (
                      <div className="flex items-center gap-1.5">
                        <MessageCircle size={12} className="text-green-500" />
                        <p className="text-xs text-gray-600">
                          {student.motherWhatsapp}
                        </p>
                      </div>
                    )}
                  </div>

                  {/* Portal Access Status */}
                  <div className="pt-3 border-t border-pink-100">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Shield size={14} className="text-gray-500" />
                        <span className="text-xs font-medium text-gray-700">
                          Portal Access
                        </span>
                      </div>
                      <button
                        onClick={() => openModal("mother")}
                        className={`flex items-center cursor-pointer gap-1.5 px-2.5 py-1 rounded-md text-xs font-medium transition-colors ${
                          student.motherLogin
                            ? "bg-green-400 text-white"
                            : "bg-red-300 text-white"
                        }`}
                      >
                        {student.motherLogin ? (
                          <>
                            <ShieldCheck size={12} />
                            Enabled
                          </>
                        ) : (
                          <>
                            <ShieldOff size={12} />
                            Disabled
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                </div>

                {/* Guardian */}
                <div className="bg-green-50 rounded-lg p-3">
                  <div className="flex items-center gap-2 mb-2">
                    {student.guardianImage && (
                      <img
                        src={student.guardianImage}
                        alt={student.guardianName}
                        className="w-10 h-10 rounded-full object-cover border-2 border-green-200"
                      />
                    )}
                    <div className="flex-1">
                      <div className="flex items-center gap-1.5 mb-1">
                        <div className="bg-green-100 p-1 rounded">
                          <User size={12} className="text-green-600" />
                        </div>
                        <p className="text-xs font-bold text-gray-900">
                          Guardian
                        </p>
                      </div>
                      <p className="text-sm font-semibold text-gray-900">
                        {student.guardianName}
                      </p>
                    </div>
                  </div>
                  <div className="space-y-1.5">
                    <div className="flex items-center gap-1.5">
                      <Phone size={12} className="text-gray-400" />
                      <p className="text-xs text-gray-600">
                        {student.guardianPhone}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="bg-white rounded-lg shadow p-4">
              <p className="text-sm font-bold text-gray-900 mb-3">
                Quick Actions
              </p>
              <div className="space-y-2">
                <button className="w-full flex items-center gap-2 px-3 py-2 bg-purple-50 hover:bg-purple-100 rounded-md transition-colors text-left">
                  <Phone size={14} className="text-purple-600" />
                  <span className="text-xs font-medium text-gray-900">
                    Call Parent
                  </span>
                </button>
                <button className="w-full flex items-center gap-2 px-3 py-2 bg-green-50 hover:bg-green-100 rounded-md transition-colors text-left">
                  <Mail size={14} className="text-green-600" />
                  <span className="text-xs font-medium text-gray-900">
                    Send Email
                  </span>
                </button>

                <button className="w-full flex items-center gap-2 px-3 py-2 bg-purple-50 hover:bg-purple-100 rounded-md transition-colors text-left">
                  <FileText size={14} className="text-purple-600" />
                  <span className="text-xs font-medium text-gray-900">
                    View Records
                  </span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
