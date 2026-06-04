export type ClassStatus = 'active' | 'inactive' | 'archived';

export interface ClassItem {
  id: string;
  name: string;
  grade: string;
  homeroomTeacher: string;
  homeroomTeacherId: string;
  totalStudents: number;
  totalSubjects: number;
  status: ClassStatus;
  room: string;
  shift: string;
}

export interface ClassFilters {
  search: string;
  grade: string;
  status: ClassStatus | '';
}

export interface ClassDetail extends ClassItem {
  studentList: { id: string; name: string; nisn: string }[];
  subjectList: { name: string; teacher: string; teacherId: string; hoursPerWeek: number }[];
}
