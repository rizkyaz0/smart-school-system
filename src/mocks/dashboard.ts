export const dashboardStats = {
  totalStudents: 1234,
  totalTeachers: 89,
  attendanceToday: 87.5, // percentage
  lateStudents: 23,
  totalClasses: 48,
  activeClasses: 42,
};

export const weeklyAttendanceData = [
  { day: 'Mon', present: 450, absent: 50, late: 15 },
  { day: 'Tue', present: 465, absent: 35, late: 12 },
  { day: 'Wed', present: 445, absent: 55, late: 18 },
  { day: 'Thu', present: 470, absent: 30, late: 10 },
  { day: 'Fri', present: 420, absent: 80, late: 25 },
  { day: 'Sat', present: 200, absent: 50, late: 5 },
];

export const monthlyAttendanceData = [
  { month: 'Jan', percentage: 92 },
  { month: 'Feb', percentage: 88 },
  { month: 'Mar', percentage: 95 },
  { month: 'Apr', percentage: 90 },
  { month: 'May', percentage: 87 },
  { month: 'Jun', percentage: 93 },
  { month: 'Jul', percentage: 85 },
  { month: 'Aug', percentage: 91 },
  { month: 'Sep', percentage: 94 },
  { month: 'Oct', percentage: 89 },
  { month: 'Nov', percentage: 92 },
  { month: 'Dec', percentage: 96 },
];

export const attendanceTrendData = [
  { week: 'W1', rate: 88 },
  { week: 'W2', rate: 91 },
  { week: 'W3', rate: 85 },
  { week: 'W4', rate: 93 },
  { week: 'W5', rate: 90 },
  { week: 'W6', rate: 87 },
  { week: 'W7', rate: 92 },
  { week: 'W8', rate: 89 },
  { week: 'W9', rate: 94 },
  { week: 'W10', rate: 91 },
  { week: 'W11', rate: 88 },
  { week: 'W12', rate: 95 },
];

import type { RfidActivity, UpcomingClass, Announcement } from '../types/dashboard';

export const recentRfidActivity: RfidActivity[] = [
  { id: 1, student: 'Alice Johnson', rfid: 'A1B2C3D4', time: '07:15 AM', status: 'on-time', class: '10A' },
  { id: 2, student: 'Bob Smith', rfid: 'E5F6G7H8', time: '07:22 AM', status: 'on-time', class: '10B' },
  { id: 3, student: 'Charlie Brown', rfid: 'I9J0K1L2', time: '07:35 AM', status: 'late', class: '11A' },
  { id: 4, student: 'Diana Prince', rfid: 'M3N4O5P6', time: '07:10 AM', status: 'on-time', class: '12A' },
  { id: 5, student: 'Evan Wright', rfid: 'Q7R8S9T0', time: '07:45 AM', status: 'late', class: '11B' },
  { id: 6, student: 'Fiona Green', rfid: 'U1V2W3X4', time: '07:18 AM', status: 'on-time', class: '10A' },
];

export const upcomingClasses: UpcomingClass[] = [
  { id: 1, subject: 'Mathematics', teacher: 'Mr. Smith', room: 'Room 201', time: '08:00 - 09:30', class: '10A' },
  { id: 2, subject: 'Physics', teacher: 'Ms. Jones', room: 'Lab 101', time: '09:45 - 11:15', class: '11B' },
  { id: 3, subject: 'English Literature', teacher: 'Mrs. Davis', room: 'Room 305', time: '11:30 - 13:00', class: '12A' },
  { id: 4, subject: 'Chemistry', teacher: 'Dr. Wilson', room: 'Lab 202', time: '14:00 - 15:30', class: '10B' },
];

export const schoolAnnouncements: Announcement[] = [
  { id: 1, title: 'Final Exam Schedule Published', date: '2026-05-24', priority: 'high', content: 'The final exam schedule for all classes has been published. Please check the curriculum section for details.' },
  { id: 2, title: 'Science Fair Next Week', date: '2026-05-22', priority: 'normal', content: 'Annual Science Fair will be held on June 1st. All students are encouraged to participate.' },
  { id: 3, title: 'Parent-Teacher Meeting', date: '2026-05-20', priority: 'normal', content: 'Parent-teacher meetings are scheduled for June 5th. Please confirm your attendance.' },
  { id: 4, title: 'Holiday Notice', date: '2026-05-18', priority: 'low', content: 'School will be closed on June 2nd for National Holiday.' },
];
