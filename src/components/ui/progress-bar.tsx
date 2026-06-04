import { cn } from '@/lib/utils';
import { Progress } from './progress';

interface ProgressBarProps {
  value: number;
  max?: number;
  size?: 'sm' | 'md';
  color?: 'emerald' | 'amber' | 'rose' | 'blue';
  showLabel?: boolean;
  className?: string;
}

const indicatorColorClass: Record<string, string> = {
  emerald: '[&>[data-slot=progress-indicator]]:bg-emerald-500',
  amber: '[&>[data-slot=progress-indicator]]:bg-amber-500',
  rose: '[&>[data-slot=progress-indicator]]:bg-rose-500',
  blue: '[&>[data-slot=progress-indicator]]:bg-blue-500',
};

export function ProgressBar({
  value,
  max = 100,
  size = 'sm',
  color = 'emerald',
  showLabel = false,
  className,
}: ProgressBarProps) {
  const pct = Math.min(Math.round((value / max) * 100), 100);

  return (
    <div className={cn('flex items-center gap-2', className)}>
      <Progress
        value={pct}
        className={cn(
          'flex-1',
          size === 'md' ? 'h-2.5' : 'h-2',
          indicatorColorClass[color],
        )}
      />
      {showLabel && (
        <span className="text-xs font-medium text-card-foreground">{pct}%</span>
      )}
    </div>
  );
}
