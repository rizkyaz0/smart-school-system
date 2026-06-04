import type { ClassItem, ClassDetail } from '../types/class';

export const mockClasses: ClassItem[] = [
  { id: 'C001', name: '10A', grade: '10', homeroomTeacher: 'Dr. Ahmad Fauzi', homeroomTeacherId: 'T001', totalStudents: 32, totalSubjects: 10, status: 'active', room: 'Room 101', shift: 'Morning' },
  { id: 'C002', name: '10B', grade: '10', homeroomTeacher: 'Hendra Gunawan, S.Pd.', homeroomTeacherId: 'T005', totalStudents: 30, totalSubjects: 10, status: 'active', room: 'Room 102', shift: 'Morning' },
  { id: 'C003', name: '10C', grade: '10', homeroomTeacher: 'Ratri Kusuma Wardani, M.Pd.', homeroomTeacherId: 'T018', totalStudents: 28, totalSubjects: 10, status: 'active', room: 'Room 103', shift: 'Morning' },
  { id: 'C004', name: '10D', grade: '10', homeroomTeacher: '-', homeroomTeacherId: '', totalStudents: 31, totalSubjects: 10, status: 'active', room: 'Room 104', shift: 'Morning' },
  { id: 'C005', name: '10E', grade: '10', homeroomTeacher: '-', homeroomTeacherId: '', totalStudents: 29, totalSubjects: 10, status: 'active', room: 'Room 105', shift: 'Afternoon' },
  { id: 'C006', name: '10F', grade: '10', homeroomTeacher: '-', homeroomTeacherId: '', totalStudents: 27, totalSubjects: 10, status: 'inactive', room: 'Room 106', shift: 'Afternoon' },
  { id: 'C007', name: '11A', grade: '11', homeroomTeacher: 'Fitri Handayani, M.Pd.', homeroomTeacherId: 'T006', totalStudents: 33, totalSubjects: 10, status: 'active', room: 'Room 201', shift: 'Morning' },
  { id: 'C008', name: '11B', grade: '11', homeroomTeacher: 'Siti Rahmawati, S.Pd.', homeroomTeacherId: 'T002', totalStudents: 31, totalSubjects: 10, status: 'active', room: 'Room 202', shift: 'Morning' },
  { id: 'C009', name: '11C', grade: '11', homeroomTeacher: '-', homeroomTeacherId: '', totalStudents: 30, totalSubjects: 10, status: 'active', room: 'Room 203', shift: 'Morning' },
  { id: 'C010', name: '12A', grade: '12', homeroomTeacher: 'Bambang Supriyadi, S.Pd.', homeroomTeacherId: 'T003', totalStudents: 35, totalSubjects: 10, status: 'active', room: 'Room 301', shift: 'Morning' },
  { id: 'C011', name: '12B', grade: '12', homeroomTeacher: 'Prof. Dr. Haryanto, M.Sc.', homeroomTeacherId: 'T009', totalStudents: 34, totalSubjects: 10, status: 'active', room: 'Room 302', shift: 'Morning' },
  { id: 'C012', name: '12C', grade: '12', homeroomTeacher: '-', homeroomTeacherId: '', totalStudents: 32, totalSubjects: 10, status: 'active', room: 'Room 303', shift: 'Morning' },
];

const studentNames = [
  'Adi Pratama', 'Bella Safitri', 'Citra Dewi', 'Dimas Ardiansyah', 'Eka Putri',
  'Fajar Ramadhan', 'Gita Permata', 'Hendra Kurniawan', 'Indah Lestari', 'Joko Susilo',
  'Kartika Sari', 'Lukman Hakim', 'Mega Utami', 'Novi Andriani', 'Oki Hermawan',
  'Putri Ayu', 'Rizky Fauzan', 'Sari Dewanti', 'Teguh Prasetyo', 'Umi Kalsum',
  'Vina Amalia', 'Wahyu Hidayat', 'Xena Olivia', 'Yoga Pratama', 'Zara Amelia',
  'Arief Budiman', 'Dian Permata', 'Edo Prasetyo', 'Fitria Ningsih', 'Gilang Maulana',
  'Hana Safira', 'Irfan Maulana', 'Jihan Fadhilah', 'Kevin Sanjaya',
];

export function generateClassDetail(id: string): ClassDetail | null {
  const base = mockClasses.find((c) => c.id === id);
  if (!base) return null;

  const shuffled = [...studentNames].sort(() => Math.random() - 0.5).slice(0, base.totalStudents);
  const studentList = shuffled.map((name, i) => ({
    id: `S${String(i + 1).padStart(3, '0')}`,
    name,
    nisn: `${Math.floor(1000000000 + Math.random() * 9000000000)}`,
  }));

  const subjectNames = ['Mathematics', 'Physics', 'Chemistry', 'Biology', 'English', 'Indonesian', 'History', 'Geography', 'Physical Education', 'Arts'];
  const teachers = ['Dr. Ahmad Fauzi', 'Siti Rahmawati, S.Pd.', 'Bambang Supriyadi, S.Pd.', 'Dewi Sartika, M.Pd.', 'Hendra Gunawan, S.Pd.', 'Fitri Handayani, M.Pd.', 'Agus Wijaya, S.Pd.', 'Rina Marlina, S.Pd.', 'Adi Nugroho, S.Pd.', 'Sri Wahyuni, S.Pd.'];
  const teacherIds = ['T001', 'T002', 'T003', 'T004', 'T005', 'T006', 'T007', 'T008', 'T019', 'T020'];

  const subjectList = subjectNames.map((name, i) => ({
    name,
    teacher: teachers[i],
    teacherId: teacherIds[i],
    hoursPerWeek: Math.floor(Math.random() * 3) + 3,
  }));

  return { ...base, studentList, subjectList };
}

export const classGrades = ['10', '11', '12'];
