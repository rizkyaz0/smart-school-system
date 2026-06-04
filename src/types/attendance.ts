export type AttendanceStatus = 'present' | 'late' | 'absent' | 'excused';

export interface RfidScanEvent {
  id: string;
  rfidUid: string;
  studentName: string;
  className: string;
  timestamp: string;
  status: AttendanceStatus;
}

export interface AttendanceRecord {
  id: string;
  studentId: string;
  studentName: string;
  nisn: string;
  className: string;
  date: string;
  checkIn: string | null;
  checkOut: string | null;
  status: AttendanceStatus;
}

export interface AttendanceFilters {
  search: string;
  class: string;
  status: AttendanceStatus | '';
  dateFrom: string;
  dateTo: string;
  view: 'daily' | 'monthly';
}

export interface DailyAttendanceSummary {
  date: string;
  total: number;
  present: number;
  late: number;
  absent: number;
  excused: number;
  percentage: number;
}
