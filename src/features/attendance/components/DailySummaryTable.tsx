import type { DailyAttendanceSummary } from '../../../types/attendance';
import { DataTable, type Column } from '../../../components/ui/data-table';

interface Props {
  data: DailyAttendanceSummary[];
}

export default function DailySummaryTable({ data }: Props) {
  const columns: Column<DailyAttendanceSummary>[] = [
    { key: 'date', header: 'Date', render: (d) => <span className="font-mono text-xs text-muted-foreground">{d.date}</span> },
    { key: 'total', header: 'Total', render: (d) => <span className="font-medium text-card-foreground">{d.total}</span> },
    { key: 'present', header: 'Present', render: (d) => <span className="text-emerald-600 dark:text-emerald-400">{d.present}</span> },
    { key: 'late', header: 'Late', render: (d) => <span className="text-amber-600 dark:text-amber-400">{d.late}</span> },
    { key: 'absent', header: 'Absent', render: (d) => <span className="text-rose-600 dark:text-rose-400">{d.absent}</span> },
    { key: 'excused', header: 'Excused', render: (d) => <span className="text-blue-600 dark:text-blue-400">{d.excused}</span> },
    {
      key: 'rate',
      header: 'Rate',
      render: (d) => (
        <div className="flex items-center gap-2">
          <div className="h-2 w-16 overflow-hidden rounded-full bg-muted">
            <div
              className={`h-full rounded-full transition-all ${d.percentage >= 90 ? 'bg-emerald-500' : d.percentage >= 75 ? 'bg-amber-500' : 'bg-rose-500'}`}
              style={{ width: `${d.percentage}%` }}
            />
          </div>
          <span className="text-xs font-medium text-card-foreground">{d.percentage}%</span>
        </div>
      ),
    },
  ];

  return <DataTable columns={columns} data={data} keyExtractor={(d) => d.date} emptyMessage="No summary data available." />;
}
