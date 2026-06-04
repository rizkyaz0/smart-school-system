import { useState, useEffect, useCallback } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Plus, BookOpen } from 'lucide-react';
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
import type { ClassItem, ClassFilters } from '../../types/class';
import { fetchClasses, fetchClassGrades, createClass, updateClass, deleteClass } from '../../services/classService';
import { ClassFormModal } from './components/ClassFormModal';

const PAGE_SIZE = 8;

const statusColor: Record<string, 'success' | 'warning' | 'neutral'> = {
  active: 'success',
  inactive: 'neutral',
  archived: 'neutral',
};

export default function ClassesPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const [classes, setClasses] = useState<ClassItem[]>([]);
  const [grades, setGrades] = useState<string[]>([]);
  const [total, setTotal] = useState(0);
  const [totalPages, setTotalPages] = useState(1);
  const [page, setPage] = useState(1);
  const [filters, setFilters] = useState<ClassFilters>({ search: '', grade: '', status: '' });
  const [searchInput, setSearchInput] = useState('');
  const [loading, setLoading] = useState(true);
  const [showAddModal, setShowAddModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [selectedClass, setSelectedClass] = useState<ClassItem | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const load = useCallback(async (p: number, f: ClassFilters) => {
    setLoading(true);
    const res = await fetchClasses(p, PAGE_SIZE, f);
    setClasses(res.data);
    setTotal(res.total);
    setTotalPages(res.totalPages);
    setLoading(false);
  }, []);

  useEffect(() => {
    fetchClassGrades().then(setGrades);
    load(1, filters);
  }, []);

  useEffect(() => {
    if ((location.state as { openCreate?: boolean } | null)?.openCreate) {
      setShowAddModal(true);
      navigate('.', { replace: true, state: null });
    }
  }, [location.state, navigate]);

  const updateFilter = (patch: Partial<ClassFilters>) => {
    const next = { ...filters, ...patch };
    setFilters(next);
    setPage(1);
    load(1, next);
  };

  const handleAddClass = async (data: Omit<ClassItem, 'id'>) => {
    setSubmitting(true);
    try {
      await createClass(data);
      toast.success('Class added successfully');
      setShowAddModal(false);
      load(page, filters);
    } catch (error) {
      toast.error('Failed to add class');
    } finally {
      setSubmitting(false);
    }
  };

  const handleEditClass = async (data: Omit<ClassItem, 'id'>) => {
    if (!selectedClass) return;
    setSubmitting(true);
    try {
      await updateClass(selectedClass.id, data);
      toast.success('Class updated successfully');
      setShowEditModal(false);
      setSelectedClass(null);
      load(page, filters);
    } catch (error) {
      toast.error('Failed to update class');
    } finally {
      setSubmitting(false);
    }
  };

  const handleDeleteClass = async () => {
    if (!selectedClass) return;
    setSubmitting(true);
    try {
      await deleteClass(selectedClass.id);
      toast.success('Class deleted successfully');
      setShowDeleteModal(false);
      setSelectedClass(null);
      load(page, filters);
    } catch (error) {
      toast.error('Failed to delete class');
    } finally {
      setSubmitting(false);
    }
  };

  const columns: Column<ClassItem>[] = [
    { key: 'name', header: 'Class', render: (c) => <span className="font-medium text-card-foreground">{c.name}</span> },
    { key: 'grade', header: 'Grade', render: (c) => <Badge variant="neutral">{c.grade}</Badge> },
    { key: 'homeroomTeacher', header: 'Homeroom', render: (c) => <span className="text-sm text-card-foreground">{c.homeroomTeacher}</span> },
    { key: 'totalStudents', header: 'Students', render: (c) => <span className="text-sm font-mono text-muted-foreground">{c.totalStudents}</span> },
    { key: 'room', header: 'Room', render: (c) => <span className="text-sm text-muted-foreground">{c.room}</span>, hideOn: 'md' },
    { key: 'shift', header: 'Shift', render: (c) => <span className="text-sm text-muted-foreground">{c.shift}</span>, hideOn: 'lg' },
    { key: 'status', header: 'Status', render: (c) => <Badge variant={statusColor[c.status]}>{c.status}</Badge> },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <PageHeader title="Class Management" description="Manage classes, homeroom assignments, and student placement." />
        <Button onClick={() => setShowAddModal(true)}>
          <Plus className="mr-2 h-4 w-4" />
          Add Class
        </Button>
      </div>

      <div className="flex flex-wrap items-center gap-3 rounded-2xl border bg-card p-4 shadow-card">
        <SearchInput placeholder="Search by class name, teacher, room..." value={searchInput} onChange={(e) => setSearchInput(e.target.value)} onSearch={() => updateFilter({ search: searchInput })} />
        <Select value={filters.grade || undefined} onValueChange={(value) => updateFilter({ grade: value })}>
          <SelectTrigger className="w-[160px]">
            <SelectValue placeholder="All Grades" />
          </SelectTrigger>
          <SelectContent>
            {grades.map((g) => (
              <SelectItem key={g} value={g}>{g}</SelectItem>
            ))}
          </SelectContent>
        </Select>
        <Select value={filters.status || undefined} onValueChange={(value) => updateFilter({ status: value as ClassFilters['status'] })}>
          <SelectTrigger className="w-[160px]">
            <SelectValue placeholder="All Status" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="active">Active</SelectItem>
            <SelectItem value="inactive">Inactive</SelectItem>
            <SelectItem value="archived">Archived</SelectItem>
          </SelectContent>
        </Select>
        <Button onClick={() => updateFilter({ search: searchInput })}>Search</Button>
        <Button variant="outline" onClick={() => { setSearchInput(''); setFilters({ search: '', grade: '', status: '' }); load(1, { search: '', grade: '', status: '' }); }}>Reset</Button>
      </div>

      {loading ? (
         <SkeletonLoader type="table" count={5} />
       ) : classes.length === 0 ? (
         <EmptyState 
           title="No classes found"
           description="Create a new class to get started"
           icon={<BookOpen className="h-8 w-8 text-muted-foreground" />}
           action={<Button onClick={() => setShowAddModal(true)}><Plus className="mr-2 h-4 w-4" />Add Class</Button>}
         />
       ) : (
         <motion.div variants={staggerContainer} initial="hidden" animate="visible">
           <DataTable
             columns={columns}
             data={classes}
             keyExtractor={(c) => c.id}
             onRowClick={(c) => navigate(`/classes/${c.id}`)}
             rowActions={(c) => (
               <RowActionsMenu
                 onEdit={() => { setSelectedClass(c); setShowEditModal(true); }}
                 onDelete={() => { setSelectedClass(c); setShowDeleteModal(true); }}
               />
             )}
             footer={<Pagination page={page} totalPages={totalPages} total={total} pageSize={PAGE_SIZE} onPageChange={(p) => { setPage(p); load(p, filters); }} label="classes" />}
           />
         </motion.div>
       )}
      <ClassFormModal
        open={showAddModal}
        grades={grades}
        isLoading={submitting}
        onSubmit={handleAddClass}
        onCancel={() => setShowAddModal(false)}
      />

      <ClassFormModal
        key={selectedClass?.id ?? 'edit'}
        open={showEditModal}
        classItem={selectedClass || undefined}
        grades={grades}
        isLoading={submitting}
        onSubmit={handleEditClass}
        onCancel={() => {
          setShowEditModal(false);
          setSelectedClass(null);
        }}
      />

      <ConfirmDialog
        open={showDeleteModal}
        title="Delete Class"
        description={`Are you sure you want to delete ${selectedClass?.name}? This action cannot be undone.`}
        isLoading={submitting}
        onConfirm={handleDeleteClass}
        onCancel={() => {
          setShowDeleteModal(false);
          setSelectedClass(null);
        }}
      />
    </div>
  );
}
