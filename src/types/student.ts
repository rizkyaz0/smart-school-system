export type StudentStatus = 'active' | 'inactive' | 'graduated' | 'suspended';
export type StudentGender = 'male' | 'female';

export interface Student {
  id: string;
  nisn: string;
  name: string;
  gender: StudentGender;
  class: string;
  rfidUid: string;
  phone: string;
  parentName: string;
  status: StudentStatus;
  address: string;
  birthDate: string;
  birthPlace: string;
  enrollmentYear: number;
  photoUrl?: string;
}

export interface StudentFilters {
  search: string;
  class: string;
  gender: StudentGender | '';
  status: StudentStatus | '';
}

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
}
