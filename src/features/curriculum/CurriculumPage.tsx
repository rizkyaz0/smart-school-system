import { motion } from 'framer-motion';
import { PageHeader } from '../../components/ui/page-header';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/card';
import { Badge } from '../../components/ui/badge';
import { BookOpen, CalendarDays, GraduationCap, Layers, Clock } from 'lucide-react';
import { cardHover } from '../../utils/animations';

interface Subject {
  id: string;
  name: string;
  code: string;
  teacher: string;
  grade: string;
  hoursPerWeek: number;
  semester: string;
}

interface AcademicYear {
  year: string;
  semester: string;
  status: 'active' | 'upcoming' | 'completed';
}

const mockSubjects: Subject[] = [
  { id: 's1', name: 'Mathematics', code: 'MATH-10', teacher: 'Dr. Sari Dewi', grade: '10', hoursPerWeek: 5, semester: 'Odd 2025/2026' },
  { id: 's2', name: 'Physics', code: 'PHY-10', teacher: 'Bambang Santoso', grade: '10', hoursPerWeek: 4, semester: 'Odd 2025/2026' },
  { id: 's3', name: 'Chemistry', code: 'CHM-10', teacher: 'Dewi Lestari', grade: '10', hoursPerWeek: 4, semester: 'Odd 2025/2026' },
  { id: 's4', name: 'Biology', code: 'BIO-10', teacher: 'Rina Wijaya', grade: '10', hoursPerWeek: 4, semester: 'Odd 2025/2026' },
  { id: 's5', name: 'English', code: 'ENG-10', teacher: 'John Smith', grade: '10', hoursPerWeek: 3, semester: 'Odd 2025/2026' },
  { id: 's6', name: 'Indonesian', code: 'IND-10', teacher: 'Siti Rahmah', grade: '10', hoursPerWeek: 3, semester: 'Odd 2025/2026' },
  { id: 's7', name: 'Mathematics', code: 'MATH-11', teacher: 'Dr. Sari Dewi', grade: '11', hoursPerWeek: 5, semester: 'Odd 2025/2026' },
  { id: 's8', name: 'Physics', code: 'PHY-11', teacher: 'Bambang Santoso', grade: '11', hoursPerWeek: 4, semester: 'Odd 2025/2026' },
];

const mockAcademicYears: AcademicYear[] = [
  { year: '2025/2026', semester: 'Odd', status: 'active' },
  { year: '2025/2026', semester: 'Even', status: 'upcoming' },
  { year: '2024/2025', semester: 'Even', status: 'completed' },
];

const semesterColor: Record<string, 'success' | 'neutral' | 'warning'> = {
  active: 'success',
  upcoming: 'warning',
  completed: 'neutral',
};

export default function CurriculumPage() {
  const subjects = mockSubjects;
  const academicYears = mockAcademicYears;

  return (
    <div className="space-y-6">
      <PageHeader title="Curriculum Management" description="Manage subjects, academic years, semesters, and teaching schedules." />

      <Card>
        <CardHeader><CardTitle><CalendarDays className="h-5 w-5 inline mr-2" />Academic Years</CardTitle></CardHeader>
        <CardContent>
        <div className="grid gap-4 sm:grid-cols-3">
           {academicYears.map((ay) => (
             <motion.div key={`${ay.year}-${ay.semester}`} {...cardHover} className="rounded-lg border bg-card p-4 flex items-center justify-between">
               <div>
                 <p className="text-sm font-semibold text-card-foreground">{ay.year}</p>
                 <p className="text-xs text-muted-foreground">{ay.semester} Semester</p>
               </div>
               <Badge variant={semesterColor[ay.status]}>{ay.status}</Badge>
             </motion.div>
           ))}
         </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader><CardTitle><BookOpen className="h-5 w-5 inline mr-2" />Subjects ({subjects.length})</CardTitle></CardHeader>
        <CardContent>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
           {subjects.map((subject) => (
             <motion.div key={subject.id} {...cardHover} className="rounded-lg border bg-card p-4 space-y-3">
               <div className="flex items-start justify-between">
                 <div>
                   <p className="font-medium text-card-foreground">{subject.name}</p>
                   <p className="text-xs text-muted-foreground font-mono">{subject.code}</p>
                 </div>
                 <Badge variant="neutral">{subject.grade}</Badge>
               </div>
               <div className="flex items-center gap-2 text-xs text-muted-foreground">
                 <GraduationCap className="h-3.5 w-3.5" />
                 <span>{subject.teacher}</span>
               </div>
               <div className="flex items-center gap-2 text-xs text-muted-foreground">
                 <Clock className="h-3.5 w-3.5" />
                 <span>{subject.hoursPerWeek} hours/week</span>
                 <Layers className="h-3.5 w-3.5 ml-2" />
                 <span>{subject.semester}</span>
               </div>
             </motion.div>
           ))}
         </div>
        </CardContent>
      </Card>
    </div>
  );
}
