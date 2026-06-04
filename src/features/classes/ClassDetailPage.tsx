import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { PageHeader } from '../../components/ui/page-header';
import { Button } from '../../components/ui/button';
import { Badge } from '../../components/ui/badge';
import { Card, CardHeader, CardTitle, CardContent } from '../../components/ui/card';
import { LoadingSpinner } from '../../components/ui/loading-spinner';
import { Avatar, AvatarFallback } from '../../components/ui/avatar';
import { ArrowLeft, Users, MapPin, Clock, User } from 'lucide-react';
import type { ClassDetail } from '../../types/class';
import { fetchClassById } from '../../services/classService';

const statusColor: Record<string, 'success' | 'warning' | 'neutral'> = {
  active: 'success',
  inactive: 'neutral',
  archived: 'neutral',
};

export default function ClassDetailPage() {
  const { id } = useParams<{ id: string }>();
  const [classDetail, setClassDetail] = useState<ClassDetail | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!id) return;
    fetchClassById(id).then((c) => { setClassDetail(c); setLoading(false); });
  }, [id]);

  if (loading) return <LoadingSpinner />;

  if (!classDetail) {
    return (
      <div className="space-y-6">
        <PageHeader title="Class Not Found" />
        <div className="rounded-xl border bg-card p-12 text-center">
          <p className="text-muted-foreground">Class not found</p>
          <Link to="/classes" className="mt-2 inline-block text-sm text-primary hover:underline">Back to Class List</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <PageHeader title={classDetail.name} description={`Grade ${classDetail.grade} · ${classDetail.shift} Shift`}>
        <Link to="/classes"><Button variant="outline" size="sm"><ArrowLeft className="h-4 w-4" /> Back to List</Button></Link>
      </PageHeader>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2 space-y-6">
          {classDetail.studentList.length > 0 && (
            <Card>
              <CardHeader><CardTitle><Users className="h-5 w-5 inline mr-2" />Students ({classDetail.studentList.length})</CardTitle></CardHeader>
              <CardContent>
                <div className="divide-y divide-border">
                  {classDetail.studentList.map((s) => {
                    const initials = s.name.split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase();
                    return (
                      <div key={s.id} className="flex items-center gap-3 py-2.5">
                        <Avatar size="sm">
                          <AvatarFallback>{initials}</AvatarFallback>
                        </Avatar>
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium text-card-foreground truncate">{s.name}</p>
                          <p className="text-xs text-muted-foreground">{s.nisn}</p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </CardContent>
            </Card>
          )}
        </div>

        <div className="space-y-6">
          <Card>
            <CardHeader><CardTitle>Class Information</CardTitle></CardHeader>
            <CardContent>
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <User className="h-4 w-4 text-muted-foreground" />
                <div>
                  <p className="text-xs text-muted-foreground">Homeroom Teacher</p>
                  <p className="text-sm font-medium text-card-foreground">{classDetail.homeroomTeacher}</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <MapPin className="h-4 w-4 text-muted-foreground" />
                <div>
                  <p className="text-xs text-muted-foreground">Room</p>
                  <p className="text-sm font-medium text-card-foreground">{classDetail.room}</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Users className="h-4 w-4 text-muted-foreground" />
                <div>
                  <p className="text-xs text-muted-foreground">Total Students</p>
                  <p className="text-sm font-medium text-card-foreground">{classDetail.totalStudents}</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Clock className="h-4 w-4 text-muted-foreground" />
                <div>
                  <p className="text-xs text-muted-foreground">Shift</p>
                  <p className="text-sm font-medium text-card-foreground">{classDetail.shift}</p>
                </div>
              </div>
              <div>
                <Badge variant={statusColor[classDetail.status]}>{classDetail.status}</Badge>
              </div>
            </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
