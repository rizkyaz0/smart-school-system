import type { RfidScanEvent } from '../../../types/attendance';
import { Avatar, AvatarFallback } from '../../../components/ui/avatar';
import AttendanceStatusBadge from './AttendanceStatusBadge';

const borderColors: Record<string, string> = {
  present: 'border-l-emerald-500',
  late: 'border-l-amber-500',
  absent: 'border-l-rose-500',
  excused: 'border-l-blue-500',
};

export default function RfidScanCard({ event }: { event: RfidScanEvent }) {
  const time = new Date(event.timestamp).toLocaleTimeString('en-US', {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: true,
  });

  return (
    <div className={`border-l-4 rounded-lg border border-border bg-muted/20 p-4 transition-all hover:bg-muted/40 ${borderColors[event.status]}`}>
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Avatar><AvatarFallback>{event.studentName.charAt(0).toUpperCase()}</AvatarFallback></Avatar>
          <div>
            <p className="text-sm font-medium text-card-foreground">{event.studentName}</p>
            <p className="font-mono text-xs text-muted-foreground">{event.rfidUid}</p>
          </div>
        </div>
        <div className="text-right">
          <p className="text-xs text-muted-foreground">{time}</p>
          <p className="text-xs text-muted-foreground">{event.className}</p>
        </div>
      </div>
      <div className="mt-2">
        <AttendanceStatusBadge status={event.status} />
      </div>
    </div>
  );
}
