import { cn } from '@/lib/utils';
import { Card, CardContent } from './card';

interface ChartCardProps {
  title: string;
  children: React.ReactNode;
  className?: string;
  action?: React.ReactNode;
  height?: number;
}

export function ChartCard({ title, children, className, action, height = 300 }: ChartCardProps) {
  return (
    <Card className={cn(className)}>
      <div className="flex items-center justify-between px-6 pt-6">
        <h3 className="text-base font-semibold text-card-foreground">{title}</h3>
        {action && <div className="flex items-center gap-2">{action}</div>}
      </div>
      <CardContent>
        <div style={{ height }}>{children}</div>
      </CardContent>
    </Card>
  );
}
