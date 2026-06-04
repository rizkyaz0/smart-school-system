import { Users } from 'lucide-react';
import StatCard from './StatCard';

export default function TotalStudentsCard({ total }: { total: number }) {
  return (
    <StatCard
      title="Total Students"
      value={total}
      subtitle="Enrolled this academic year"
      icon={<Users className="h-6 w-6" />}
      trend={{ value: 5, isUp: true }}
      color="blue"
    />
  );
}
