import { useRfidFeedStore } from '../../../store/rfidStore';
import { Card, CardContent } from '../../../components/ui/card';
import { Badge } from '../../../components/ui/badge';
import { CircleCheck, Clock, Users, TrendingUp } from 'lucide-react';

export default function AttendanceStatsCards() {
  const events = useRfidFeedStore((s) => s.events);
  const isRunning = useRfidFeedStore((s) => s.isRunning);

  const total = events.length;
  const present = events.filter((e) => e.status === 'present').length;
  const late = events.filter((e) => e.status === 'late').length;
  const onTimeRate = total > 0 ? Math.round((present / total) * 100) : 0;

  const cards = [
    { label: 'Total Scans', value: total, icon: Users, color: 'text-blue-600 dark:text-blue-400' },
    { label: 'On Time', value: present, icon: CircleCheck, color: 'text-emerald-600 dark:text-emerald-400' },
    { label: 'Late', value: late, icon: Clock, color: 'text-amber-600 dark:text-amber-400' },
    { label: 'On-Time Rate', value: `${onTimeRate}%`, icon: TrendingUp, color: 'text-violet-600 dark:text-violet-400' },
  ];

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {cards.map((card) => (
        <Card key={card.label}>
          <CardContent>
            <div className="flex items-start justify-between">
              <div>
                <p className="text-xs font-medium text-muted-foreground">{card.label}</p>
                <p className="mt-1 text-2xl font-bold text-card-foreground">
                  {isRunning ? card.value : '-'}
                </p>
              </div>
              <div className={`rounded-lg bg-background p-2 ${card.color}`}>
                <card.icon className="h-5 w-5" />
              </div>
            </div>
            {isRunning && total > 0 && (
              <div className="mt-3 flex items-center gap-2">
                <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-muted">
                  <div
                    className="h-full rounded-full bg-emerald-500"
                    style={{ width: `${onTimeRate}%` }}
                  />
                </div>
                <Badge variant={onTimeRate >= 90 ? 'success' : onTimeRate >= 75 ? 'warning' : 'danger'}>
                  {onTimeRate}%
                </Badge>
              </div>
            )}
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
