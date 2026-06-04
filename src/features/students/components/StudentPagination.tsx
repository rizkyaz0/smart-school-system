import { Pagination } from '../../../components/ui/pagination';

interface Props {
  pagination: { page: number; totalPages: number; total: number; pageSize: number };
  onPageChange: (page: number) => void;
}

export default function StudentPagination({ pagination, onPageChange }: Props) {
  return (
    <Pagination
      page={pagination.page}
      totalPages={pagination.totalPages}
      total={pagination.total}
      pageSize={pagination.pageSize}
      onPageChange={onPageChange}
      label="students"
    />
  );
}
