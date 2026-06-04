import type { Student } from '../../../types/student';
import { DataTable, type Column } from '../../../components/ui/data-table';
import { Avatar, AvatarFallback } from '../../../components/ui/avatar';
import { Badge } from '../../../components/ui/badge';
import { RowActionsMenu } from '../../../components/ui/row-actions';

interface Props {
  students: Student[];
  onRowClick?: (student: Student) => void;
  onEdit?: (student: Student) => void;
  onDelete?: (student: Student) => void;
  footer?: React.ReactNode;
}

const statusVariantMap: Record<string, 'success' | 'warning' | 'danger' | 'neutral' | 'info'> = {
  active: 'success',
  inactive: 'neutral',
  graduated: 'info',
  suspended: 'danger',
};

export default function StudentTable({ students, onRowClick, onEdit, onDelete, footer }: Props) {
  const columns: Column<Student>[] = [
    { key: 'nisn', header: 'NISN', render: (s) => <span className="font-mono text-xs text-muted-foreground">{s.nisn}</span> },
    {
      key: 'name',
      header: 'Name',
      render: (s) => (
        <div className="flex items-center gap-3">
          <Avatar size="sm">
            <AvatarFallback>{s.name.split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase()}</AvatarFallback>
          </Avatar>
          <div>
            <p className="font-medium text-card-foreground">{s.name}</p>
            <p className="text-xs text-muted-foreground">{s.id}</p>
          </div>
        </div>
      ),
    },
    { key: 'gender', header: 'Gender', render: (s) => <span className="capitalize text-card-foreground">{s.gender}</span> },
    {
      key: 'class',
      header: 'Class',
      render: (s) => (
        <span className="rounded-md bg-muted px-2 py-0.5 text-xs font-medium text-muted-foreground">{s.class}</span>
      ),
    },
    { key: 'rfid', header: 'RFID UID', render: (s) => <span className="font-mono text-xs text-muted-foreground">{s.rfidUid}</span>, hideOn: 'md' },
    { key: 'phone', header: 'Phone', render: (s) => <span className="text-card-foreground">{s.phone}</span>, hideOn: 'lg' },
    {
      key: 'status',
      header: 'Status',
      render: (s) => <Badge variant={statusVariantMap[s.status]}>{s.status}</Badge>,
    },
  ];

  return (
    <DataTable
      columns={columns}
      data={students}
      keyExtractor={(s) => s.id}
      emptyMessage="No students found matching your filters."
      onRowClick={onRowClick}
      footer={footer}
      rowActions={
        onEdit || onDelete
          ? (s) => (
              <RowActionsMenu
                onEdit={onEdit ? () => onEdit(s) : undefined}
                onDelete={onDelete ? () => onDelete(s) : undefined}
              />
            )
          : undefined
      }
    />
  );
}
