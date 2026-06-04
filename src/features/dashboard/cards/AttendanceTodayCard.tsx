import { ClipboardCheck, TrendingUp } from 'lucide-react';
import { Card, CardContent } from '../../../components/ui/card';
import { Progress } from '../../../components/ui/progress';
import { AnimatedNumber } from '../../../components/ui/animated-number';

export default function AttendanceTodayCard({ percentage }: { percentage: number }) {
  return (
    <Card className="h-full border-secondary bg-secondary text-secondary-foreground">
      <CardContent>
        <div className="flex items-start justify-between">
          <div className="space-y-1">
            <p className="text-sm font-medium text-secondary-foreground/70">Attendance Today</p>
            <p className="text-3xl font-bold tracking-tight text-secondary-foreground">
              <AnimatedNumber value={percentage} format={(n) => `${n.toFixed(1)}%`} />
            </p>
            <p className="text-xs text-secondary-foreground/60">Overall attendance rate</p>
          </div>
          <div className="rounded-lg bg-white/10 p-3 text-secondary-foreground">
            <ClipboardCheck className="h-6 w-6" />
          </div>
        </div>

        <div className="mt-4 space-y-2">
          <div className="flex items-center justify-between text-xs">
            <span className="text-secondary-foreground/60">Attendance rate</span>
            <span className="font-semibold text-lime">{percentage}%</span>
          </div>
          <Progress
            value={percentage}
            className="h-2.5 bg-white/10 [&>[data-slot=progress-indicator]]:bg-lime"
          />
        </div>

        <div className="mt-3 flex items-center gap-1.5 text-xs font-medium text-emerald-400">
          <TrendingUp className="h-3.5 w-3.5" />
          <span>3% vs yesterday</span>
        </div>
      </CardContent>
    </Card>
  );
}
