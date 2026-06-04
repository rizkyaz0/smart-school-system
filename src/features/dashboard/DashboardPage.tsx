import { CalendarRange } from 'lucide-react';
import { format, parseISO, isValid } from 'date-fns';
import { motion } from 'framer-motion';
import { staggerContainer, slideUp } from '../../utils/animations';
import { PageHeader } from '../../components/ui/page-header';
import { Badge } from '../../components/ui/badge';
import { useAppStore } from '../../store';
import TotalStudentsCard from './cards/TotalStudentsCard';
import TotalTeachersCard from './cards/TotalTeachersCard';
import AttendanceTodayCard from './cards/AttendanceTodayCard';
import LateStudentsCard from './cards/LateStudentsCard';
import MonthlyAttendanceChart from './charts/MonthlyAttendanceChart';
import WeeklyAttendanceChart from './charts/WeeklyAttendanceChart';
import AttendanceTrendChart from './charts/AttendanceTrendChart';
import RecentRfidActivity from './widgets/RecentRfidActivity';
import UpcomingClasses from './widgets/UpcomingClasses';
import SchoolAnnouncements from './widgets/SchoolAnnouncements';
import {
  dashboardStats,
  monthlyAttendanceData,
  weeklyAttendanceData,
  attendanceTrendData,
  recentRfidActivity,
  upcomingClasses,
  schoolAnnouncements,
} from '../../mocks/dashboard';

function fmt(iso: string) {
  const d = parseISO(iso);
  return isValid(d) ? format(d, 'd MMM yyyy') : iso;
}

export default function DashboardPage() {
  const periodFrom = useAppStore((s) => s.periodFrom);
  const periodTo = useAppStore((s) => s.periodTo);

  return (
    <div className="space-y-6">
      <PageHeader
        title="Dashboard Overview"
        description="Welcome back! Here is what's happening at your school today."
      >
        <Badge variant="neutral" className="gap-1.5 px-3 py-1.5 text-xs font-medium">
          <CalendarRange className="h-3.5 w-3.5" />
          {fmt(periodFrom)} – {fmt(periodTo)}
        </Badge>
      </PageHeader>

      {/* Stat cards row */}
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        animate="visible"
        className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4"
      >
        <motion.div variants={slideUp}><TotalStudentsCard total={dashboardStats.totalStudents} /></motion.div>
        <motion.div variants={slideUp}><TotalTeachersCard total={dashboardStats.totalTeachers} /></motion.div>
        <motion.div variants={slideUp}><AttendanceTodayCard percentage={dashboardStats.attendanceToday} /></motion.div>
        <motion.div variants={slideUp}><LateStudentsCard total={dashboardStats.lateStudents} /></motion.div>
      </motion.div>

      {/* Balanced two-column content */}
      <div className="grid gap-6 lg:grid-cols-2">
        <div className="space-y-6">
          <MonthlyAttendanceChart data={monthlyAttendanceData} />
          <WeeklyAttendanceChart data={weeklyAttendanceData} />
          <UpcomingClasses data={upcomingClasses} />
        </div>

        <div className="space-y-6">
          <AttendanceTrendChart data={attendanceTrendData} />
          <RecentRfidActivity data={recentRfidActivity} />
          <SchoolAnnouncements data={schoolAnnouncements} />
        </div>
      </div>
    </div>
  );
}
