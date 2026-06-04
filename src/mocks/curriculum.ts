import type { Subject, AcademicYear } from '../types/curriculum';

export const mockAcademicYears: AcademicYear[] = [
  { id: 'AY1', year: '2025/2026', isActive: true, semester: 'genap' },
  { id: 'AY2', year: '2025/2026', isActive: false, semester: 'ganjil' },
  { id: 'AY3', year: '2024/2025', isActive: false, semester: 'genap' },
];

const subjectDefs = [
  { code: 'MATH', name: 'Mathematics' },
  { code: 'PHYS', name: 'Physics' },
  { code: 'CHEM', name: 'Chemistry' },
  { code: 'BIO', name: 'Biology' },
  { code: 'ENG', name: 'English' },
  { code: 'IND', name: 'Indonesian' },
  { code: 'HIST', name: 'History' },
  { code: 'GEO', name: 'Geography' },
  { code: 'PE', name: 'Physical Education' },
  { code: 'ARTS', name: 'Arts' },
];

const teacherMap: Record<string, { teacher: string; teacherId: string }> = {
  Mathematics: { teacher: 'Dr. Ahmad Fauzi', teacherId: 'T001' },
  Physics: { teacher: 'Siti Rahmawati, S.Pd.', teacherId: 'T002' },
  Chemistry: { teacher: 'Bambang Supriyadi, S.Pd.', teacherId: 'T003' },
  Biology: { teacher: 'Hendra Gunawan, S.Pd.', teacherId: 'T005' },
  English: { teacher: 'Dewi Sartika, M.Pd.', teacherId: 'T004' },
  Indonesian: { teacher: 'Fitri Handayani, M.Pd.', teacherId: 'T006' },
  History: { teacher: 'Agus Wijaya, S.Pd.', teacherId: 'T007' },
  Geography: { teacher: 'Rina Marlina, S.Pd.', teacherId: 'T008' },
  'Physical Education': { teacher: 'Adi Nugroho, S.Pd.', teacherId: 'T019' },
  Arts: { teacher: 'Sri Wahyuni, S.Pd.', teacherId: 'T020' },
};

const grades = ['10', '11', '12'];

export const mockSubjects: Subject[] = subjectDefs.flatMap((subj) =>
  grades.flatMap((grade) => [
    {
      id: `${subj.code}-${grade}-1`,
      code: subj.code,
      name: subj.name,
      ...teacherMap[subj.name],
      grade,
      semester: 'ganjil' as const,
      hoursPerWeek: grade === '12' ? 4 : 3,
      academicYear: '2025/2026',
    },
    {
      id: `${subj.code}-${grade}-2`,
      code: subj.code,
      name: subj.name,
      ...teacherMap[subj.name],
      grade,
      semester: 'genap' as const,
      hoursPerWeek: grade === '12' ? 4 : 3,
      academicYear: '2025/2026',
    },
  ]),
);
