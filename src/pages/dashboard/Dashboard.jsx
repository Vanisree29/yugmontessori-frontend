import React, { useState } from "react";
import {
  Users,
  UserCheck,
  Bell,
  UserPlus,
  Send,
  BookOpen,
  GraduationCap,
  Calendar,
  TrendingUp,
} from "lucide-react";
import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  BarChart,
  Bar,
} from "recharts";
import { useNavigate } from "react-router-dom";
import { useAdminDashboard } from "../../hooks/use.admin";
import { attendanceNotice } from "../../services/admin.service";
import toast from "react-hot-toast";

export default function Dashboard() {
  const navigate = useNavigate();
  const [hoveredCard, setHoveredCard] = useState(null);
  const [attendanceButtonLoading, setAttendanceButtonLoading] = useState(false);

  const { data, isLoading, isError, error } = useAdminDashboard();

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

  // Sample data
  const totalStudents = 1248;
  const maleStudents = 648;
  const femaleStudents = 600;
  const todayStudentAttendance = 1156;
  const studentAttendancePercent = (
    (todayStudentAttendance / totalStudents) *
    100
  ).toFixed(1);

  const totalTeachers = 87;
  const todayTeacherAttendance = 82;

  // Student Gender distribution
  const studentGenderData = [
    { name: "Male", value: data.data.students.male, color: "#3b82f6" },
    { name: "Female", value: data.data.students.female, color: "#ec4899" },
  ];

  // Teacher monthly attendance
  const monthlyTeacherAttendance = [
    { month: "Aug", attendance: 95 },
    { month: "Sep", attendance: 93 },
    { month: "Oct", attendance: 96 },
    { month: "Nov", attendance: 94 },
    { month: "Dec", attendance: 95 },
    { month: "Jan", attendance: 94 },
  ];

  // Recent notifications
  const notifications = [
    {
      id: 1,
      title: "Annual Sports Day - 15th Jan",
      time: "2 hours ago",
      type: "event",
    },
    {
      id: 2,
      title: "Parent-Teacher Meeting on 20th Jan",
      time: "5 hours ago",
      type: "meeting",
    },
    {
      id: 3,
      title: "Mid-term Exam Schedule Released",
      time: "1 day ago",
      type: "announcement",
    },
    {
      id: 4,
      title: "Republic Day Holiday - 26th Jan",
      time: "2 days ago",
      type: "holiday",
    },
    {
      id: 5,
      title: "Science Fair Registration Open",
      time: "3 days ago",
      type: "event",
    },
  ];

  // Quick actions
  const quickActions = [
    {
      id: 1,
      name: "Add Student",
      icon: UserPlus,
      color: "bg-blue-500",
      link: "/students/add",
    },

    {
      id: 3,
      name: "Send Notification",
      icon: Send,
      color: "bg-purple-500",
      link: "/communication/send",
    },

    {
      id: 4,
      name: "Add Teacher",
      icon: Users,
      color: "bg-orange-500",
      link: "/teachers/add",
    },
  ];

  const handleAttendaneNotice = async () => {
    try {
      setAttendanceButtonLoading(true);
      const res = await attendanceNotice();
      if (res.alreadySent) {
        toast.error(res.message);
      } else {
        toast.success(res.message);
      }
    } catch (error) {
      console.log(error);
      toast.error(error?.response?.data?.message || "Something went wrong");
    } finally {
      setAttendanceButtonLoading(false);
    }
  };

  const StatCard = ({ title, value, icon: Icon, subtext, color, id }) => (
    <div
      className={`bg-white rounded-lg shadow-md p-4 transform transition-all duration-300 ${
        hoveredCard === id ? "shadow-xl" : ""
      }`}
      onMouseEnter={() => setHoveredCard(id)}
      onMouseLeave={() => setHoveredCard(null)}
    >
      <div className="flex items-center gap-3 mb-2 ">
        <div className={`${color} p-2 rounded-lg`}>
          <Icon className="text-white" size={20} />
        </div>
        <h3 className="text-gray-600 font-semibold ">{title}</h3>
      </div>
      <div className="flex justify-between items-start">
        <p className="text-2xl font-bold text-gray-800 mb-1">{value}</p>
        {title === "Today's Student Attendance" && (
          <button
            disabled={attendanceButtonLoading}
            onClick={handleAttendaneNotice}
            className={`text-sm cursor-pointer ${attendanceButtonLoading ? "bg-blue-400 cursor-not-allowed" : "bg-blue-600"}  px-2 flex items-center py-1 text-white rounded-sm  font-semibold`}
          >
            {attendanceButtonLoading && (
              <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mx-auto"></div>
            )}
            Send Notice to parents
          </button>
        )}
      </div>
      <p className="text-xs text-gray-500">{subtext}</p>
    </div>
  );

  const CustomTooltip = ({ active, payload }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white px-3 py-2 rounded-lg shadow-lg border border-gray-200">
          <p className="text-sm font-semibold">{`${payload[0].value}%`}</p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      <div className=" mx-auto">
        {/* Main Grid Layout */}
        <div className="grid grid-cols-1 xl:grid-cols-3 gap-4 px-3 sm:px-4">
          {/* Left Column - Student Focus */}
          {/* <div className="lg:col-span-2 space-y-4"> */}
          <div className="xl:col-span-2 space-y-4">
            {/* Student Stats */}
            {/* <div className="grid grid-cols-2 gap-3"> */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <StatCard
                id="students"
                title="Total Students"
                value={data.data.students.total}
                icon={GraduationCap}
                subtext={`${data.data.students.male} Male, ${data.data.students.female} Female`}
                color="bg-blue-500"
              />
              <StatCard
                id="student-att"
                title="Today's Student Attendance"
                value={data.data.students.todayAttendance}
                icon={UserCheck}
                subtext={`${data.data.students.attendancePercentage}% Present`}
                color="bg-green-500"
              />
            </div>

            {/* Student Gender Distribution & Monthly Attendance */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Student Gender */}
              <div className="bg-white rounded-lg shadow-md p-4">
                <h2 className="text-lg font-bold text-gray-800 mb-2">
                  Student Gender Distribution
                </h2>
                <ResponsiveContainer width="100%" height={220}>
                  <PieChart>
                    <Pie
                      data={studentGenderData}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      label={({ name, percent }) =>
                        `${name} ${(percent * 100).toFixed(0)}%`
                      }
                      outerRadius={60}
                      fill="#8884d8"
                      dataKey="value"
                    >
                      {studentGenderData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
                <div className="flex justify-center gap-4 mt-2">
                  {studentGenderData.map((item) => (
                    <div key={item.name} className="flex items-center gap-2">
                      <div
                        className="w-3 h-3 rounded"
                        style={{ backgroundColor: item.color }}
                      ></div>
                      <span className="text-xs text-gray-600">
                        {item.name}: {item.value}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Quick Actions */}
              <div className="bg-white rounded-lg shadow-md p-4">
                <h2 className="text-lg font-bold text-gray-800 mb-3">
                  Quick Actions
                </h2>
                {/* <div className="grid grid-cols-2 gap-2"> */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {quickActions.map((action) => {
                    const Icon = action.icon;
                    return (
                      <button
                        key={action.id}
                        onClick={() => navigate(action.link)}
                        className={`${action.color} cursor-pointer text-white rounded-lg p-3 hover:opacity-90  shadow-md`}
                      >
                        <Icon size={20} className="mb-1 mx-auto" />
                        <p className="text-xs font-semibold">{action.name}</p>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Student Monthly Attendance */}
            <div className="bg-white rounded-lg shadow-md p-4">
              <div className="flex items-center gap-2 mb-2">
                <TrendingUp className="text-blue-500" size={20} />
                <h2 className="text-lg font-bold text-gray-800">
                  Student Monthly Attendance (%)
                </h2>
              </div>
              <ResponsiveContainer width="100%" height={250}>
                <LineChart data={data.data.monthlyAttendance}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                  <XAxis
                    dataKey="month"
                    stroke="#6b7280"
                    style={{ fontSize: "12px" }}
                  />
                  <YAxis
                    stroke="#6b7280"
                    domain={[80, 100]}
                    style={{ fontSize: "12px" }}
                  />
                  <Tooltip content={<CustomTooltip />} />
                  <Line
                    type="monotone"
                    dataKey="attendance"
                    stroke="#3b82f6"
                    strokeWidth={3}
                    dot={{ fill: "#3b82f6", r: 4 }}
                    activeDot={{ r: 6 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Right Column - Secondary Info */}
          <div className="space-y-4 relative">
            {/* If staff analytics needed then this in mobile devices if not neede below one */}
            <div className="h-full flex pt-80 font-semibold text-lg justify-center absolute w-full rounded-lg backdrop-blur-md z-10 ">
              {/* <div className="hidden xl:flex absolute inset-0 items-center justify-center font-semibold text-lg backdrop-blur-md z-10 rounded-lg"> */}
              <div>Staff Analytics Coming Soon</div>
            </div>

            {/* Teacher Stats */}
            <div className="bg-white rounded-lg shadow-md p-4">
              <h2 className="text-lg font-bold text-gray-800 mb-3">
                Staff Overview
              </h2>
              <div className="space-y-3">
                <div className="flex items-center justify-between p-3 bg-orange-50 rounded-lg">
                  <div className="flex items-center gap-2">
                    <Users className="text-orange-500" size={20} />
                    <span className="text-sm font-medium text-gray-700">
                      Total Teachers
                    </span>
                  </div>
                  <span className="text-xl font-bold text-gray-800">
                    {totalTeachers}
                  </span>
                </div>
                <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
                  <div className="flex items-center gap-2">
                    <UserCheck className="text-green-500" size={20} />
                    <span className="text-sm font-medium text-gray-700">
                      Present Today
                    </span>
                  </div>
                  <span className="text-xl font-bold text-gray-800">
                    {todayTeacherAttendance}
                  </span>
                </div>
              </div>
            </div>

            {/* Teacher Monthly Attendance */}
            <div className="bg-white rounded-lg shadow-md p-4">
              <div className="flex items-center gap-2 mb-2">
                <Calendar className="text-orange-500" size={20} />
                <h2 className="text-lg font-bold text-gray-800">
                  Teacher Attendance (%)
                </h2>
              </div>
              <ResponsiveContainer width="100%" height={180}>
                <BarChart data={monthlyTeacherAttendance}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                  <XAxis
                    dataKey="month"
                    stroke="#6b7280"
                    style={{ fontSize: "11px" }}
                  />
                  <YAxis
                    stroke="#6b7280"
                    domain={[85, 100]}
                    style={{ fontSize: "11px" }}
                  />
                  <Tooltip content={<CustomTooltip />} />
                  <Bar
                    dataKey="attendance"
                    fill="#f97316"
                    radius={[6, 6, 0, 0]}
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>

            {/* Recent Notifications */}
            <div className="bg-white rounded-lg shadow-md p-4">
              <div className="flex items-center gap-2 mb-3">
                <Bell className="text-purple-500" size={20} />
                <h2 className="text-lg font-bold text-gray-800">
                  Recent Notifications
                </h2>
              </div>
              <div className="space-y-2 max-h-64 overflow-y-auto">
                {notifications.map((notif) => (
                  <div
                    key={notif.id}
                    className="flex items-start gap-2 p-2 rounded-lg hover:bg-gray-50 transition-colors cursor-pointer border border-gray-100"
                  >
                    <div className="bg-purple-100 p-1.5 rounded-lg mt-0.5 flex-shrink-0">
                      <Bell className="text-purple-500" size={12} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-xs font-semibold text-gray-800 truncate">
                        {notif.title}
                      </p>
                      <p className="text-xs text-gray-500 mt-0.5">
                        {notif.time}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
              <button className="w-full mt-3 py-1.5 text-xs text-purple-600 hover:text-purple-700 font-medium">
                View All Notifications →
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
