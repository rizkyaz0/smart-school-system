export type TeacherStatus = 'active' | 'inactive' | 'on-leave';
export type TeacherGender = 'male' | 'female';

export interface Teacher {
  id: string;
  nip: string;
  name: string;
  gender: TeacherGender;
  subject: string;
  phone: string;
  email: string;
  address: string;
  status: TeacherStatus;
  className: string;
  joinDate: string;
  birthDate: string;
  photoUrl?: string;
}

export interface TeacherFilters {
  search: string;
  subject: string;
  status: TeacherStatus | '';
}
