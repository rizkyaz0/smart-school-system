import { Clock } from 'lucide-react';
import StatCard from './StatCard';

export default function LateStudentsCard({ total }: { total: number }) {
  return (
    <StatCard
      title="Late Today"
      value={total}
      subtitle="Arrived after 7:30 AM"
      icon={<Clock className="h-6 w-6" />}
      trend={{ value: 12, isUp: false }}
      color="rose"
    />
  );
}
