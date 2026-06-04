import { useEffect } from 'react';
import { PageHeader } from '../../components/ui/page-header';
import { Button } from '../../components/ui/button';
import { Badge } from '../../components/ui/badge';
import { startRfidSimulator, stopRfidSimulator } from '../../services/rfidGenerator';
import { useRfidFeedStore } from '../../store/rfidStore';
import LiveRfidFeed from './components/LiveRfidFeed';
import AttendanceStatsCards from './components/AttendanceStatsCards';

export default function LiveAttendancePage() {
  const isRunning = useRfidFeedStore((s) => s.isRunning);
  const clearEvents = useRfidFeedStore((s) => s.clearEvents);

  useEffect(() => {
    startRfidSimulator(2500);
    return () => stopRfidSimulator();
  }, []);

  return (
    <div className="space-y-6">
      <PageHeader
        title="Live Attendance Monitoring"
        description="Real-time RFID scan feed from connected readers."
      >
        <Badge variant={isRunning ? 'success' : 'neutral'}>
          {isRunning ? 'Simulator Active' : 'Stopped'}
        </Badge>
        <Button variant="outline" size="sm" onClick={clearEvents}>Clear Feed</Button>
      </PageHeader>

      <AttendanceStatsCards />

      <LiveRfidFeed />
    </div>
  );
}
