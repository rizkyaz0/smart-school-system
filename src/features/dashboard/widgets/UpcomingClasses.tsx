import type { UpcomingClass } from '../../../types/dashboard';
import { MapPin, Clock } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '../../../components/ui/card';

interface Props {
  data: UpcomingClass[];
}

export default function UpcomingClasses({ data }: Props) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Upcoming Classes</CardTitle>
      </CardHeader>
      <CardContent className="px-6 pb-6">
        <div className="space-y-3">
          {data.map((cls) => (
            <div
              key={cls.id}
              className="flex items-start gap-3 rounded-lg border border-border bg-muted/30 p-3 transition-colors hover:bg-muted/50"
            >
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-sm font-bold text-primary">
                {cls.room.match(/\d+/)?.[0] || '?'}
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-sm font-medium text-card-foreground">{cls.subject}</p>
                <p className="text-xs text-muted-foreground">{cls.teacher} &middot; {cls.class}</p>
                <div className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-muted-foreground">
                  <Clock className="h-3 w-3" />
                  <span>{cls.time}</span>
                  <MapPin className="h-3 w-3 ml-1" />
                  <span>{cls.room}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
