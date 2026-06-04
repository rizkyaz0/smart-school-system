export interface Subject {
  id: string;
  code: string;
  name: string;
  teacher: string;
  teacherId: string;
  grade: string;
  semester: 'ganjil' | 'genap';
  hoursPerWeek: number;
  academicYear: string;
}

export interface AcademicYear {
  id: string;
  year: string;
  isActive: boolean;
  semester: 'ganjil' | 'genap';
}

export interface CurriculumFilters {
  academicYear: string;
  semester: string;
  grade: string;
}
