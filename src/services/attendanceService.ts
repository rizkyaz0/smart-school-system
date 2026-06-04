import type { AttendanceRecord, AttendanceFilters, DailyAttendanceSummary } from '../types/attendance';
import {
  apiFetchAttendanceHistory,
  apiFetchDailySummary,
  apiExportAttendance,
} from './api';

export async function fetchAttendanceHistory(
  page: number, pageSize: number, filters: AttendanceFilters,
): Promise<{ data: AttendanceRecord[]; total: number; totalPages: number }> {
  return apiFetchAttendanceHistory(page, pageSize, filters);
}

export async function fetchDailySummary(filters: AttendanceFilters): Promise<DailyAttendanceSummary[]> {
  return apiFetchDailySummary(filters);
}

export async function exportAttendance(format: 'csv' | 'excel') {
  return apiExportAttendance(format);
}
