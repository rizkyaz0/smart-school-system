import { useState } from 'react';
import { Loader2 } from 'lucide-react';
import { toast } from 'sonner';
import type { Student } from '../../../types/student';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';

interface Props {
  student: Student;
  onAssign: (rfidUid: string) => Promise<boolean>;
}

export default function RfidAssignment({ student, onAssign }: Props) {
  const [rfid, setRfid] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!rfid.trim()) return;
    setLoading(true);
    const ok = await onAssign(rfid.trim().toUpperCase());
    setLoading(false);
    if (ok) {
      toast.success('RFID card assigned successfully!');
      setRfid('');
    } else {
      toast.error('Failed to assign RFID. Try again.');
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>RFID Card Assignment</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="mb-4 rounded-lg bg-muted/50 p-3">
          <p className="text-xs text-muted-foreground">Current RFID UID</p>
          <p className="font-mono text-sm font-medium text-card-foreground">
            {student.rfidUid || 'Not assigned'}
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-3">
          <div className="space-y-1.5">
            <Label htmlFor="rfid-uid" className="text-xs text-muted-foreground">
              New RFID UID
            </Label>
            <Input
              id="rfid-uid"
              value={rfid}
              onChange={(e) => setRfid(e.target.value.toUpperCase())}
              placeholder="e.g. A1B2C3D4"
              className="font-mono uppercase"
              maxLength={8}
            />
          </div>
          <Button type="submit" disabled={loading || !rfid.trim()} className="w-full">
            {loading && <Loader2 className="h-4 w-4 animate-spin" />}
            {loading ? 'Assigning...' : 'Assign RFID Card'}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
