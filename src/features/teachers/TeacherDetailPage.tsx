import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { PageHeader } from '../../components/ui/page-header';
import { Button } from '../../components/ui/button';
import { Badge } from '../../components/ui/badge';
import { Avatar, AvatarFallback } from '../../components/ui/avatar';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/card';
import { LoadingSpinner } from '../../components/ui/loading-spinner';
import { ArrowLeft, BookOpen, Users, Phone, Mail, MapPin, CalendarDays } from 'lucide-react';
import type { Teacher } from '../../types/teacher';
import { fetchTeacherById } from '../../services/teacherService';

const statusColor: Record<string, 'success' | 'neutral' | 'warning'> = {
  active: 'success',
  inactive: 'neutral',
  'on-leave': 'warning',
};

export default function TeacherDetailPage() {
  const { id } = useParams<{ id: string }>();
  const [teacher, setTeacher] = useState<Teacher | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!id) return;
    fetchTeacherById(id).then((t) => { setTeacher(t); setLoading(false); });
  }, [id]);

  if (loading) return <LoadingSpinner />;

  if (!teacher) {
    return (
      <div className="space-y-6">
        <PageHeader title="Teacher Not Found" />
        <div className="rounded-xl border bg-card p-12 text-center">
          <p className="text-muted-foreground">Teacher not found</p>
          <Link to="/teachers" className="mt-2 inline-block text-sm text-primary hover:underline">Back to Teacher List</Link>
        </div>
      </div>
    );
  }

  const InfoRow = ({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) => (
    <div className="flex items-center gap-3 py-2.5 border-b border-border last:border-0">
      <span className="text-muted-foreground">{icon}</span>
      <div>
        <p className="text-xs text-muted-foreground">{label}</p>
        <p className="text-sm font-medium text-card-foreground">{value}</p>
      </div>
    </div>
  );

  return (
    <div className="space-y-6">
      <PageHeader title={teacher.name} description={`${teacher.nip} · ${teacher.subject}`}>
        <Link to="/teachers"><Button variant="outline" size="sm"><ArrowLeft className="h-4 w-4" /> Back to List</Button></Link>
      </PageHeader>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2 space-y-6">
          <Card>
            <CardHeader><CardTitle>Personal Information</CardTitle></CardHeader>
            <CardContent>
              <div className="grid gap-x-8 gap-y-1 sm:grid-cols-2">
                <InfoRow icon={<Phone className="h-4 w-4" />} label="Phone" value={teacher.phone} />
                <InfoRow icon={<Mail className="h-4 w-4" />} label="Email" value={teacher.email} />
                <InfoRow icon={<MapPin className="h-4 w-4" />} label="Address" value={teacher.address} />
                <InfoRow icon={<CalendarDays className="h-4 w-4" />} label="Joined" value={teacher.joinDate} />
                <InfoRow icon={<CalendarDays className="h-4 w-4" />} label="Birth Date" value={teacher.birthDate} />
                <InfoRow icon={<BookOpen className="h-4 w-4" />} label="Subject" value={teacher.subject} />
              </div>
            </CardContent>
          </Card>

          {teacher.className && (
            <Card>
              <CardHeader><CardTitle><Users className="h-5 w-5 inline mr-2" />Homeroom Class</CardTitle></CardHeader>
              <CardContent>
                <p className="text-card-foreground">{teacher.className}</p>
                <p className="text-sm text-muted-foreground mt-1">Assigned as homeroom teacher for this class.</p>
              </CardContent>
            </Card>
          )}
        </div>

        <div className="space-y-6">
          <Card className="text-center">
            <CardContent>
              <div className="flex flex-col items-center gap-3 pt-6">
                <Avatar size="lg">
                  <AvatarFallback>{teacher.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                </Avatar>
                <div>
                  <h3 className="text-lg font-semibold text-card-foreground">{teacher.name}</h3>
                  <p className="text-sm text-muted-foreground">{teacher.subject} Teacher</p>
                </div>
                <Badge variant={statusColor[teacher.status]}>{teacher.status}</Badge>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
