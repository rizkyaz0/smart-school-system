// API Client — Swap this file for real PHP backend in Phase 2.
// Every service imports from here so only this file needs changes.

import type { Student, StudentFilters, PaginatedResponse } from '../types/student';
import type { AttendanceRecord, AttendanceFilters, DailyAttendanceSummary } from '../types/attendance';
import type { Teacher, TeacherFilters } from '../types/teacher';
import type { ClassItem, ClassFilters, ClassDetail } from '../types/class';
import type { AppSettings } from '../types/settings';

// Network delay simulation — remove when backend is live
export const delay = (ms: number) => new Promise((r) => setTimeout(r, ms));

// ---------------------------------------------------------------------------
// Student API
// ---------------------------------------------------------------------------
export async function apiFetchStudents(
  page: number, pageSize: number, filters: StudentFilters,
): Promise<PaginatedResponse<Student>> {
  const { mockStudents } = await import('../mocks/students');
  await delay(400);
  let filtered = [...mockStudents];
  if (filters.search) {
    const q = filters.search.toLowerCase();
    filtered = filtered.filter((s) =>
      [s.name, s.nisn, s.id, s.rfidUid].some((f) => f.toLowerCase().includes(q)),
    );
  }
  if (filters.class) filtered = filtered.filter((s) => s.class === filters.class);
  if (filters.gender) filtered = filtered.filter((s) => s.gender === filters.gender);
  if (filters.status) filtered = filtered.filter((s) => s.status === filters.status);
  const total = filtered.length;
  const totalPages = Math.ceil(total / pageSize);
  const data = filtered.slice((page - 1) * pageSize, page * pageSize);
  return { data, total, page, pageSize, totalPages };
}

export async function apiFetchStudentById(id: string): Promise<Student | null> {
  const { mockStudents } = await import('../mocks/students');
  await delay(200);
  return mockStudents.find((s) => s.id === id) ?? null;
}

export async function apiCreateStudent(data: Omit<Student, 'id'>): Promise<Student> {
  const { mockStudents } = await import('../mocks/students');
  await delay(300);
  const newStudent: Student = {
    ...data,
    id: `STU-${String(mockStudents.length + 1).padStart(3, '0')}`,
  };
  mockStudents.push(newStudent);
  return newStudent;
}

export async function apiUpdateStudent(id: string, data: Partial<Student>): Promise<Student | null> {
  const { mockStudents } = await import('../mocks/students');
  await delay(200);
  const idx = mockStudents.findIndex((s) => s.id === id);
  if (idx === -1) return null;
  mockStudents[idx] = { ...mockStudents[idx], ...data };
  return mockStudents[idx];
}

export async function apiDeleteStudent(id: string): Promise<boolean> {
  const { mockStudents } = await import('../mocks/students');
  await delay(200);
  const idx = mockStudents.findIndex((s) => s.id === id);
  if (idx === -1) return false;
  mockStudents.splice(idx, 1);
  return true;
}

export async function apiFetchStudentClasses(): Promise<string[]> {
  const { studentClasses } = await import('../mocks/students');
  await delay(100);
  return studentClasses;
}

export async function apiAssignRfid(studentId: string, rfidUid: string): Promise<boolean> {
  const { mockStudents } = await import('../mocks/students');
  await delay(300);
  const student = mockStudents.find((s) => s.id === studentId);
  if (!student) return false;
  student.rfidUid = rfidUid;
  return true;
}

export async function apiUpdateStudentStatus(studentId: string, status: Student['status']): Promise<boolean> {
  const { mockStudents } = await import('../mocks/students');
  await delay(200);
  const student = mockStudents.find((s) => s.id === studentId);
  if (!student) return false;
  student.status = status;
  return true;
}

// ---------------------------------------------------------------------------
// Attendance API
// ---------------------------------------------------------------------------
export async function apiFetchAttendanceHistory(
  page: number, pageSize: number, filters: AttendanceFilters,
): Promise<{ data: AttendanceRecord[]; total: number; totalPages: number }> {
  const { mockHistoryRecords } = await import('../mocks/attendance');
  await delay(350);
  let filtered = [...mockHistoryRecords];
  if (filters.search) {
    const q = filters.search.toLowerCase();
    filtered = filtered.filter((r) =>
      [r.studentName, r.nisn, r.studentId].some((f) => f.toLowerCase().includes(q)),
    );
  }
  if (filters.class) filtered = filtered.filter((r) => r.className === filters.class);
  if (filters.status) filtered = filtered.filter((r) => r.status === filters.status);
  if (filters.dateFrom) filtered = filtered.filter((r) => r.date >= filters.dateFrom);
  if (filters.dateTo) filtered = filtered.filter((r) => r.date <= filters.dateTo);
  const total = filtered.length;
  const totalPages = Math.ceil(total / pageSize);
  const data = filtered.slice((page - 1) * pageSize, page * pageSize);
  return { data, total, totalPages };
}

export async function apiFetchDailySummary(filters: AttendanceFilters): Promise<DailyAttendanceSummary[]> {
  const { mockHistoryRecords, generateDailySummary } = await import('../mocks/attendance');
  await delay(300);
  let filtered = [...mockHistoryRecords];
  if (filters.class) filtered = filtered.filter((r) => r.className === filters.class);
  if (filters.dateFrom) filtered = filtered.filter((r) => r.date >= filters.dateFrom);
  if (filters.dateTo) filtered = filtered.filter((r) => r.date <= filters.dateTo);
  return generateDailySummary(filtered);
}

export async function apiExportAttendance(format: 'csv' | 'excel') {
  const { mockHistoryRecords } = await import('../mocks/attendance');
  await delay(500);
  const blob = new Blob([JSON.stringify(mockHistoryRecords.slice(0, 10))], { type: 'text/csv' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `attendance-export-${new Date().toISOString().split('T')[0]}.${format === 'csv' ? 'csv' : 'xlsx'}`;
  a.click();
  URL.revokeObjectURL(url);
}

// ---------------------------------------------------------------------------
// Teacher API
// ---------------------------------------------------------------------------
export async function apiFetchTeachers(
  page: number, pageSize: number, filters: TeacherFilters,
): Promise<{ data: Teacher[]; total: number; totalPages: number }> {
  const { mockTeachers } = await import('../mocks/teachers');
  await delay(350);
  let filtered = [...mockTeachers];
  if (filters.search) {
    const q = filters.search.toLowerCase();
    filtered = filtered.filter((t) =>
      [t.name, t.nip, t.subject, t.email].some((f) => f.toLowerCase().includes(q)),
    );
  }
  if (filters.subject) filtered = filtered.filter((t) => t.subject === filters.subject);
  if (filters.status) filtered = filtered.filter((t) => t.status === filters.status);
  const total = filtered.length;
  const totalPages = Math.ceil(total / pageSize);
  const data = filtered.slice((page - 1) * pageSize, page * pageSize);
  return { data, total, totalPages };
}

export async function apiFetchTeacherById(id: string): Promise<Teacher | null> {
  const { mockTeachers } = await import('../mocks/teachers');
  await delay(200);
  return mockTeachers.find((t) => t.id === id) ?? null;
}

export async function apiFetchTeacherSubjects(): Promise<string[]> {
  const { teacherSubjects } = await import('../mocks/teachers');
  await delay(100);
  return teacherSubjects;
}

export async function apiCreateTeacher(data: Omit<Teacher, 'id'>): Promise<Teacher> {
  const { mockTeachers } = await import('../mocks/teachers');
  await delay(300);
  const newTeacher: Teacher = {
    ...data,
    id: `TCH-${String(mockTeachers.length + 1).padStart(3, '0')}`,
  };
  mockTeachers.push(newTeacher);
  return newTeacher;
}

export async function apiUpdateTeacher(id: string, data: Partial<Teacher>): Promise<Teacher | null> {
  const { mockTeachers } = await import('../mocks/teachers');
  await delay(200);
  const idx = mockTeachers.findIndex((t) => t.id === id);
  if (idx === -1) return null;
  mockTeachers[idx] = { ...mockTeachers[idx], ...data };
  return mockTeachers[idx];
}

export async function apiDeleteTeacher(id: string): Promise<boolean> {
  const { mockTeachers } = await import('../mocks/teachers');
  await delay(200);
  const idx = mockTeachers.findIndex((t) => t.id === id);
  if (idx === -1) return false;
  mockTeachers.splice(idx, 1);
  return true;
}

// ---------------------------------------------------------------------------
// Class API
// ---------------------------------------------------------------------------
export async function apiFetchClasses(
  page: number, pageSize: number, filters: ClassFilters,
): Promise<{ data: ClassItem[]; total: number; totalPages: number }> {
  const { mockClasses } = await import('../mocks/classes');
  await delay(300);
  let filtered = [...mockClasses];
  if (filters.search) {
    const q = filters.search.toLowerCase();
    filtered = filtered.filter((c) =>
      [c.name, c.homeroomTeacher, c.room].some((f) => f.toLowerCase().includes(q)),
    );
  }
  if (filters.grade) filtered = filtered.filter((c) => c.grade === filters.grade);
  if (filters.status) filtered = filtered.filter((c) => c.status === filters.status);
  const total = filtered.length;
  const totalPages = Math.ceil(total / pageSize);
  const data = filtered.slice((page - 1) * pageSize, page * pageSize);
  return { data, total, totalPages };
}

export async function apiFetchClassById(id: string): Promise<ClassDetail | null> {
  const { generateClassDetail } = await import('../mocks/classes');
  await delay(200);
  return generateClassDetail(id);
}

export async function apiFetchClassGrades(): Promise<string[]> {
  const { classGrades } = await import('../mocks/classes');
  await delay(100);
  return classGrades;
}

export async function apiCreateClass(data: Omit<ClassItem, 'id'>): Promise<ClassItem> {
  const { mockClasses } = await import('../mocks/classes');
  await delay(300);
  const newClass: ClassItem = {
    ...data,
    id: `CLS-${String(mockClasses.length + 1).padStart(3, '0')}`,
  };
  mockClasses.push(newClass);
  return newClass;
}

export async function apiUpdateClass(id: string, data: Partial<ClassItem>): Promise<ClassItem | null> {
  const { mockClasses } = await import('../mocks/classes');
  await delay(200);
  const idx = mockClasses.findIndex((c) => c.id === id);
  if (idx === -1) return null;
  mockClasses[idx] = { ...mockClasses[idx], ...data };
  return mockClasses[idx];
}

export async function apiDeleteClass(id: string): Promise<boolean> {
  const { mockClasses } = await import('../mocks/classes');
  await delay(200);
  const idx = mockClasses.findIndex((c) => c.id === id);
  if (idx === -1) return false;
  mockClasses.splice(idx, 1);
  return true;
}

// ---------------------------------------------------------------------------
// Curriculum API
// ---------------------------------------------------------------------------
export async function apiFetchCurriculum(): Promise<any[]> {
  const { mockSubjects } = await import('../mocks/curriculum');
  await delay(200);
  return [...mockSubjects];
}

export async function apiCreateCurriculumItem(data: any): Promise<any> {
  const { mockSubjects } = await import('../mocks/curriculum');
  await delay(300);
  const newItem = {
    ...data,
    id: `CUR-${String(mockSubjects.length + 1).padStart(3, '0')}`,
  };
  mockSubjects.push(newItem);
  return newItem;
}

export async function apiUpdateCurriculumItem(id: string, data: any): Promise<any | null> {
  const { mockSubjects } = await import('../mocks/curriculum');
  await delay(200);
  const idx = mockSubjects.findIndex((c) => c.id === id);
  if (idx === -1) return null;
  mockSubjects[idx] = { ...mockSubjects[idx], ...data };
  return mockSubjects[idx];
}

export async function apiDeleteCurriculumItem(id: string): Promise<boolean> {
  const { mockSubjects } = await import('../mocks/curriculum');
  await delay(200);
  const idx = mockSubjects.findIndex((c) => c.id === id);
  if (idx === -1) return false;
  mockSubjects.splice(idx, 1);
  return true;
}

// ---------------------------------------------------------------------------
// Settings API
// ---------------------------------------------------------------------------
export async function apiFetchSettings(): Promise<AppSettings> {
  const { mockSettings } = await import('../mocks/settings');
  await delay(200);
  return { ...mockSettings };
}

export async function apiUpdateSettings(_settings: AppSettings): Promise<boolean> {
  await delay(300);
  return true;
}
