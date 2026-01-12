import React, { useState } from "react";
import {
  Phone,
  UserCircle,
  Users,
  GraduationCap,
  BookOpen,
} from "lucide-react";
import Input from "../../components/common/CustomInput";
import { Link, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { checkUser, loginUser } from "../../services/auth.service";

export default function Login() {
  const [step, setStep] = useState(1);
  const navigate = useNavigate();
  const [phoneNumber, setPhoneNumber] = useState("");
  const [userType, setUserType] = useState("");
  const [password, setPassword] = useState("");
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

  const handleCheckPhone = async (e) => {
    try {
      e.preventDefault();
      setError("");
      setLoading(true);

      const user = await checkUser(phoneNumber);
      if (user.data.role) {
        setUserType(user.data.role.toLowerCase());
        setLoading(false);
        setStep(2);
      }
    } catch (error) {
      console.log(error);
      setLoading(false);
      toast.error("Internal Server Error");
    }
  };

  const handleLogin = async (e) => {
    try {
      e.preventDefault();
      setError("");

      if (!password) {
        setError("Password is required");
        return;
      }
      setLoading(true);

      const res = await loginUser(phoneNumber, password);
      toast.success("Login Success");
      localStorage.setItem("user", JSON.stringify(res.user));
      localStorage.setItem("token", res.token);
      setTimeout(() => {
        setLoading(false);
        window.location.href = "/";
      }, [2000]);
    } catch (error) {
      console.log(error);
      setLoading(false);
      toast.error(
        error?.response?.data?.message ||
          error?.response?.data?.error ||
          "Internal Server Error"
      );
    }
  };

  const UserTypeIcon = userType ? userTypeConfig[userType].icon : Phone;

  return (
    <div className="min-h-screen bg-linear-to-br from-purple-50 to-indigo-100 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-xl w-full max-w-md p-6">
        {/* Header */}
        <div className="text-center mb-4">
          <p className="text-2xl font-bold text-gray-900 mb-1">Welcome Back</p>
          <p className="text-gray-600 text-sm">Login to your account</p>
        </div>

        {/* Progress */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex w-14 flex-col items-center gap-1">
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
          />

          <div className="flex w-14 flex-col items-center gap-1">
            <div
              className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-semibold ${
                step >= 2
                  ? "bg-purple-600 text-white"
                  : "bg-gray-200 text-gray-600"
              }`}
            >
              2
            </div>
            <span className="text-xs text-gray-600">Password</span>
          </div>
        </div>

        {/* Step 1 */}
        {step === 1 && (
          <div className="space-y-4">
            <div className="flex items-center justify-center mb-3">
              <div className="bg-purple-100 p-3 rounded-full">
                <Phone className="w-6 h-6 text-purple-600" />
              </div>
            </div>

            <Input
              label="Phone Number"
              type="tel"
              value={phoneNumber}
              onChange={(e) => setPhoneNumber(e.target.value)}
              placeholder="+91 9876543210"
              required
            />

            <button
              onClick={handleCheckPhone}
              disabled={loading || !phoneNumber}
              className="w-full bg-purple-600 text-white py-2.5 rounded-lg font-semibold hover:bg-purple-700 transition-colors disabled:bg-gray-400"
            >
              {loading ? "Checking..." : "Continue"}
            </button>
          </div>
        )}

        {/* Step 2 */}
        {step === 2 && (
          <div className="space-y-4">
            <div className="flex items-center justify-center gap-3 mb-3">
              <div
                className={`p-2.5 rounded-full border-2 ${userTypeConfig[userType].color}`}
              >
                <UserTypeIcon className="w-5 h-5" />
              </div>
              <div
                className={`px-3 py-1.5 rounded-lg border-2 ${userTypeConfig[userType].color}`}
              >
                <span className="font-semibold text-sm">
                  {userTypeConfig[userType].label}
                </span>
              </div>
            </div>

            <div className="text-center">
              <p className="text-sm text-gray-600">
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
              label="Password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter your password"
              required
              error={error}
            />

            <button
              onClick={handleLogin}
              disabled={loading || !password}
              className="w-full bg-purple-600 text-white py-2.5 rounded-lg font-semibold hover:bg-purple-700 transition-colors disabled:bg-gray-400"
            >
              {loading ? "Logging in..." : "Login"}
            </button>
          </div>
        )}

        {/* Footer */}
        <div className="mt-5 text-center">
          <p className="text-sm text-gray-600">
            Don&apos;t have an account?{" "}
            <Link
              to="/auth/signup"
              className="text-purple-600 font-semibold hover:underline"
            >
              Sign up
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
