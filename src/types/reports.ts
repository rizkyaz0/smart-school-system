export type ReportType = 'attendance-summary' | 'student-performance' | 'teacher-report' | 'class-report';
export type ReportFormat = 'pdf' | 'csv' | 'excel';

export interface Report {
  id: string;
  type: ReportType;
  title: string;
  description: string;
  icon: string;
  lastGenerated?: string;
  format: ReportFormat;
}

export interface ReportFilters {
  type: ReportType | '';
  dateFrom: string;
  dateTo: string;
}
