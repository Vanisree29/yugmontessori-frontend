import React, { useState } from "react";
import {
  Phone,
  Lock,
  CheckCircle,
  User,
  UserCircle,
  Users,
  GraduationCap,
  BookOpen,
} from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import Input from "../../components/common/CustomInput";
import toast from "react-hot-toast";
import { checkUser, updatePassword } from "../../services/auth.service";

export default function Signup() {
  const [step, setStep] = useState(1);
  const navigate = useNavigate();
  const [phoneNumber, setPhoneNumber] = useState("");
  const [otp, setOtp] = useState("");
  const [userType, setUserType] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const userTypeConfig = {
    admin: {
      icon: UserCircle,
      label: "Admin",
      color: "bg-purple-100 text-purple-700 border-purple-300",
    },
    teacher: {
      icon: GraduationCap,
      label: "Teacher",
      color: "bg-purple-100 text-purple-700 border-purple-300",
    },
    student: {
      icon: BookOpen,
      label: "Student",
      color: "bg-green-100 text-green-700 border-green-300",
    },
    parent: {
      icon: Users,
      label: "Parent",
      color: "bg-orange-100 text-orange-700 border-orange-300",
    },
  };

  const handleSendOTP = (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    setTimeout(() => {
      setLoading(false);
      setStep(2);
    }, 1500);
  };

  const handleVerifyOTP = async (e) => {
    try {
      e.preventDefault();
      setError("");
      setLoading(true);

      const user = await checkUser(phoneNumber);
      if (user.data.role) {
        setUserType(user.data.role.toLowerCase());
        setLoading(false);
        setStep(3);
      }
    } catch (error) {
      console.log(error);
      setLoading(false);
      toast.error(
        error.response.data.error ||
          error.response.data.message ||
          "Internal Server Error"
      );
    }
  };

  const handleSetPassword = async (e) => {
    try {
      e.preventDefault();
      setError("");

      if (password !== confirmPassword) {
        setError("Passwords do not match");
        return;
      }

      if (password.length < 6) {
        setError("Password must be at least 6 characters");
        return;
      }

      setLoading(true);

      const res = await updatePassword(password, phoneNumber);

      toast.success("Password set successfully");
      localStorage.setItem("user", JSON.stringify(res.user));
      localStorage.setItem("token", JSON.stringify(res.token));

      setTimeout(() => {
        setLoading(false); 
        window.location.href = "/";
      }, [2000]);
    } catch (error) {
      console.log(error);
      toast.error(
        error.response.data.error ||
          error.response.data.message ||
          "Internal Server Error"
      );
    }
  };

  const UserTypeIcon = userType ? userTypeConfig[userType].icon : User;

  return (
    <div className="min-h-screen bg-linear-to-br from-purple-50 to-indigo-100 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-xl w-full max-w-md p-6">
        <div className="text-center mb-4">
          <p className="text-2xl font-bold text-gray-900 mb-1">Signup</p>
          <p className="text-gray-600 text-sm">Join us to get started</p>
        </div>

        <div className="flex items-center justify-between mb-6">
          <div className="flex w-14 flex-col justify-center items-center gap-1">
            <div
              className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-semibold ${
                step >= 1
                  ? "bg-purple-600 text-white"
                  : "bg-gray-200 text-gray-600"
              }`}
            >
              1
            </div>
            <span className="text-xs text-gray-600">Phone</span>
          </div>
          <div
            className={`flex-1 h-1 mx-2 ${
              step >= 2 ? "bg-purple-600" : "bg-gray-200"
            }`}
          ></div>
          <div className="flex w-14 items-center flex-col gap-1">
            <div
              className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-semibold ${
                step >= 2
                  ? "bg-purple-600 text-white"
                  : "bg-gray-200 text-gray-600"
              }`}
            >
              2
            </div>
            <span className="text-xs text-gray-600">OTP</span>
          </div>
          <div
            className={`flex-1 h-1 mx-2 ${
              step >= 3 ? "bg-purple-600" : "bg-gray-200"
            }`}
          ></div>
          <div className="flex w-14 gap-1 flex-col items-center">
            <div
              className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-semibold ${
                step >= 3
                  ? "bg-purple-600 text-white"
                  : "bg-gray-200 text-gray-600"
              }`}
            >
              3
            </div>
            <span className="text-xs text-gray-600">Password</span>
          </div>
        </div>

        {step === 1 && (
          <div className="space-y-4">
            <div className="flex items-center justify-center mb-3">
              <div className="bg-purple-100 p-3 rounded-full">
                <Phone className="w-6 h-6 text-purple-600" />
              </div>
            </div>

            <Input
              label="Phone Number"
              name="phone"
              type="tel"
              value={phoneNumber}
              onChange={(e) => setPhoneNumber(e.target.value)}
              placeholder="+91 9876543210"
              required
            />

            <button
              onClick={handleSendOTP}
              disabled={loading || !phoneNumber}
              className="w-full bg-purple-600 text-white py-2.5 rounded-lg font-semibold hover:bg-purple-700 transition-colors disabled:bg-gray-400 disabled:cursor-not-allowed"
            >
              {loading ? "Sending OTP..." : "Send OTP"}
            </button>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-4">
            <div className="flex items-center justify-center mb-3">
              <div className="bg-green-100 p-3 rounded-full">
                <CheckCircle className="w-6 h-6 text-green-600" />
              </div>
            </div>

            <div className="text-center mb-3">
              <p className="text-sm text-gray-600">
                Enter the OTP sent to{" "}
                <span className="font-semibold">{phoneNumber}</span>
              </p>
              <button
                onClick={() => setStep(1)}
                className="text-purple-600 text-sm mt-1 hover:underline"
              >
                Change number
              </button>
            </div>

            <Input
              label="OTP"
              name="otp"
              type="text"
              value={otp}
              onChange={(e) => setOtp(e.target.value)}
              placeholder="Enter 6-digit OTP"
              maxLength={6}
              required
            />

            <button
              onClick={handleVerifyOTP}
              disabled={loading || otp.length !== 6}
              className="w-full bg-purple-600 text-white py-2.5 rounded-lg font-semibold hover:bg-purple-700 transition-colors disabled:bg-gray-400 disabled:cursor-not-allowed"
            >
              {loading ? "Verifying..." : "Verify OTP"}
            </button>

            <button
              onClick={() => alert("OTP resent!")}
              className="w-full text-purple-600 text-sm hover:underline"
            >
              Resend OTP
            </button>
          </div>
        )}

        {step === 3 && (
          <div className="space-y-4">
            <div className="flex items-center justify-center gap-3 mb-3">
              <div
                className={`p-2.5 rounded-full border-2 ${userTypeConfig[userType].color}`}
              >
                <UserTypeIcon className="w-5 h-5" />
              </div>
              <div
                className={`inline-flex items-center px-3 py-1.5 rounded-lg border-2 ${userTypeConfig[userType].color}`}
              >
                <span className="font-semibold text-sm">
                  {userTypeConfig[userType].label}
                </span>
              </div>
            </div>

            <Input
              label="Password"
              name="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter password"
              required
            />

            <Input
              label="Confirm Password"
              name="confirmPassword"
              type="password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              placeholder="Confirm password"
              required
              error={error}
            />

            <button
              onClick={handleSetPassword}
              disabled={loading || !password || !confirmPassword}
              className="w-full bg-purple-600 text-white py-2.5 rounded-lg font-semibold hover:bg-purple-700 transition-colors disabled:bg-gray-400 disabled:cursor-not-allowed"
            >
              {loading ? "Creating Account..." : "Create Account"}
            </button>
          </div>
        )}

        <div className="mt-5 text-center">
          <p className="text-sm text-gray-600">
            Already have an account?{" "}
            <Link
              to="/auth/login"
              className="text-purple-600 font-semibold hover:underline"
            >
              Login
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
