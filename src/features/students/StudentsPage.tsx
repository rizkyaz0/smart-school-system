import { useState, useEffect, useCallback } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Plus, Users } from 'lucide-react';
import { toast } from 'sonner';
import { PageHeader } from '../../components/ui/page-header';
import { Button } from '../../components/ui/button';
import { ConfirmDialog } from '../../components/modals/ConfirmDialog';
import { EmptyState } from '../../components/modals/EmptyState';
import { SkeletonLoader } from '../../components/modals/SkeletonLoader';
import type { Student, StudentFilters } from '../../types/student';
import { fetchStudents, fetchStudentClasses, createStudent, updateStudent, deleteStudent } from '../../services/studentService';
import StudentFiltersBar from './components/StudentFiltersBar';
import StudentTable from './components/StudentTable';
import StudentPagination from './components/StudentPagination';
import { StudentFormModal } from './components/StudentFormModal';

const PAGE_SIZE = 8;

export default function StudentsPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const [students, setStudents] = useState<Student[]>([]);
  const [classes, setClasses] = useState<string[]>([]);
  const [pagination, setPagination] = useState({ page: 1, totalPages: 1, total: 0, pageSize: PAGE_SIZE });
  const [filters, setFilters] = useState<StudentFilters>({ search: '', class: '', gender: '', status: '' });
  const [loading, setLoading] = useState(true);
  const [showAddModal, setShowAddModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [selectedStudent, setSelectedStudent] = useState<Student | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const load = useCallback(async (page: number, f: StudentFilters) => {
    setLoading(true);
    const res = await fetchStudents(page, PAGE_SIZE, f);
    setStudents(res.data);
    setPagination({ page: res.page, totalPages: res.totalPages, total: res.total, pageSize: res.pageSize });
    setLoading(false);
  }, []);

  useEffect(() => {
    fetchStudentClasses().then(setClasses);
    load(1, filters);
  }, []);

  // Open the Add modal when navigated here via header/command "New Student".
  useEffect(() => {
    if ((location.state as { openCreate?: boolean } | null)?.openCreate) {
      setShowAddModal(true);
      navigate('.', { replace: true, state: null });
    }
  }, [location.state, navigate]);

  const handleFilterChange = (f: StudentFilters) => {
    setFilters(f);
    load(1, f);
  };

  const handlePageChange = (p: number) => {
    load(p, filters);
  };

  const handleAddStudent = async (data: Omit<Student, 'id'>) => {
    setSubmitting(true);
    try {
      await createStudent(data);
      toast.success('Student added successfully');
      setShowAddModal(false);
      load(pagination.page, filters);
    } catch (error) {
      toast.error('Failed to add student');
    } finally {
      setSubmitting(false);
    }
  };

  const handleEditStudent = async (data: Omit<Student, 'id'>) => {
    if (!selectedStudent) return;
    setSubmitting(true);
    try {
      await updateStudent(selectedStudent.id, data);
      toast.success('Student updated successfully');
      setShowEditModal(false);
      setSelectedStudent(null);
      load(pagination.page, filters);
    } catch (error) {
      toast.error('Failed to update student');
    } finally {
      setSubmitting(false);
    }
  };

  const handleDeleteStudent = async () => {
    if (!selectedStudent) return;
    setSubmitting(true);
    try {
      await deleteStudent(selectedStudent.id);
      toast.success('Student deleted successfully');
      setShowDeleteModal(false);
      setSelectedStudent(null);
      load(pagination.page, filters);
    } catch (error) {
      toast.error('Failed to delete student');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <PageHeader
          title="Student Management"
          description="Manage student records, RFID assignments, and enrollment status."
        />
        <Button onClick={() => setShowAddModal(true)}>
          <Plus className="mr-2 h-4 w-4" />
          Add Student
        </Button>
      </div>

      <StudentFiltersBar classes={classes} onFilterChange={handleFilterChange} />

      {loading ? (
        <SkeletonLoader type="table" count={5} />
      ) : students.length === 0 ? (
        <EmptyState 
          title="No students found"
          description="Add a new student to get started"
          icon={<Users className="h-8 w-8 text-muted-foreground" />}
          action={<Button onClick={() => setShowAddModal(true)}><Plus className="mr-2 h-4 w-4" />Add Student</Button>}
        />
      ) : (
        <StudentTable
          students={students}
          onRowClick={(s) => navigate(`/students/${s.id}`)}
          onEdit={(s) => { setSelectedStudent(s); setShowEditModal(true); }}
          onDelete={(s) => { setSelectedStudent(s); setShowDeleteModal(true); }}
          footer={<StudentPagination pagination={pagination} onPageChange={handlePageChange} />}
        />
      )}

      <StudentFormModal
        open={showAddModal}
        classes={classes}
        isLoading={submitting}
        onSubmit={handleAddStudent}
        onCancel={() => setShowAddModal(false)}
      />

      <StudentFormModal
        key={selectedStudent?.id ?? 'edit'}
        open={showEditModal}
        student={selectedStudent || undefined}
        classes={classes}
        isLoading={submitting}
        onSubmit={handleEditStudent}
        onCancel={() => {
          setShowEditModal(false);
          setSelectedStudent(null);
        }}
      />

      <ConfirmDialog
        open={showDeleteModal}
        title="Delete Student"
        description={`Are you sure you want to delete ${selectedStudent?.name}? This action cannot be undone.`}
        isLoading={submitting}
        onConfirm={handleDeleteStudent}
        onCancel={() => {
          setShowDeleteModal(false);
          setSelectedStudent(null);
        }}
      />
    </div>
  );
}
