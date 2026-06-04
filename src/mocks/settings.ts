import type { AppSettings } from '../types/settings';

export const mockSettings: AppSettings = {
  general: {
    schoolName: 'Smart School',
    address: 'Jl. Pendidikan No. 1, Jakarta',
    phone: '021-12345678',
    email: 'info@smart-school.sch.id',
    website: 'https://smart-school.sch.id',
    academicYear: '2025/2026',
    semester: 'Genap',
  },
  academic: {
    passingGrade: 75,
    maxStudentsPerClass: 36,
    attendanceThreshold: 90,
  },
  notifications: {
    emailNotifications: true,
    smsNotifications: false,
    pushNotifications: true,
    attendanceAlert: true,
    gradeAlert: true,
  },
};
