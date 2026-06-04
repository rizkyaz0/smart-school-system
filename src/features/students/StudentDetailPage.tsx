import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { PageHeader } from '../../components/ui/page-header';
import { Button } from '../../components/ui/button';
import { LoadingSpinner } from '../../components/ui/loading-spinner';
import { ArrowLeft } from 'lucide-react';
import type { Student } from '../../types/student';
import { fetchStudentById, assignRfid, updateStudentStatus } from '../../services/studentService';
import StudentProfile from './components/StudentProfile';
import RfidAssignment from './components/RfidAssignment';
import StudentStatusManager from './components/StudentStatusManager';

export default function StudentDetailPage() {
  const { id } = useParams<{ id: string }>();
  const [student, setStudent] = useState<Student | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!id) return;
    setLoading(true);
    fetchStudentById(id).then((s) => {
      setStudent(s);
      setLoading(false);
    });
  }, [id]);

  const handleRfidAssign = async (rfidUid: string): Promise<boolean> => {
    if (!id) return false;
    const ok = await assignRfid(id, rfidUid);
    if (ok) {
      const updated = await fetchStudentById(id);
      if (updated) setStudent(updated);
    }
    return ok;
  };

  const handleStatusUpdate = async (status: Student['status']): Promise<boolean> => {
    if (!id) return false;
    const ok = await updateStudentStatus(id, status);
    if (ok) {
      const updated = await fetchStudentById(id);
      if (updated) setStudent(updated);
    }
    return ok;
  };

  if (loading) return <LoadingSpinner />;

  if (!student) {
    return (
      <div className="space-y-6">
        <PageHeader title="Student Not Found" />
        <div className="rounded-xl border bg-card p-12 text-center">
          <p className="text-lg font-medium text-muted-foreground">Student not found</p>
          <Link to="/students" className="mt-2 inline-block text-sm text-primary hover:underline">
            Back to Student List
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <PageHeader
        title={student.name}
        description={`${student.id} · ${student.nisn}`}
      >
        <Link to="/students">
          <Button variant="outline" size="sm">
            <ArrowLeft className="h-4 w-4" />
            Back to List
          </Button>
        </Link>
      </PageHeader>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <StudentProfile student={student} />
        </div>
        <div className="space-y-6">
          <RfidAssignment student={student} onAssign={handleRfidAssign} />
          <StudentStatusManager student={student} onUpdate={handleStatusUpdate} />
        </div>
      </div>
    </div>
  );
}
