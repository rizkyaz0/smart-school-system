import type { RfidActivity } from '../../../types/dashboard';
import { Badge } from '../../../components/ui/badge';
import { Avatar, AvatarFallback } from '../../../components/ui/avatar';
import { Card, CardContent, CardHeader, CardTitle } from '../../../components/ui/card';

interface Props {
  data: RfidActivity[];
}

export default function RecentRfidActivity({ data }: Props) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center justify-between">
          <span>Recent RFID Activity</span>
          <Badge variant="success" className="text-[10px] px-2 py-0.5">Live</Badge>
        </CardTitle>
      </CardHeader>
      <CardContent className="px-6 pb-6">
        <div className="space-y-3">
          {data.map((activity) => (
            <div
              key={activity.id}
              className="flex items-center justify-between rounded-lg border border-border bg-muted/30 p-3 transition-colors hover:bg-muted/50"
            >
              <div className="flex items-center gap-3">
                <Avatar className="size-6">
                  <AvatarFallback className="text-xs">
                    {activity.student.split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase()}
                  </AvatarFallback>
                </Avatar>
                <div>
                  <p className="text-sm font-medium text-card-foreground">{activity.student}</p>
                  <p className="text-xs text-muted-foreground">
                    {activity.class}
                  </p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-xs text-muted-foreground">{activity.time}</p>
                <Badge variant={activity.status === 'on-time' ? 'success' : 'warning'}>
                  {activity.status === 'on-time' ? 'On Time' : 'Late'}
                </Badge>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
