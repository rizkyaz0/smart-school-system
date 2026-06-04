import type { Student, StudentFilters, PaginatedResponse } from '../types/student';
import {
  apiFetchStudents,
  apiFetchStudentById,
  apiFetchStudentClasses,
  apiCreateStudent as apiCreateStudentFn,
  apiUpdateStudent as apiUpdateStudentFn,
  apiDeleteStudent as apiDeleteStudentFn,
  apiAssignRfid as apiAssignRfidFn,
  apiUpdateStudentStatus as apiUpdateStatusFn,
} from './api';

export async function fetchStudents(
  page: number, pageSize: number, filters: StudentFilters,
): Promise<PaginatedResponse<Student>> {
  return apiFetchStudents(page, pageSize, filters);
}

export async function fetchStudentById(id: string): Promise<Student | null> {
  return apiFetchStudentById(id);
}

export async function fetchStudentClasses(): Promise<string[]> {
  return apiFetchStudentClasses();
}

export async function assignRfid(studentId: string, rfidUid: string): Promise<boolean> {
  return apiAssignRfidFn(studentId, rfidUid);
}

export async function updateStudentStatus(studentId: string, status: Student['status']): Promise<boolean> {
  return apiUpdateStatusFn(studentId, status);
}

export async function createStudent(data: Omit<Student, 'id'>): Promise<Student> {
  return apiCreateStudentFn(data);
}

export async function updateStudent(id: string, data: Partial<Student>): Promise<Student | null> {
  return apiUpdateStudentFn(id, data);
}

export async function deleteStudent(id: string): Promise<boolean> {
  return apiDeleteStudentFn(id);
}
