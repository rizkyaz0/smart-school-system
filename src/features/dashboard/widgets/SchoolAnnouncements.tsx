import type { Announcement } from '../../../types/dashboard';
import { Badge } from '../../../components/ui/badge';
import { Button } from '../../../components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../../../components/ui/card';

interface Props {
  data: Announcement[];
}

const priorityVariant: Record<string, 'danger' | 'info' | 'neutral'> = {
  high: 'danger',
  normal: 'info',
  low: 'neutral',
};

export default function SchoolAnnouncements({ data }: Props) {
  return (
    <Card>
      <CardHeader className="flex-row items-center justify-between">
        <CardTitle>School Announcements</CardTitle>
        <Button variant="link" size="sm" className="h-auto p-0 text-xs">View All</Button>
      </CardHeader>
      <CardContent className="px-6 pb-6">
        <div className="space-y-4">
          {data.map((announcement) => (
            <div key={announcement.id} className="border-b border-border pb-4 last:border-0 last:pb-0">
              <div className="mb-1 flex items-center gap-2">
                <Badge variant={priorityVariant[announcement.priority]}>
                  {announcement.priority}
                </Badge>
                <span className="text-xs text-muted-foreground">{announcement.date}</span>
              </div>
              <h4 className="text-sm font-semibold text-card-foreground">{announcement.title}</h4>
              <p className="mt-1 text-xs text-muted-foreground leading-relaxed">{announcement.content}</p>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
