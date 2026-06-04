import type { Student } from '../../../types/student';
import { Avatar, AvatarFallback } from '../../../components/ui/avatar';
import StudentStatusBadge from './StudentStatusBadge';

function getInitials(name: string): string {
  return name
    .split(' ')
    .map((n) => n[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();
}

interface Props {
  student: Student;
}

export default function StudentProfile({ student }: Props) {
  return (
    <div className="rounded-2xl border bg-card p-6 shadow-card">
      <div className="flex flex-col items-center gap-4 sm:flex-row sm:items-start">
        <Avatar className="h-12 w-12">
          <AvatarFallback>{getInitials(student.name)}</AvatarFallback>
        </Avatar>
        <div className="text-center sm:text-left">
          <h2 className="text-xl font-bold text-card-foreground">{student.name}</h2>
          <p className="text-sm text-muted-foreground">{student.id} · {student.nisn}</p>
          <div className="mt-2 flex flex-wrap justify-center gap-2 sm:justify-start">
            <StudentStatusBadge status={student.status} />
            <span className="rounded-md bg-muted px-2.5 py-0.5 text-xs font-medium text-muted-foreground">
              {student.class}
            </span>
            <span className="rounded-md bg-muted px-2.5 py-0.5 text-xs font-medium capitalize text-muted-foreground">
              {student.gender}
            </span>
          </div>
        </div>
      </div>

      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <DetailField label="NISN" value={student.nisn} />
        <DetailField label="Birth Place & Date" value={`${student.birthPlace}, ${student.birthDate}`} />
        <DetailField label="Phone" value={student.phone} />
        <DetailField label="Parent/Guardian" value={student.parentName} />
        <DetailField label="RFID UID" value={student.rfidUid} />
        <DetailField label="Enrollment Year" value={String(student.enrollmentYear)} />
        <div className="sm:col-span-2">
          <DetailField label="Address" value={student.address} />
        </div>
      </div>
    </div>
  );
}

function DetailField({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider">{label}</p>
      <p className="mt-0.5 text-sm text-card-foreground">{value}</p>
    </div>
  );
}
