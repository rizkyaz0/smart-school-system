import { useState } from 'react';
import type { Student, StudentStatus } from '../../../types/student';
import StudentStatusBadge from './StudentStatusBadge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

interface Props {
  student: Student;
  onUpdate: (status: StudentStatus) => Promise<boolean>;
}

const statusOptions: StudentStatus[] = ['active', 'inactive', 'graduated', 'suspended'];

export default function StudentStatusManager({ student, onUpdate }: Props) {
  const [loading, setLoading] = useState(false);
  const [currentStatus, setCurrentStatus] = useState(student.status);

  const handleChange = async (newStatus: string) => {
    setLoading(true);
    const ok = await onUpdate(newStatus as StudentStatus);
    setLoading(false);
    if (ok) setCurrentStatus(newStatus as StudentStatus);
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Student Status</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div>
          <p className="mb-1 text-xs text-muted-foreground">Current Status</p>
          <StudentStatusBadge status={currentStatus} />
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="status-select" className="text-xs text-muted-foreground">
            Change Status
          </Label>
          <Select value={currentStatus} onValueChange={handleChange} disabled={loading}>
            <SelectTrigger id="status-select" className="w-full">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {statusOptions.map((s) => (
                <SelectItem key={s} value={s}>
                  {s.charAt(0).toUpperCase() + s.slice(1)}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </CardContent>
    </Card>
  );
}
