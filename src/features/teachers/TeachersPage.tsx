import { useState, useEffect, useCallback } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Plus, GraduationCap } from 'lucide-react';
import { toast } from 'sonner';
import { motion } from 'framer-motion';
import { PageHeader } from '../../components/ui/page-header';
import { DataTable, type Column } from '../../components/ui/data-table';
import { Pagination } from '../../components/ui/pagination';
import { Badge } from '../../components/ui/badge';
import { SearchInput } from '../../components/ui/search-input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../../components/ui/select';
import { Button } from '../../components/ui/button';
import { RowActionsMenu } from '../../components/ui/row-actions';
import { ConfirmDialog } from '../../components/modals/ConfirmDialog';
import { EmptyState } from '../../components/modals/EmptyState';
import { SkeletonLoader } from '../../components/modals/SkeletonLoader';
import { staggerContainer } from '../../utils/animations';
import type { Teacher, TeacherFilters } from '../../types/teacher';
import { fetchTeachers, fetchTeacherSubjects, createTeacher, updateTeacher, deleteTeacher } from '../../services/teacherService';
import { fetchStudentClasses } from '../../services/studentService';
import { TeacherFormModal } from './components/TeacherFormModal';

const PAGE_SIZE = 8;

const statusColor: Record<string, 'success' | 'neutral' | 'warning'> = {
  active: 'success',
  inactive: 'neutral',
  'on-leave': 'warning',
};

export default function TeachersPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const [teachers, setTeachers] = useState<Teacher[]>([]);
  const [subjects, setSubjects] = useState<string[]>([]);
  const [classes, setClasses] = useState<string[]>([]);
  const [total, setTotal] = useState(0);
  const [totalPages, setTotalPages] = useState(1);
  const [page, setPage] = useState(1);
  const [filters, setFilters] = useState<TeacherFilters>({ search: '', subject: '', status: '' });
  const [searchInput, setSearchInput] = useState('');
  const [loading, setLoading] = useState(true);
  const [showAddModal, setShowAddModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [selectedTeacher, setSelectedTeacher] = useState<Teacher | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const load = useCallback(async (p: number, f: TeacherFilters) => {
    setLoading(true);
    const res = await fetchTeachers(p, PAGE_SIZE, f);
    setTeachers(res.data);
    setTotal(res.total);
    setTotalPages(res.totalPages);
    setLoading(false);
  }, []);

  useEffect(() => {
    fetchTeacherSubjects().then(setSubjects);
    fetchStudentClasses().then(setClasses);
    load(1, filters);
  }, []);

  useEffect(() => {
    if ((location.state as { openCreate?: boolean } | null)?.openCreate) {
      setShowAddModal(true);
      navigate('.', { replace: true, state: null });
    }
  }, [location.state, navigate]);

  const updateFilter = (patch: Partial<TeacherFilters>) => {
    const next = { ...filters, ...patch };
    setFilters(next);
    setPage(1);
    load(1, next);
  };

  const handleAddTeacher = async (data: Omit<Teacher, 'id'>) => {
    setSubmitting(true);
    try {
      await createTeacher(data);
      toast.success('Teacher added successfully');
      setShowAddModal(false);
      load(page, filters);
    } catch (error) {
      toast.error('Failed to add teacher');
    } finally {
      setSubmitting(false);
    }
  };

  const handleEditTeacher = async (data: Omit<Teacher, 'id'>) => {
    if (!selectedTeacher) return;
    setSubmitting(true);
    try {
      await updateTeacher(selectedTeacher.id, data);
      toast.success('Teacher updated successfully');
      setShowEditModal(false);
      setSelectedTeacher(null);
      load(page, filters);
    } catch (error) {
      toast.error('Failed to update teacher');
    } finally {
      setSubmitting(false);
    }
  };

  const handleDeleteTeacher = async () => {
    if (!selectedTeacher) return;
    setSubmitting(true);
    try {
      await deleteTeacher(selectedTeacher.id);
      toast.success('Teacher deleted successfully');
      setShowDeleteModal(false);
      setSelectedTeacher(null);
      load(page, filters);
    } catch (error) {
      toast.error('Failed to delete teacher');
    } finally {
      setSubmitting(false);
    }
  };

  const columns: Column<Teacher>[] = [
    { key: 'name', header: 'Name', render: (t) => <span className="font-medium text-card-foreground">{t.name}</span> },
    { key: 'nip', header: 'NIP', render: (t) => <span className="font-mono text-xs text-muted-foreground">{t.nip}</span>, hideOn: 'sm' },
    { key: 'subject', header: 'Subject', render: (t) => <span className="rounded-md bg-muted px-2 py-0.5 text-xs font-medium text-muted-foreground">{t.subject}</span> },
    { key: 'className', header: 'Homeroom', render: (t) => <span className="text-sm text-card-foreground">{t.className || '-'}</span>, hideOn: 'md' },
    { key: 'phone', header: 'Phone', render: (t) => <span className="text-sm text-muted-foreground">{t.phone}</span>, hideOn: 'lg' },
    { key: 'status', header: 'Status', render: (t) => <Badge variant={statusColor[t.status]}>{t.status}</Badge> },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <PageHeader title="Teacher Management" description="Manage teacher records, subjects, and homeroom assignments." />
        <Button onClick={() => setShowAddModal(true)}>
          <Plus className="mr-2 h-4 w-4" />
          Add Teacher
        </Button>
      </div>

      <div className="flex flex-wrap items-center gap-3 rounded-2xl border bg-card p-4 shadow-card">
        <SearchInput placeholder="Search by name, NIP, subject..." value={searchInput} onChange={(e) => setSearchInput(e.target.value)} onSearch={() => updateFilter({ search: searchInput })} />
        <Select value={filters.subject} onValueChange={(v) => updateFilter({ subject: v })}>
          <SelectTrigger className="w-[180px]"><SelectValue placeholder="All Subjects" /></SelectTrigger>
          <SelectContent>
            {subjects.map((s) => (<SelectItem key={s} value={s}>{s}</SelectItem>))}
          </SelectContent>
        </Select>
        <Select value={filters.status} onValueChange={(v) => updateFilter({ status: v as TeacherFilters['status'] })}>
          <SelectTrigger className="w-[180px]"><SelectValue placeholder="All Status" /></SelectTrigger>
          <SelectContent>
            <SelectItem value="active">Active</SelectItem>
            <SelectItem value="inactive">Inactive</SelectItem>
            <SelectItem value="on-leave">On Leave</SelectItem>
          </SelectContent>
        </Select>
        <Button onClick={() => updateFilter({ search: searchInput })}>Search</Button>
        <Button variant="outline" onClick={() => { setSearchInput(''); setFilters({ search: '', subject: '', status: '' }); load(1, { search: '', subject: '', status: '' }); }}>Reset</Button>
      </div>

      {loading ? <SkeletonLoader type="table" count={5} /> : teachers.length === 0 ? (
         <EmptyState 
           title="No teachers found"
           description="Add a new teacher to get started"
           icon={<GraduationCap className="h-8 w-8 text-muted-foreground" />}
           action={<Button onClick={() => setShowAddModal(true)}><Plus className="mr-2 h-4 w-4" />Add Teacher</Button>}
         />
       ) : (
         <motion.div variants={staggerContainer} initial="hidden" animate="visible">
           <DataTable
             columns={columns}
             data={teachers}
             keyExtractor={(t) => t.id}
             onRowClick={(t) => navigate(`/teachers/${t.id}`)}
             rowActions={(t) => (
               <RowActionsMenu
                 onEdit={() => { setSelectedTeacher(t); setShowEditModal(true); }}
                 onDelete={() => { setSelectedTeacher(t); setShowDeleteModal(true); }}
               />
             )}
             footer={<Pagination page={page} totalPages={totalPages} total={total} pageSize={PAGE_SIZE} onPageChange={(p) => { setPage(p); load(p, filters); }} label="teachers" />}
           />
         </motion.div>
       )}

      <TeacherFormModal
        open={showAddModal}
        subjects={subjects}
        classes={classes}
        isLoading={submitting}
        onSubmit={handleAddTeacher}
        onCancel={() => setShowAddModal(false)}
      />

      <TeacherFormModal
        key={selectedTeacher?.id ?? 'edit'}
        open={showEditModal}
        teacher={selectedTeacher || undefined}
        subjects={subjects}
        classes={classes}
        isLoading={submitting}
        onSubmit={handleEditTeacher}
        onCancel={() => {
          setShowEditModal(false);
          setSelectedTeacher(null);
        }}
      />

      <ConfirmDialog
        open={showDeleteModal}
        title="Delete Teacher"
        description={`Are you sure you want to delete ${selectedTeacher?.name}? This action cannot be undone.`}
        isLoading={submitting}
        onConfirm={handleDeleteTeacher}
        onCancel={() => {
          setShowDeleteModal(false);
          setSelectedTeacher(null);
        }}
      />
    </div>
  );
}
