import { GraduationCap } from 'lucide-react';
import StatCard from './StatCard';

export default function TotalTeachersCard({ total }: { total: number }) {
  return (
    <StatCard
      title="Total Teachers"
      value={total}
      subtitle="Active this semester"
      icon={<GraduationCap className="h-6 w-6" />}
      trend={{ value: 2, isUp: true }}
      color="green"
    />
  );
}
