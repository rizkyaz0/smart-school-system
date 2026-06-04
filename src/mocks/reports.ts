import type { Report } from '../types/reports';

export const mockReports: Report[] = [
  {
    id: 'RPT01',
    type: 'attendance-summary',
    title: 'Attendance Summary',
    description: 'Comprehensive attendance report for all students, including present, late, absent, and excused statistics.',
    icon: 'ClipboardCheck',
    lastGenerated: '2026-05-24',
    format: 'excel',
  },
  {
    id: 'RPT02',
    type: 'student-performance',
    title: 'Student Performance',
    description: 'Academic performance report with grades, rankings, and progress tracking per student.',
    icon: 'TrendingUp',
    lastGenerated: '2026-05-20',
    format: 'pdf',
  },
  {
    id: 'RPT03',
    type: 'teacher-report',
    title: 'Teacher Report',
    description: 'Teacher activity report including teaching hours, class assignments, and attendance.',
    icon: 'GraduationCap',
    format: 'csv',
  },
  {
    id: 'RPT04',
    type: 'class-report',
    title: 'Class Report',
    description: 'Per-class summary with student counts, attendance rates, and subject performance.',
    icon: 'Building2',
    format: 'excel',
  },
];
