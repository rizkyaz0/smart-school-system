import { cn } from '@/lib/utils';
import { Card } from './card';

interface EmptyStateProps {
  icon?: React.ReactNode;
  title?: string;
  description?: string;
  action?: React.ReactNode;
  className?: string;
}

export function EmptyState({
  icon,
  title = 'No data found',
  description = '',
  action,
  className,
}: EmptyStateProps) {
  return (
    <Card className={cn('py-12', className)}>
      <div className="flex flex-col items-center justify-center text-center">
        {icon && (
          <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-muted/50">
            {icon}
          </div>
        )}
        <p className="text-sm font-medium text-card-foreground">{title}</p>
        {description && (
          <p className="mt-1 max-w-sm text-xs text-muted-foreground">{description}</p>
        )}
        {action && <div className="mt-4">{action}</div>}
      </div>
    </Card>
  );
}
