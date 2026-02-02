import React, { useState, useEffect } from "react";
import {
  Send,
  Bell,
  FileText,
  MessageSquare,
  Users,
  User,
  X,
  RefreshCw,
} from "lucide-react";
import { useClasses } from "../../hooks/use.admin";
import SearchableDropdown from "../../components/common/SearchableDropDown";
import { getPhoneNumbers, sendMessage } from "../../services/admin.service";
import toast from "react-hot-toast";

export default function SendMessage() {
  const [messageType, setMessageType] = useState("notification");
  const [selectedTemplate, setSelectedTemplate] = useState("");
  const [customMessage, setCustomMessage] = useState("");
  const [sendTo, setSendTo] = useState("all");
  const [phoneNumbers, setPhoneNumbers] = useState("");
  const [showQr, setShowQr] = useState(false);
  const [qrCode, setQrCode] = useState(null);
  const [whatsappStatus, setWhatsappStatus] = useState("checking");
  const [sending, setSending] = useState(false);
  const [sendingProgress, setSendingProgress] = useState("");
  const [selectedClass, setSelectedClass] = useState(null);

  const {
    data,
    isLoading: classesLoading,
    isError: classesError,
  } = useClasses();

  const classOptions =
    data?.map((c) => ({
      value: c.id,
      label: `${c.grade} - ${c.section}`,
      secondaryLabel: c.year,
    })) || [];

  const messageTypes = [
    { id: "notification", label: "Notifications", icon: Bell },
    { id: "results", label: "Results", icon: FileText },
    { id: "general", label: "General Message", icon: MessageSquare },
  ];

  const templates = {
    notification: [
      {
        id: "1",
        name: "School Closed - Weather",
        content:
          "Dear Parent/Guardian, due to severe weather conditions, school will be closed today. All activities are cancelled. Stay safe!",
      },
      {
        id: "2",
        name: "Parent-Teacher Meeting",
        content:
          "Hello! Parent-Teacher meeting is scheduled soon. Your attendance is important. Looking forward to meeting you.",
      },
      {
        id: "3",
        name: "Fee Reminder",
        content:
          "Dear Parent, this is a reminder that the school fees are due. Please make the payment at your earliest convenience.",
      },
    ],
    results: [
      {
        id: "4",
        name: "Exam Results Published",
        content:
          "Dear Student, your exam results are now available. Please check the student portal or contact the office. All the best!",
      },
      {
        id: "5",
        name: "Progress Report Ready",
        content:
          "Hello! Your child's progress report is ready for collection. Please visit the school office during working hours.",
      },
    ],
    general: [
      {
        id: "6",
        name: "Event Announcement",
        content:
          "Exciting news! We're organizing an event soon. All students and parents are invited. More details to follow!",
      },
      {
        id: "7",
        name: "Holiday Notice",
        content:
          "Dear All, school will remain closed for holidays. Enjoy the break and stay safe!",
      },
      {
        id: "8",
        name: "Uniform Reminder",
        content:
          "Reminder: Students must wear proper school uniform. Please ensure your child follows the dress code. Thank you for your cooperation.",
      },
    ],
  };

  const currentTemplates = templates[messageType] || [];
useEffect(() => {
  checkWhatsAppStatus().catch(() => {});
  const interval = setInterval(() => {
    checkWhatsAppStatus().catch(() => {});
  }, 5000);
  return () => clearInterval(interval);
}, []);

  // useEffect(() => {
  //   checkWhatsAppStatus();
  //   const interval = setInterval(checkWhatsAppStatus, 5000);
  //   return () => clearInterval(interval);
  // }, []);

  const checkWhatsAppStatus = async () => {
    try {
      const response = await fetch("http://localhost:5000/qr");
      const data = await response.json();

      if (data.status === "ready") {
        setWhatsappStatus("ready");
        setQrCode(null);
      } else if (data.status === "qr") {
        setWhatsappStatus("qr");
        setQrCode(data.qr);
      }
    } catch (error) {
      console.error("Error:", error);
      setWhatsappStatus("error");
    }
  };

  const parsePhoneNumbers = (input) => {
    // Split by comma and clean up
    const numbers = input
      .split(",")
      .map((num) => num.trim())
      .filter((num) => num.length > 0)
      .map((num) => {
        // Remove any existing +91 or 91 prefix
        let cleaned = num.replace(/^\+?91/, "");
        // Add +91 prefix
        return `91${cleaned}`;
      });

    return numbers;
  };

  const handleSend = async () => {
    let numbers = [];

    // 1️⃣ Collect numbers
    if (sendTo === "all") {
      const contacts = await getPhoneNumbers("all");
      numbers = contacts.map((e) => `91${e}`);
    } else if (sendTo === "class") {
      if (!selectedClass) {
        toast.error("Please select a class!");
        return;
      }
      const contacts = await getPhoneNumbers(selectedClass);
      numbers = contacts.map((e) => `91${e}`);
    } else if (sendTo === "student") {
      if (!phoneNumbers) {
        toast.error("Please enter at least one phone number!");
        return;
      }
      numbers = parsePhoneNumbers(phoneNumbers);
    }

    // 2️⃣ Validate numbers
    if (!numbers || numbers.length === 0) {
      toast.error("No valid phone numbers found!");
      return;
    }

    // 3️⃣ Resolve message
    const message = selectedTemplate
      ? currentTemplates.find((t) => t.id === selectedTemplate)?.content
      : customMessage;

    if (!message) {
      toast.error("Please select a template or enter a message!");
      return;
    }

    // 4️⃣ WhatsApp readiness
    if (whatsappStatus !== "ready") {
      toast.error("WhatsApp is not connected! Please scan QR code first.");
      setShowQr(true);
      return;
    }

    // 5️⃣ Send using service
    setSending(true);
    setSendingProgress("Sending messages...");

    try {
      const res = await sendMessage(numbers, message, "WHATSAPP");

      if (!res || !res.success) {
        toast.error("❌ Failed to send messages!");
        return;
      }

      const results = res.data?.results || [];

      const sent = results.filter((r) => r.status === "sent").length;
      const failed = results.filter((r) => r.status === "failed").length;

      toast.success("Messages Sent Successfully");

      // reset UI
      setCustomMessage("");
      setSelectedTemplate("");
      setPhoneNumbers("");
    } catch (error) {
      console.error("Error:", error);
      toast.error("❌ Error sending messages!");
    } finally {
      setSending(false);
      setSendingProgress("");
    }
  };

  const countNumbers = () => {
    if (!phoneNumbers) return 0;
    return phoneNumbers.split(",").filter((n) => n.trim().length > 0).length;
  };

  return (
<div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      {showQr && (
        <div className="fixed inset-0 bg-black/60 bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl p-8 max-w-md w-full">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-bold text-gray-800">Link WhatsApp</h3>
              <button
                onClick={() => setShowQr(false)}
                className="text-gray-500 hover:text-gray-700"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            {whatsappStatus === "checking" && (
              <div className="text-center py-8">
                <RefreshCw className="w-12 h-12 text-blue-500 animate-spin mx-auto mb-4" />
                <p className="text-gray-600">Checking connection...</p>
              </div>
            )}

            {whatsappStatus === "ready" && (
              <div className="text-center py-8">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg
                    className="w-8 h-8 text-green-600"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                </div>
                <p className="text-lg font-semibold text-gray-800 mb-2">
                  WhatsApp Connected!
                </p>
                <p className="text-gray-600">Ready to send messages</p>
              </div>
            )}

            {whatsappStatus === "qr" && qrCode && (
              <div className="text-center">
                <p className="text-sm text-gray-600 mb-4">
                  Scan with WhatsApp on your phone
                </p>
                <img
                  src={qrCode}
                  alt="QR Code"
                  className="mx-auto border-4 border-gray-200 rounded-xl w-64 h-64"
                />
                <button
                  onClick={checkWhatsAppStatus}
                  className="mt-4 px-4 py-2 text-sm text-blue-600 hover:text-blue-700 font-medium flex items-center gap-2 mx-auto"
                >
                  <RefreshCw className="w-4 h-4" />
                  Refresh
                </button>
              </div>
            )}

            {whatsappStatus === "error" && (
              <div className="text-center py-8">
                <p className="text-red-600 mb-4">Could not connect to server</p>
                <p className="text-sm text-gray-500 mb-4">
                  Please contact admin if any issue
                </p>
                <button
                  onClick={checkWhatsAppStatus}
                  className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                >
                  Retry
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      <div className="p-8">
        <div className="bg-white rounded-2xl shadow-xl p-6">
          <div className="mb-8">
            <div className="flex justify-between mb-3">
              <label className="block text-sm font-semibold text-gray-700">
                Message Type
              </label>
              <div className="flex items-center gap-4">
                <div
                  className={`flex items-center gap-2 px-3 py-1 rounded-full text-sm font-medium ${
                    whatsappStatus === "ready"
                      ? "bg-green-100 text-green-700"
                      : "bg-red-100 text-red-700"
                  }`}
                >
                  <div
                    className={`w-2 h-2 rounded-full ${
                      whatsappStatus === "ready" ? "bg-green-500" : "bg-red-500"
                    }`}
                  ></div>
                  {whatsappStatus === "ready" ? "Connected" : "Not Connected"}
                </div>
                <button
                  onClick={() => setShowQr(true)}
                  className="text-sm text-blue-600 hover:text-blue-800 font-semibold underline"
                >
                  Link WhatsApp
                </button>
              </div>
            </div>
            <div className="grid grid-cols-3 gap-4">
              {messageTypes.map((type) => {
                const Icon = type.icon;
                return (
                  <button
                    key={type.id}
                    onClick={() => {
                      setMessageType(type.id);
                      setSelectedTemplate("");
                      setCustomMessage("");
                    }}
                    className={`p-4 rounded-xl border-2 transition-all flex flex-col items-center gap-2 ${
                      messageType === type.id
                        ? "border-indigo-500 bg-indigo-50 text-indigo-700"
                        : "border-gray-200 hover:border-indigo-300 text-gray-600"
                    }`}
                  >
                    <Icon className="w-6 h-6" />
                    <span className="font-medium text-sm">{type.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mb-8">
            <label className="block text-sm font-semibold text-gray-700 mb-3">
              Select Template
            </label>
            <select
              value={selectedTemplate}
              onChange={(e) => {
                setSelectedTemplate(e.target.value);
                if (e.target.value) setCustomMessage("");
              }}
              className="w-full p-3 border-2 border-gray-200 rounded-xl focus:border-indigo-500 focus:outline-none transition-colors"
            >
              <option value="">Choose a template...</option>
              {currentTemplates.map((template) => (
                <option key={template.id} value={template.id}>
                  {template.name}
                </option>
              ))}
            </select>
          </div>

          <div className="mb-8">
            <label className="block text-sm font-semibold text-gray-700 mb-3">
              {selectedTemplate ? "Template Preview" : "Custom Message"}
            </label>
            {selectedTemplate ? (
              <div className="p-4 bg-gray-50 border-2 border-gray-200 rounded-xl">
                <p className="text-gray-700 whitespace-pre-wrap">
                  {
                    currentTemplates.find((t) => t.id === selectedTemplate)
                      ?.content
                  }
                </p>
              </div>
            ) : (
              <textarea
                value={customMessage}
                onChange={(e) => setCustomMessage(e.target.value)}
                placeholder="Type your custom message here..."
                rows={6}
                className="w-full p-4 border-2 border-gray-200 rounded-xl focus:border-indigo-500 focus:outline-none transition-colors resize-none"
              />
            )}
          </div>

          {sendTo === "class" && (
            <SearchableDropdown
              label="Class"
              name="classId"
              value={selectedClass}
              onChange={(e) => setSelectedClass(e.target?.value)}
              options={classOptions}
              valueKey="value"
              labelKey="label"
              secondaryLabelKey="secondaryLabel"
              placeholder="Select class"
              className="mb-3"
              // required
            />
          )}

          <div className="mb-8">
            <label className="block text-sm font-semibold text-gray-700 mb-3">
              Send To
            </label>
            <div className="grid grid-cols-3 gap-4">
              <button
                onClick={() => setSendTo("all")}
                className={`p-4 rounded-xl border-2 transition-all flex flex-col items-center gap-2 ${
                  sendTo === "all"
                    ? "border-green-500 bg-green-50 text-green-700"
                    : "border-gray-200 hover:border-green-300 text-gray-600"
                }`}
              >
                <Users className="w-6 h-6" />
                <span className="font-medium text-sm">All</span>
              </button>
              <button
                onClick={() => setSendTo("class")}
                className={`p-4 rounded-xl border-2 transition-all flex flex-col items-center gap-2 ${
                  sendTo === "class"
                    ? "border-green-500 bg-green-50 text-green-700"
                    : "border-gray-200 hover:border-green-300 text-gray-600"
                }`}
              >
                <Users className="w-6 h-6" />
                <span className="font-medium text-sm">Class</span>
              </button>
              <button
                onClick={() => setSendTo("student")}
                className={`p-4 rounded-xl border-2 transition-all flex flex-col items-center gap-2 ${
                  sendTo === "student"
                    ? "border-green-500 bg-green-50 text-green-700"
                    : "border-gray-200 hover:border-green-300 text-gray-600"
                }`}
              >
                <User className="w-6 h-6" />
                <span className="font-medium text-sm">Student</span>
              </button>
            </div>

            {sendTo === "student" && (
              <div className="mt-4">
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Phone Numbers (separate multiple with commas)
                </label>
                <div className="relative">
                  <span className="absolute left-3 top-3 text-gray-500 font-medium">
                    +91
                  </span>
                  <input
                    type="text"
                    value={phoneNumbers}
                    onChange={(e) => setPhoneNumbers(e.target.value)}
                    placeholder="9876543210, 8765432109, 7654321098"
                    className="w-full pl-12 pr-3 py-3 border-2 border-gray-200 rounded-xl focus:border-indigo-500 focus:outline-none transition-colors"
                  />
                </div>
                {phoneNumbers && (
                  <p className="text-sm text-indigo-600 mt-2 font-medium">
                    📱 {countNumbers()} number(s) entered
                  </p>
                )}
                <p className="text-xs text-gray-500 mt-2">
                  Enter numbers without country code. +91 will be added
                  automatically.
                </p>
              </div>
            )}
          </div>

          <button
            onClick={handleSend}
            disabled={sending || whatsappStatus !== "ready"}
            className={`w-full bg-gradient-to-r from-indigo-600 to-indigo-700 hover:from-indigo-700 hover:to-indigo-800 text-white font-semibold py-4 rounded-xl transition-all flex items-center justify-center gap-2 shadow-lg hover:shadow-xl ${
              sending || whatsappStatus !== "ready"
                ? "opacity-50 cursor-not-allowed"
                : ""
            }`}
          >

            <Send className="w-5 h-5" />
            {sending ? sendingProgress : `Send Message`}
          </button>

          {whatsappStatus !== "ready" && (
            <p className="text-sm text-red-600 mt-4 text-center font-medium">
              ⚠️ WhatsApp not connected. Click "Link WhatsApp" to scan QR code
            </p>
          )}

          {sendTo !== "all" && (
            <p className="text-sm text-amber-600 mt-4 text-center">
              Note:{" "}
              {sendTo === "class"
                ? "Class bulk sending coming soon"
                : "Messages sent with 3 second delay between each"}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
