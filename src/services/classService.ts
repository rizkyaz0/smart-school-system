import type { ClassItem, ClassFilters } from '../types/class';
import {
  apiFetchClasses,
  apiFetchClassById,
  apiFetchClassGrades,
  apiCreateClass as apiCreateClassFn,
  apiUpdateClass as apiUpdateClassFn,
  apiDeleteClass as apiDeleteClassFn,
} from './api';

export async function fetchClasses(page: number, pageSize: number, filters: ClassFilters) {
  return apiFetchClasses(page, pageSize, filters);
}

export async function fetchClassById(id: string) {
  return apiFetchClassById(id);
}

export async function fetchClassGrades() {
  return apiFetchClassGrades();
}

export async function createClass(data: Omit<ClassItem, 'id'>): Promise<ClassItem> {
  return apiCreateClassFn(data);
}

export async function updateClass(id: string, data: Partial<ClassItem>): Promise<ClassItem | null> {
  return apiUpdateClassFn(id, data);
}

export async function deleteClass(id: string): Promise<boolean> {
  return apiDeleteClassFn(id);
}
