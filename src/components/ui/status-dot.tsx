import { cn } from '@/lib/utils';

interface StatusDotProps {
  active?: boolean;
  color?: 'emerald' | 'amber' | 'rose' | 'gray';
  size?: 'sm' | 'md';
  label?: string;
  pulse?: boolean;
  className?: string;
}

const colorMap = {
  emerald: 'bg-emerald-500',
  amber: 'bg-amber-500',
  rose: 'bg-rose-500',
  gray: 'bg-gray-400',
};

const sizeMap = {
  sm: 'h-1.5 w-1.5',
  md: 'h-2 w-2',
};

export function StatusDot({
  active = true,
  color = 'emerald',
  size = 'sm',
  label,
  pulse = false,
  className,
}: StatusDotProps) {
  return (
    <span className={cn('inline-flex items-center gap-1.5', className)}>
      <span
        className={cn(
          'rounded-full',
          active ? colorMap[color] : 'bg-gray-300 dark:bg-gray-600',
          sizeMap[size],
          active && pulse && 'animate-pulse',
        )}
      />
      {label && (
        <span className="text-xs font-medium text-card-foreground">{label}</span>
      )}
    </span>
  );
}
