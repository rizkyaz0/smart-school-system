import type { StudentStatus } from '../../../types/student';
import { Badge } from '../../../components/ui/badge';

const variantMap: Record<StudentStatus, 'success' | 'neutral' | 'info' | 'danger'> = {
  active: 'success',
  inactive: 'neutral',
  graduated: 'info',
  suspended: 'danger',
};

export default function StudentStatusBadge({ status }: { status: StudentStatus }) {
  return <Badge variant={variantMap[status]}>{status}</Badge>;
}
