import Students from "../pages/student/Students";
import AddStudent from "../pages/student/AddStudent";
import Teachers from "../pages/teacher/Teachers";
import AddTeacher from "../pages/teacher/AddTeacher";
import Dashboard from "../pages/dashboard/Dashboard";
import Parents from "../pages/student/Parents";
import Attendance from "../pages/attendance/Attendance";
import Academics from "../pages/performance/Academics";
import Physical from "../pages/performance/Physical";
import Behaviour from "../pages/performance/Behaviour";
import Homework from "../pages/homework/Homework";

import FeeDashboard from "../pages/fees/FeeDashboard";
import PendingFees from "../pages/fees/PendingFees";
import SendMessage from "../pages/communication/SendMessage";
import WhatsappAlerts from "../pages/communication/WhatsappAlerts";
import Notices from "../pages/notices/Notices";
import Event from "../pages/notices/Event";
import Reports from "../pages/reports/Reports";
import Settings from "../pages/settings/Settings";
import Exams from "../pages/exams/Exams";
import Results from "../pages/exams/Results";
import Classes from "../pages/student/Classes";
import ViewStudent from "../pages/student/ViewStudent";
import Subjects from "../pages/student/Subjects";
import Login from "../pages/auth/Login";
import Signup from "../pages/auth/Signup";

import TeacherSchedule from "../pages/teacher/TeacherSchedule";
import TeacherClasses from "../pages/teacher/TeacherClasses";
import MarkAttendance from "../pages/attendance/MarkAttendance";
import MonthlyAttendance from "../pages/attendance/MonthlyAttendance";

export const publicRoutes = {
  auth: {
    basePath: "", // Change from "/" to empty string!
    routes: [
      { path: "login", component: Login },
      { path: "signup", component: Signup },
    ],
  },
};

export const routeConfig = {
  dashboard: {
    basePath: "/",
    allowedRoles: ["admin", "student", "teacher"],
    routes: [{ path: "", component: Dashboard }],
  },

  students: {
    basePath: "/students",
    allowedRoles: ["admin"],
    routes: [
      { path: "", component: Students },
      { path: "add", component: AddStudent },
      { path: "parents", component: Parents },
      { path: "classes", component: Classes },
      { path: "details/:id", component: ViewStudent },
    ],
  },

  myclasses: {
    basePath: "/myclasses",
    allowedRoles: ["teacher"],
    routes: [
      { path: "", component: TeacherClasses },
      { path: "/schedule", component: TeacherSchedule },
    ],
  },

  teachers: {
    basePath: "/teachers",
    allowedRoles: ["admin"],
    routes: [
      { path: "", component: Teachers },
      { path: "add", component: AddTeacher },
      { path: "subjects/:classid", component: Subjects },
    ],
  },

  attendance: {
    basePath: "/attendance",
    allowedRoles: ["admin"],
    routes: [{ path: "", component: Attendance }],
  },
  markAttendance: {
    basePath: "/attendance/mark",
    allowedRoles: ["teacher"],
    routes: [{ path: "", component: MarkAttendance }],
  },
  attendanceRecords: {
    basePath: "/attendance/records",
    allowedRoles: ["teacher"],
    routes: [{ path: "", component: MonthlyAttendance }],
  },

  performance: {
    basePath: "/performance",
    allowedRoles: ["admin", "teacher"],
    routes: [
      { path: "academic", component: Academics },
      { path: "physical", component: Physical },
      { path: "behaviour", component: Behaviour },
    ],
  },

  homework: {
    basePath: "/homework",
    allowedRoles: ["admin", "teacher"],
    routes: [{ path: "", component: Homework }],
  },

  exams: {
    basePath: "/exams",
    allowedRoles: ["admin", "teacher"],
    routes: [
      { path: "", component: Exams },
      { path: "results", component: Results },
    ],
  },

  fees: {
    basePath: "/fees",
    allowedRoles: ["admin", "teacher"],
    routes: [
      { path: "", component: FeeDashboard },
      { path: "pending", component: PendingFees },
    ],
  },

  communication: {
    basePath: "/communication",
    allowedRoles: ["admin", "teacher"],
    routes: [
      { path: "send", component: SendMessage },
      { path: "whatsapp", component: WhatsappAlerts },
    ],
  },

  notices: {
    basePath: "/notices",
    allowedRoles: ["admin", "teacher"],
    routes: [
      { path: "", component: Notices },
      { path: "events", component: Event },
    ],
  },

  reports: {
    basePath: "/reports",
    allowedRoles: ["admin"],
    routes: [{ path: "", component: Reports }],
  },

  settings: {
    basePath: "/settings",
    allowedRoles: ["admin"],
    routes: [{ path: "", component: Settings }],
  },
};
