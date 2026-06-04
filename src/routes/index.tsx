import { lazy, Suspense } from 'react';
import { Route, Routes } from 'react-router-dom';

const DashboardPage = lazy(() => import('../features/dashboard/DashboardPage'));
const StudentsPage = lazy(() => import('../features/students/StudentsPage'));
const StudentDetailPage = lazy(() => import('../features/students/StudentDetailPage'));
const TeachersPage = lazy(() => import('../features/teachers/TeachersPage'));
const TeacherDetailPage = lazy(() => import('../features/teachers/TeacherDetailPage'));
const ClassesPage = lazy(() => import('../features/classes/ClassesPage'));
const ClassDetailPage = lazy(() => import('../features/classes/ClassDetailPage'));
const CurriculumPage = lazy(() => import('../features/curriculum/CurriculumPage'));
const AttendancePage = lazy(() => import('../features/attendance/AttendancePage'));
const LiveAttendancePage = lazy(() => import('../features/attendance/LiveAttendancePage'));
const AttendanceHistoryPage = lazy(() => import('../features/attendance/AttendanceHistoryPage'));
const ReportsPage = lazy(() => import('../features/reports/ReportsPage'));
const SettingsPage = lazy(() => import('../features/settings/SettingsPage'));

export const AppRoutes = () => (
  <Suspense fallback={<div className="flex items-center justify-center py-24"><div className="h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent" /></div>}>
    <Routes>
      <Route path="/" element={<DashboardPage />} />
      <Route path="/students" element={<StudentsPage />} />
      <Route path="/students/:id" element={<StudentDetailPage />} />
      <Route path="/teachers" element={<TeachersPage />} />
      <Route path="/teachers/:id" element={<TeacherDetailPage />} />
      <Route path="/classes" element={<ClassesPage />} />
      <Route path="/classes/:id" element={<ClassDetailPage />} />
      <Route path="/curriculum" element={<CurriculumPage />} />
      <Route path="/attendance" element={<AttendancePage />} />
      <Route path="/attendance/live" element={<LiveAttendancePage />} />
      <Route path="/attendance/history" element={<AttendanceHistoryPage />} />
      <Route path="/reports" element={<ReportsPage />} />
      <Route path="/settings" element={<SettingsPage />} />
    </Routes>
  </Suspense>
);
