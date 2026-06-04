import { TrendingUp, TrendingDown } from 'lucide-react';
import { Card, CardContent } from '../../../components/ui/card';
import { AnimatedNumber } from '../../../components/ui/animated-number';

interface StatCardProps {
  title: string;
  value: number | string;
  subtitle?: string;
  icon: React.ReactNode;
  trend?: { value: number; isUp: boolean };
  color?: 'blue' | 'green' | 'amber' | 'rose';
  /** Optional formatter when `value` is a number (count-up). */
  format?: (n: number) => string;
}

const iconVariants = {
  blue: 'bg-blue-100 text-blue-600 dark:bg-blue-900/50 dark:text-blue-400',
  green: 'bg-emerald-100 text-emerald-600 dark:bg-emerald-900/50 dark:text-emerald-400',
  amber: 'bg-amber-100 text-amber-600 dark:bg-amber-900/50 dark:text-amber-400',
  rose: 'bg-rose-100 text-rose-600 dark:bg-rose-900/50 dark:text-rose-400',
};

export default function StatCard({ title, value, subtitle, icon, trend, color = 'blue', format }: StatCardProps) {
  return (
    <Card className="h-full">
      <CardContent>
        <div className="flex items-start justify-between">
          <div className="space-y-1">
            <p className="text-sm font-medium text-muted-foreground">{title}</p>
            <p className="text-3xl font-bold tracking-tight text-card-foreground">
              {typeof value === 'number' ? <AnimatedNumber value={value} format={format} /> : value}
            </p>
            {subtitle && <p className="text-xs text-muted-foreground">{subtitle}</p>}
          </div>
          <div className={`rounded-lg p-3 ${iconVariants[color]}`}>
            {icon}
          </div>
        </div>
        {trend && (
          <div className="mt-3 flex items-center gap-1.5 text-xs font-medium">
            <span className={trend.isUp ? 'text-emerald-600 dark:text-emerald-400' : 'text-rose-600 dark:text-rose-400'}>
              {trend.isUp ? <TrendingUp className="inline h-3.5 w-3.5" /> : <TrendingDown className="inline h-3.5 w-3.5" />}
              {Math.abs(trend.value)}%
            </span>
            <span className="text-muted-foreground">vs last month</span>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
