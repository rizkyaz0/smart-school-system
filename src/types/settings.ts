export type SettingSection = 'general' | 'academic' | 'notifications';

export interface GeneralSettings {
  schoolName: string;
  address: string;
  phone: string;
  email: string;
  website: string;
  academicYear: string;
  semester: string;
}

export interface AcademicSettings {
  passingGrade: number;
  maxStudentsPerClass: number;
  attendanceThreshold: number;
}

export interface NotificationSettings {
  emailNotifications: boolean;
  smsNotifications: boolean;
  pushNotifications: boolean;
  attendanceAlert: boolean;
  gradeAlert: boolean;
}

export interface AppSettings {
  general: GeneralSettings;
  academic: AcademicSettings;
  notifications: NotificationSettings;
}
