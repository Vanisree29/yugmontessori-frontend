import {
  BookOpen,
  Users,
  MessageSquare,
  UserCircle,
  ClipboardCheck,
  TrendingUp,
  BookMarked,
  FileCheck,
  Wallet,
  Bell,
  LayoutDashboard,
  Mail,
  Send,
  CalendarDays,
  Activity,
  Smile,
  GraduationCap,
  UserCheck,
  BarChart3,
  Settings,
  Calendar,
  Award,
  DollarSign,
  Receipt,
  Clock,
  ListChecks,
  Megaphone,
  UserPlus,
  BookOpenCheck,
  Baby,
  User,
} from "lucide-react";

// ==================== ADMIN MENU ====================
export const adminMenu = [
  {
    label: "Dashboard",
    icon: LayoutDashboard,
    link: "/",
    pageTitle: "Dashboard",
    subtitle: "Welcome back",
  },
  {
    label: "Students",
    icon: GraduationCap,
    children: [
      {
        label: "All Students",
        link: "/students",
        icon: User,
        pageTitle: "All Students",
        subtitle: "Manage and view all student records",
      },
      {
        label: "Parents",
        link: "/students/parents",
        icon: Users,
        pageTitle: "Parents",
        subtitle: "View and manage parent information",
      },
      {
        label: "Add Student",
        link: "/students/add",
        icon: UserPlus,
        pageTitle: "Student Registration",
        subtitle: "Complete all steps to register a student",
      },
      {
        label: "Classes & Sections",
        link: "/students/classes",
        icon: BookOpen,
        pageTitle: "Classes & Sections",
        subtitle: "Manage class structure and sections",
      },
    ],
  },
  {
    label: "Teachers",
    icon: UserCircle,
    children: [
      {
        label: "All Teachers",
        link: "/teachers",
        icon: Users,
        pageTitle: "All Teachers",
        subtitle: "View and manage teacher records",
      },
      {
        label: "Add Teacher",
        link: "/teachers/add",
        icon: UserPlus,
        pageTitle: "Add Teacher",
        subtitle: "Register a new teacher to the system",
      },
    ],
  },
  {
    label: "Attendance",
    icon: CalendarDays,
    link: "/attendance",
    pageTitle: "Attendance",
    subtitle: "Class Attendance",
  },
  // {
  //   label: "Performance",
  //   icon: TrendingUp,
  //   children: [
  //     {
  //       label: "Academic",
  //       link: "/performance/academic",
  //       icon: BookOpen,
  //       pageTitle: "Academic Performance",
  //       subtitle: "Monitor student academic progress",
  //     },
  //     {
  //       label: "Physical & Sports",
  //       link: "/performance/physical",
  //       icon: Activity,
  //       pageTitle: "Physical & Sports Performance",
  //       subtitle: "Track physical education and sports activities",
  //     },
  //     {
  //       label: "Behavior",
  //       link: "/performance/behavior",
  //       icon: Smile,
  //       pageTitle: "Behavior Records",
  //       subtitle: "Monitor and manage student behavior",
  //     },
  //   ],
  // },
  // {
  //   label: "Homework",
  //   icon: BookMarked,
  //   link: "/homework",
  //   pageTitle: "Homework Management",
  //   subtitle: "Oversee homework assignments across all classes",
  // },
  // {
  //   label: "Exams & Results",
  //   icon: FileCheck,
  //   children: [
  //     {
  //       label: "Manage Exams",
  //       link: "/exams",
  //       icon: Calendar,
  //       pageTitle: "Manage Exams",
  //       subtitle: "Create and schedule examinations",
  //     },
  //     {
  //       label: "View Results",
  //       link: "/exams/results",
  //       icon: Award,
  //       pageTitle: "Exam Results",
  //       subtitle: "View and analyze examination results",
  //     },
  //   ],
  // },
  // {
  //   label: "Fees",
  //   icon: Wallet,
  //   children: [
  //     {
  //       label: "Fee Dashboard",
  //       link: "/fees",
  //       icon: DollarSign,
  //       pageTitle: "Fee Dashboard",
  //       subtitle: "Overview of fee collection and pending payments",
  //     },
  //     {
  //       label: "Collect Payment",
  //       link: "/fees/collect",
  //       icon: Receipt,
  //       pageTitle: "Collect Payment",
  //       subtitle: "Process fee payments from students",
  //     },
  //     {
  //       label: "Pending Fees",
  //       link: "/fees/pending",
  //       icon: Clock,
  //       pageTitle: "Pending Fees",
  //       subtitle: "View and manage outstanding fee payments",
  //     },
  //   ],
  // },
  {
    label: "Communication",
    icon: MessageSquare,
    children: [
      {
        label: "Send Message",
        link: "/communication/send",
        icon: Send,
        pageTitle: "Send Message",
        subtitle: "Send messages to students, parents, or teachers",
      },
      // {
      //   label: "WhatsApp Alerts",
      //   link: "/communication/whatsapp",
      //   icon: Send,
      //   pageTitle: "WhatsApp Alerts",
      //   subtitle: "Send automated WhatsApp notifications",
      // },
      {
        label: "Message History",
        link: "/communication/history",
        icon: Clock,
        pageTitle: "Message History",
        subtitle: "View all sent and received messages",
      },
    ],
  },
  // {
  //   label: "Notices & Events",
  //   icon: Bell,
  //   children: [
  //     {
  //       label: "All Notices",
  //       link: "/notices",
  //       icon: Megaphone,
  //       pageTitle: "All Notices",
  //       subtitle: "Create and manage school notices",
  //     },
  //     {
  //       label: "Events",
  //       link: "/notices/events",
  //       icon: Calendar,
  //       pageTitle: "Events",
  //       subtitle: "Manage school events and activities",
  //     },
  //   ],
  // },
  // {
  //   label: "Reports",
  //   icon: BarChart3,
  //   link: "/reports",
  //   pageTitle: "Reports",
  //   subtitle: "Generate and view comprehensive school reports",
  // },
  {
    label: "Settings",
    icon: Settings,
    link: "/settings",
    pageTitle: "Settings",
    subtitle: "Configure school system settings",
  },
];

// ==================== TEACHER MENU ====================
export const teacherMenu = [
  {
    label: "Dashboard",
    icon: LayoutDashboard,
    link: "/",
    pageTitle: "Teacher Dashboard",
    subtitle: "Welcome back to your teaching portal",
  },
  {
    label: "My Classes",
    icon: BookOpen,
    link: "/myclasses",
    pageTitle: "Time Table",
    subtitle: "Check your time table",
    // children: [
    //   {
    //     label: "All Classes",
    //     link: "/myclasses",
    //     icon: Users,
    //     pageTitle: "My Classes",
    //     subtitle: "View all your assigned classes",
    //   },
    // {
    //   label: "Timetable",
    //   link: "/myclasses/schedule",
    //   icon: CalendarDays,
    //   pageTitle: "My Timetable",
    //   subtitle: "View your teaching schedule",
    // },
    // ],
  },
  {
    label: "Attendance",
    icon: ClipboardCheck,
    children: [
      {
        label: "Mark Attendance",
        link: "/attendance/mark",
        icon: UserCheck,
        pageTitle: "Mark Attendance",
        subtitle: "Record student attendance for your classes",
      },
      {
        label: "View Records",
        link: "/attendance/records",
        icon: CalendarDays,
        pageTitle: "Attendance Records",
        subtitle: "View attendance history for your classes",
      },
    ],
  },
  // {
  //   label: "Homework",
  //   icon: BookMarked,
  //   children: [
  //     {
  //       label: "Create Homework",
  //       link: "/homework/create",
  //       icon: BookOpenCheck,
  //       pageTitle: "Create Homework",
  //       subtitle: "Assign new homework to your students",
  //     },
  //     {
  //       label: "View All",
  //       link: "/homework",
  //       icon: ListChecks,
  //       pageTitle: "All Homework",
  //       subtitle: "View and manage all homework assignments",
  //     },
  //   ],
  // },
  // {
  //   label: "Exams & Marks",
  //   icon: FileCheck,
  //   children: [
  //     {
  //       label: "Add Marks",
  //       link: "/exams/marks",
  //       icon: Award,
  //       pageTitle: "Add Marks",
  //       subtitle: "Enter examination marks for students",
  //     },
  //     {
  //       label: "View Results",
  //       link: "/exams/results",
  //       icon: BarChart3,
  //       pageTitle: "Exam Results",
  //       subtitle: "View and analyze exam performance",
  //     },
  //   ],
  // },
  // {
  //   label: "Performance",
  //   icon: TrendingUp,
  //   children: [
  //     {
  //       label: "Academic",
  //       link: "/performance/academic",
  //       icon: BookOpen,
  //       pageTitle: "Academic Performance",
  //       subtitle: "Track student academic progress",
  //     },
  //     {
  //       label: "Physical",
  //       link: "/performance/physical",
  //       icon: Activity,
  //       pageTitle: "Physical Performance",
  //       subtitle: "Record physical education performance",
  //     },
  //     {
  //       label: "Behavior",
  //       link: "/performance/behavior",
  //       icon: Smile,
  //       pageTitle: "Behavior Records",
  //       subtitle: "Record and manage student behavior",
  //     },
  //   ],
  // },
  // {
  //   label: "Communication",
  //   icon: MessageSquare,
  //   children: [
  //     {
  //       label: "Messages",
  //       link: "/communication/messages",
  //       icon: Mail,
  //       pageTitle: "Messages",
  //       subtitle: "View and respond to messages",
  //     },
  //     {
  //       label: "Send Alert",
  //       link: "/communication/send",
  //       icon: Send,
  //       pageTitle: "Send Alert",
  //       subtitle: "Send notifications to students or parents",
  //     },
  //   ],
  // },
  {
    label: "Notices",
    icon: Bell,
    link: "/notices",
    pageTitle: "Notices",
    subtitle: "View school notices and announcements",
  },
];

// ==================== STUDENT MENU ====================
export const studentMenu = [
  {
    label: "Dashboard",
    icon: LayoutDashboard,
    link: "/",
    pageTitle: "Student Dashboard",
    subtitle: "Welcome to your student portal",
  },
  {
    label: "My Profile",
    icon: UserCircle,
    link: "/student/profile",
    pageTitle: "My Profile",
    subtitle: "View and update your personal information",
  },
  {
    label: "Attendance",
    icon: ClipboardCheck,
    children: [
      {
        label: "My Attendance",
        link: "/student/attendance",
        icon: CalendarDays,
        pageTitle: "My Attendance",
        subtitle: "View your attendance record",
      },
      {
        label: "Apply Leave",
        link: "/student/attendance/leave",
        icon: FileCheck,
        pageTitle: "Apply Leave",
        subtitle: "Submit a leave application",
      },
    ],
  },
  {
    label: "Homework",
    icon: BookMarked,
    children: [
      {
        label: "Pending",
        link: "/student/homework/pending",
        icon: Clock,
        pageTitle: "Pending Homework",
        subtitle: "View homework that needs to be completed",
      },
      {
        label: "All Homework",
        link: "/student/homework",
        icon: ListChecks,
        pageTitle: "All Homework",
        subtitle: "View all your homework assignments",
      },
    ],
  },
  {
    label: "Exams & Results",
    icon: FileCheck,
    children: [
      {
        label: "Exam Schedule",
        link: "/student/exams",
        icon: Calendar,
        pageTitle: "Exam Schedule",
        subtitle: "View your upcoming examinations",
      },
      {
        label: "My Results",
        link: "/student/exams/results",
        icon: Award,
        pageTitle: "My Results",
        subtitle: "View your examination results",
      },
    ],
  },
  {
    label: "Performance",
    icon: TrendingUp,
    children: [
      {
        label: "Academic",
        link: "/student/performance/academic",
        icon: BookOpen,
        pageTitle: "Academic Performance",
        subtitle: "Track your academic progress",
      },
      {
        label: "Physical",
        link: "/student/performance/physical",
        icon: Activity,
        pageTitle: "Physical Performance",
        subtitle: "View your physical education records",
      },
      {
        label: "Behavior",
        link: "/student/performance/behavior",
        icon: Smile,
        pageTitle: "Behavior Records",
        subtitle: "View your behavior feedback",
      },
    ],
  },
  {
    label: "Timetable",
    icon: CalendarDays,
    link: "/student/timetable",
    pageTitle: "My Timetable",
    subtitle: "View your class schedule",
  },
  {
    label: "Fees",
    icon: Wallet,
    link: "/student/fees",
    pageTitle: "Fee Information",
    subtitle: "View your fee status and payment history",
  },
  {
    label: "Notices",
    icon: Bell,
    link: "/student/notices",
    pageTitle: "Notices",
    subtitle: "View school notices and announcements",
  },
];

// ==================== PARENT MENU ====================
export const parentMenu = [
  {
    label: "Dashboard",
    icon: LayoutDashboard,
    link: "/",
    pageTitle: "Parent Dashboard",
    subtitle: "Welcome to your parent portal",
  },
  {
    label: "My Children",
    icon: Baby,
    link: "/parent/children",
    pageTitle: "My Children",
    subtitle: "View information about your children",
  },
  {
    label: "Attendance",
    icon: ClipboardCheck,
    children: [
      {
        label: "View Attendance",
        link: "/parent/attendance",
        icon: CalendarDays,
        pageTitle: "Child's Attendance",
        subtitle: "View your child's attendance record",
      },
      {
        label: "Apply Leave",
        link: "/parent/attendance/leave",
        icon: FileCheck,
        pageTitle: "Apply Leave",
        subtitle: "Submit a leave application for your child",
      },
    ],
  },
  {
    label: "Homework",
    icon: BookMarked,
    children: [
      {
        label: "Today's Homework",
        link: "/parent/homework/today",
        icon: Clock,
        pageTitle: "Today's Homework",
        subtitle: "View homework assigned today",
      },
      {
        label: "All Homework",
        link: "/parent/homework",
        icon: ListChecks,
        pageTitle: "All Homework",
        subtitle: "View all homework assignments",
      },
    ],
  },
  {
    label: "Exams & Results",
    icon: FileCheck,
    children: [
      {
        label: "Exam Schedule",
        link: "/parent/exams",
        icon: Calendar,
        pageTitle: "Exam Schedule",
        subtitle: "View upcoming examinations",
      },
      {
        label: "Results",
        link: "/parent/exams/results",
        icon: Award,
        pageTitle: "Exam Results",
        subtitle: "View your child's examination results",
      },
    ],
  },
  {
    label: "Performance",
    icon: TrendingUp,
    children: [
      {
        label: "Academic",
        link: "/parent/performance/academic",
        icon: BookOpen,
        pageTitle: "Academic Performance",
        subtitle: "Track your child's academic progress",
      },
      {
        label: "Physical",
        link: "/parent/performance/physical",
        icon: Activity,
        pageTitle: "Physical Performance",
        subtitle: "View physical education performance",
      },
      {
        label: "Behavior",
        link: "/parent/performance/behavior",
        icon: Smile,
        pageTitle: "Behavior Records",
        subtitle: "View your child's behavior feedback",
      },
    ],
  },
  {
    label: "Fees",
    icon: Wallet,
    children: [
      {
        label: "Fee Summary",
        link: "/parent/fees",
        icon: DollarSign,
        pageTitle: "Fee Summary",
        subtitle: "View fee status and payment history",
      },
      {
        label: "Pay Now",
        link: "/parent/fees/pay",
        icon: Receipt,
        pageTitle: "Pay Fees",
        subtitle: "Make a fee payment online",
      },
    ],
  },
  {
    label: "Communication",
    icon: MessageSquare,
    children: [
      {
        label: "Messages",
        link: "/parent/communication/messages",
        icon: Mail,
        pageTitle: "Messages",
        subtitle: "View and respond to messages",
      },
      {
        label: "Send Message",
        link: "/parent/communication/send",
        icon: Send,
        pageTitle: "Send Message",
        subtitle: "Send a message to teachers or administration",
      },
    ],
  },
  {
    label: "Notices",
    icon: Bell,
    link: "/parent/notices",
    pageTitle: "Notices",
    subtitle: "View school notices and announcements",
  },
];

// ==================== HELPER FUNCTION ====================
// Get menu based on user role
export const getMenuByRole = (role) => {
  const menus = {
    admin: adminMenu,
    teacher: teacherMenu,
    student: studentMenu,
    parent: parentMenu,
  };

  return menus[role?.toLowerCase()] || [];
};

// Export default for easy import
export default {
  adminMenu,
  teacherMenu,
  studentMenu,
  parentMenu,
  getMenuByRole,
};
