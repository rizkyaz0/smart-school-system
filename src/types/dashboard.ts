export interface DashboardStats {
  totalStudents: number;
  totalTeachers: number;
  attendanceToday: number;
  lateStudents: number;
  totalClasses: number;
  activeClasses: number;
}

export interface WeeklyAttendance {
  day: string;
  present: number;
  absent: number;
  late: number;
}

export interface MonthlyAttendance {
  month: string;
  percentage: number;
}

export interface AttendanceTrend {
  week: string;
  rate: number;
}

export interface RfidActivity {
  id: number;
  student: string;
  rfid: string;
  time: string;
  status: 'on-time' | 'late';
  class: string;
}

export interface UpcomingClass {
  id: number;
  subject: string;
  teacher: string;
  room: string;
  time: string;
  class: string;
}

export interface Announcement {
  id: number;
  title: string;
  date: string;
  priority: 'high' | 'normal' | 'low';
  content: string;
}
