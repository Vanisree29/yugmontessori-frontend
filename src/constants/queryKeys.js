export const queryKeys = {
  me: ["me"],

  config: ["config"],

  classes: ["classes"],

  students: {
    all: ["students"],
    single: (id) => ["students", id],
  },

  teachers: {
    all: ["teachers"],
    single: (id) => ["teachers", id],
  },

  subjects: { class: (id) => ["subjects", id] },

  schedule: { class: (id) => ["schedule", id] },

  attendance: {
    class: (classId) => ["attendance", classId],
  },

  teacherClasses: {
    all: ["teacherclass"],
    single: (id) => ["teacherclass", id],
  },

  teacherFirstPeriod: ["teacherfirstperiod"],

  adminDashboard: ["admindashboard"],

  attendanceStats: ["attendanceStats"],
};
