import { useEffect, useRef } from 'react';
import { useRfidFeedStore } from '../../../store/rfidStore';
import { Badge } from '../../../components/ui/badge';
import { EmptyState } from '../../../components/ui/empty-state';
import { Rss } from 'lucide-react';
import RfidScanCard from './RfidScanCard';

export default function LiveRfidFeed() {
  const events = useRfidFeedStore((s) => s.events);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = 0;
    }
  }, [events.length]);

  return (
    <div className="rounded-2xl border bg-card shadow-card">
      <div className="flex items-center justify-between border-b border-border px-5 py-4">
        <div className="flex items-center gap-2">
          <h3 className="text-base font-semibold text-card-foreground">RFID Scan Feed</h3>
          <Badge variant="success">LIVE</Badge>
        </div>
        <p className="text-xs text-muted-foreground">{events.length} events</p>
      </div>
      <div ref={scrollRef} className="max-h-[600px] space-y-2 overflow-y-auto p-4">
        {events.length === 0 ? (
          <EmptyState
            icon={<Rss className="h-6 w-6 text-muted-foreground" />}
            title="Waiting for RFID scans..."
            description="Start the simulator to see live events"
          />
        ) : (
          events.map((event) => <RfidScanCard key={event.id} event={event} />)
        )}
      </div>
    </div>
  );
}
