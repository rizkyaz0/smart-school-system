import type { AttendanceRecord } from '../../../types/attendance';
import { DataTable, type Column } from '../../../components/ui/data-table';
import { Avatar, AvatarFallback } from '../../../components/ui/avatar';
import AttendanceStatusBadge from './AttendanceStatusBadge';

interface Props {
  records: AttendanceRecord[];
}

export default function AttendanceTable({ records }: Props) {
  const columns: Column<AttendanceRecord>[] = [
    { key: 'date', header: 'Date', render: (r) => <span className="font-mono text-xs text-muted-foreground">{r.date}</span> },
    {
      key: 'name',
      header: 'Name',
      render: (r) => (
        <div className="flex items-center gap-2">
          <Avatar size="sm"><AvatarFallback>{r.studentName.charAt(0).toUpperCase()}</AvatarFallback></Avatar>
          <span className="font-medium text-card-foreground">{r.studentName}</span>
        </div>
      ),
    },
    { key: 'nisn', header: 'NISN', render: (r) => <span className="font-mono text-xs text-muted-foreground">{r.nisn}</span>, hideOn: 'sm' },
    {
      key: 'class',
      header: 'Class',
      render: (r) => (
        <span className="rounded-md bg-muted px-2 py-0.5 text-xs font-medium text-muted-foreground">{r.className}</span>
      ),
    },
    { key: 'checkIn', header: 'Check In', render: (r) => <span className="text-card-foreground">{r.checkIn || '-'}</span>, hideOn: 'md' },
    { key: 'checkOut', header: 'Check Out', render: (r) => <span className="text-card-foreground">{r.checkOut || '-'}</span>, hideOn: 'md' },
    {
      key: 'status',
      header: 'Status',
      render: (r) => <AttendanceStatusBadge status={r.status} />,
    },
  ];

  return <DataTable columns={columns} data={records} keyExtractor={(r) => r.id} emptyMessage="No attendance records found." />;
}
