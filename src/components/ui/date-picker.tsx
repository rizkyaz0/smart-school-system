'use client';

import * as React from 'react';
import { format, parseISO, isValid } from 'date-fns';
import { CalendarIcon } from 'lucide-react';
import type { DateRange } from 'react-day-picker';

import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Calendar } from '@/components/ui/calendar';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover';

/** Parse an ISO `yyyy-MM-dd` string into a Date (or undefined). */
function parse(value?: string): Date | undefined {
  if (!value) return undefined;
  const d = parseISO(value);
  return isValid(d) ? d : undefined;
}

/** Serialize a Date back to ISO `yyyy-MM-dd`. */
function serialize(date?: Date): string {
  return date ? format(date, 'yyyy-MM-dd') : '';
}

interface DatePickerProps {
  value?: string;
  onChange: (value: string) => void;
  placeholder?: string;
  disabled?: boolean;
  id?: string;
  className?: string;
}

export function DatePicker({
  value,
  onChange,
  placeholder = 'Pick a date',
  disabled,
  id,
  className,
}: DatePickerProps) {
  const [open, setOpen] = React.useState(false);
  const selected = parse(value);

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button
          id={id}
          variant="outline"
          disabled={disabled}
          className={cn(
            'w-full justify-start text-left font-normal',
            !selected && 'text-muted-foreground',
            className,
          )}
        >
          <CalendarIcon className="mr-2 h-4 w-4 shrink-0" />
          {selected ? format(selected, 'dd MMM yyyy') : placeholder}
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-auto p-0" align="start">
        <Calendar
          mode="single"
          selected={selected}
          captionLayout="dropdown"
          autoFocus
          onSelect={(date) => {
            onChange(serialize(date));
            setOpen(false);
          }}
        />
      </PopoverContent>
    </Popover>
  );
}

interface DateRangePickerProps {
  from?: string;
  to?: string;
  onChange: (range: { from: string; to: string }) => void;
  placeholder?: string;
  disabled?: boolean;
  id?: string;
  className?: string;
  align?: 'start' | 'center' | 'end';
}

export function DateRangePicker({
  from,
  to,
  onChange,
  placeholder = 'Pick a date range',
  disabled,
  id,
  className,
  align = 'end',
}: DateRangePickerProps) {
  const [open, setOpen] = React.useState(false);
  const range: DateRange | undefined = parse(from)
    ? { from: parse(from), to: parse(to) }
    : undefined;

  const label = (() => {
    const f = parse(from);
    const t = parse(to);
    if (f && t) return `${format(f, 'dd MMM yyyy')} – ${format(t, 'dd MMM yyyy')}`;
    if (f) return format(f, 'dd MMM yyyy');
    return placeholder;
  })();

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button
          id={id}
          variant="outline"
          disabled={disabled}
          className={cn(
            'justify-start gap-2 rounded-full font-normal',
            !parse(from) && 'text-muted-foreground',
            className,
          )}
        >
          <CalendarIcon className="h-4 w-4 shrink-0" />
          <span className="truncate">{label}</span>
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-auto p-0" align={align}>
        <Calendar
          mode="range"
          selected={range}
          numberOfMonths={2}
          captionLayout="dropdown"
          autoFocus
          onSelect={(r) =>
            onChange({ from: serialize(r?.from), to: serialize(r?.to) })
          }
        />
      </PopoverContent>
    </Popover>
  );
}
