import { useState, useEffect, useCallback } from 'react';
import { PageHeader } from '../../components/ui/page-header';
import { Pagination } from '../../components/ui/pagination';
import { EmptyState } from '../../components/modals/EmptyState';
import { SkeletonLoader } from '../../components/modals/SkeletonLoader';
import { ClipboardCheck } from 'lucide-react';
import type { AttendanceRecord, AttendanceFilters, DailyAttendanceSummary } from '../../types/attendance';
import { fetchAttendanceHistory, fetchDailySummary, exportAttendance } from '../../services/attendanceService';
import AttendanceFiltersBar from './components/AttendanceFilters';
import AttendanceTable from './components/AttendanceTable';
import DailySummaryTable from './components/DailySummaryTable';

const classes = ['10A', '10B', '11A', '11B', '12A', '12B'];
const PAGE_SIZE = 10;

export default function AttendanceHistoryPage() {
  const [records, setRecords] = useState<AttendanceRecord[]>([]);
  const [summary, setSummary] = useState<DailyAttendanceSummary[]>([]);
  const [filters, setFilters] = useState<AttendanceFilters>({
    search: '', class: '', status: '', dateFrom: '', dateTo: '', view: 'daily',
  });
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);

  const load = useCallback(async (p: number, f: AttendanceFilters) => {
    setLoading(true);
    const res = await fetchAttendanceHistory(p, PAGE_SIZE, f);
    setRecords(res.data);
    setTotal(res.total);
    setTotalPages(res.totalPages);
    const sum = await fetchDailySummary(f);
    setSummary(sum);
    setLoading(false);
  }, []);

  useEffect(() => { load(1, filters); }, []);

  const handleFilterChange = (f: AttendanceFilters) => {
    setFilters(f);
    setPage(1);
    load(1, f);
  };

  const handleExport = (format: 'csv' | 'excel') => exportAttendance(format);

  const totalPresent = records.filter((r) => r.status === 'present').length;
  const totalLate = records.filter((r) => r.status === 'late').length;
  const totalAbsent = records.filter((r) => r.status === 'absent').length;

  return (
    <div className="space-y-6">
      <PageHeader
        title="Attendance History"
        description="View and export daily or monthly attendance records."
      />

      <div className="grid gap-4 sm:grid-cols-4">
        <SummaryCard label="Total (this page)" value={total} />
        <SummaryCard label="Present" value={totalPresent} color="emerald" />
        <SummaryCard label="Late" value={totalLate} color="amber" />
        <SummaryCard label="Absent" value={totalAbsent} color="rose" />
      </div>

      <AttendanceFiltersBar classes={classes} onFilterChange={handleFilterChange} onExport={handleExport} />

      {loading ? (
        <SkeletonLoader type="table" count={5} />
      ) : filters.view === 'daily' ? (
        records.length === 0 ? (
          <EmptyState 
            title="No attendance records found"
            description="Try adjusting your filters or date range"
            icon={<ClipboardCheck className="h-8 w-8 text-muted-foreground" />}
          />
        ) : (
          <>
            <AttendanceTable records={records} />
            <Pagination
              page={page}
              totalPages={totalPages}
              total={total}
              pageSize={PAGE_SIZE}
              onPageChange={(p) => { setPage(p); load(p, filters); }}
              label="records"
            />
          </>
        )
      ) : (
        summary.length === 0 ? (
          <EmptyState 
            title="No summary data available"
            description="Try adjusting your filters or date range"
            icon={<ClipboardCheck className="h-8 w-8 text-muted-foreground" />}
          />
        ) : (
          <DailySummaryTable data={summary} />
        )
      )}
    </div>
  );
}

function SummaryCard({ label, value, color = 'blue' }: { label: string; value: number | string; color?: 'emerald' | 'amber' | 'rose' | 'blue' }) {
  const colorClasses: Record<string, string> = {
    emerald: 'text-emerald-600 dark:text-emerald-400',
    amber: 'text-amber-600 dark:text-amber-400',
    rose: 'text-rose-600 dark:text-rose-400',
    blue: 'text-card-foreground',
  };
  return (
    <div className="rounded-2xl border bg-card p-4 shadow-card">
      <p className="text-xs font-medium text-muted-foreground">{label}</p>
      <p className={`text-2xl font-bold tracking-tight ${colorClasses[color]}`}>{value}</p>
    </div>
  );
}
