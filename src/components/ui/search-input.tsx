import { Search } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Input } from './input';

interface SearchInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  onSearch?: () => void;
}

export function SearchInput({ onSearch, className, ...props }: SearchInputProps) {
  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') onSearch?.();
    props.onKeyDown?.(e);
  };

  return (
    <div className="relative min-w-[180px] flex-1">
      <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
      <Input
        className={cn('pl-10', className)}
        onKeyDown={handleKeyDown}
        {...props}
      />
    </div>
  );
}
