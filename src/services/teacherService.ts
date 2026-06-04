import type { Teacher, TeacherFilters } from '../types/teacher';
import {
  apiFetchTeachers,
  apiFetchTeacherById,
  apiFetchTeacherSubjects,
  apiCreateTeacher as apiCreateTeacherFn,
  apiUpdateTeacher as apiUpdateTeacherFn,
  apiDeleteTeacher as apiDeleteTeacherFn,
} from './api';

export async function fetchTeachers(page: number, pageSize: number, filters: TeacherFilters) {
  return apiFetchTeachers(page, pageSize, filters);
}

export async function fetchTeacherById(id: string) {
  return apiFetchTeacherById(id);
}

export async function fetchTeacherSubjects() {
  return apiFetchTeacherSubjects();
}

export async function createTeacher(data: Omit<Teacher, 'id'>): Promise<Teacher> {
  return apiCreateTeacherFn(data);
}

export async function updateTeacher(id: string, data: Partial<Teacher>): Promise<Teacher | null> {
  return apiUpdateTeacherFn(id, data);
}

export async function deleteTeacher(id: string): Promise<boolean> {
  return apiDeleteTeacherFn(id);
}
