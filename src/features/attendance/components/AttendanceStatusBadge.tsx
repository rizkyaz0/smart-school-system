import type { AttendanceStatus } from '../../../types/attendance';
import { Badge } from '../../../components/ui/badge';

const variantMap: Record<AttendanceStatus, 'success' | 'warning' | 'danger' | 'info'> = {
  present: 'success',
  late: 'warning',
  absent: 'danger',
  excused: 'info',
};

const labelMap: Record<AttendanceStatus, string> = {
  present: 'Present',
  late: 'Late',
  absent: 'Absent',
  excused: 'Excused',
};

export default function AttendanceStatusBadge({ status }: { status: AttendanceStatus }) {
  return <Badge variant={variantMap[status]}>{labelMap[status]}</Badge>;
}
