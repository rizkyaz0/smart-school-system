import { useState, useEffect } from 'react';
import { PageHeader } from '../../components/ui/page-header';
import { Card, CardHeader, CardTitle, CardContent } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { SkeletonLoader } from '../../components/modals/SkeletonLoader';
import { Badge } from '../../components/ui/badge';
import { Input } from '../../components/ui/input';
import { Label } from '../../components/ui/label';
import { Switch } from '../../components/ui/switch';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../../components/ui/select';
import { Save, Building2, BellRing, Fingerprint, Clock } from 'lucide-react';
import type { AppSettings } from '../../types/settings';
import { apiFetchSettings, apiUpdateSettings } from '../../services/api';

export default function SettingsPage() {
  const [settings, setSettings] = useState<AppSettings | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    apiFetchSettings().then((s) => { setSettings(s); setLoading(false); });
  }, []);

  const updateGeneral = <K extends keyof AppSettings['general']>(key: K, value: AppSettings['general'][K]) => {
    if (!settings) return;
    setSettings({ ...settings, general: { ...settings.general, [key]: value } });
  };

  const updateAcademic = <K extends keyof AppSettings['academic']>(key: K, value: AppSettings['academic'][K]) => {
    if (!settings) return;
    setSettings({ ...settings, academic: { ...settings.academic, [key]: value } });
  };

  const updateNotification = <K extends keyof AppSettings['notifications']>(key: K, value: AppSettings['notifications'][K]) => {
    if (!settings) return;
    setSettings({ ...settings, notifications: { ...settings.notifications, [key]: value } });
  };

  const handleSave = async () => {
    if (!settings) return;
    setSaving(true);
    await apiUpdateSettings(settings);
    setSaving(false);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  if (loading) return <SkeletonLoader type="form" count={4} />;
  if (!settings) return null;

  return (
    <div className="space-y-6">
      <PageHeader title="Settings" description="System configuration and preferences." />

      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <div className="flex items-center gap-2"><Building2 className="h-5 w-5 text-muted-foreground" /><CardTitle>School Information</CardTitle></div>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="space-y-1.5">
                <Label htmlFor="schoolName">School Name</Label>
                <Input id="schoolName" value={settings.general.schoolName} onChange={(e) => updateGeneral('schoolName', e.target.value)} />
              </div>
              <div className="space-y-1.5">
                <Label>Academic Year</Label>
                <Select value={settings.general.academicYear} onValueChange={(value) => updateGeneral('academicYear', value)}>
                  <SelectTrigger className="w-full">
                    <SelectValue placeholder="Select academic year" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="2024/2025">2024/2025</SelectItem>
                    <SelectItem value="2025/2026">2025/2026</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-1.5">
                <Label>Semester</Label>
                <Select value={settings.general.semester} onValueChange={(value) => updateGeneral('semester', value)}>
                  <SelectTrigger className="w-full">
                    <SelectValue placeholder="Select semester" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Odd">Odd</SelectItem>
                    <SelectItem value="Even">Even</SelectItem>
                    <SelectItem value="Genap">Genap</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="phone">Phone</Label>
                <Input id="phone" value={settings.general.phone} onChange={(e) => updateGeneral('phone', e.target.value)} />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <div className="flex items-center gap-2"><Clock className="h-5 w-5 text-muted-foreground" /><CardTitle>Academic Settings</CardTitle></div>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="space-y-1.5">
                <Label htmlFor="passingGrade">Passing Grade</Label>
                <Input id="passingGrade" type="number" value={settings.academic.passingGrade} onChange={(e) => updateAcademic('passingGrade', Number(e.target.value))} />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="maxStudents">Max Students Per Class</Label>
                <Input id="maxStudents" type="number" value={settings.academic.maxStudentsPerClass} onChange={(e) => updateAcademic('maxStudentsPerClass', Number(e.target.value))} />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="attendanceThreshold">Attendance Threshold (%)</Label>
                <Input id="attendanceThreshold" type="number" value={settings.academic.attendanceThreshold} onChange={(e) => updateAcademic('attendanceThreshold', Number(e.target.value))} />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <div className="flex items-center gap-2"><Fingerprint className="h-5 w-5 text-muted-foreground" /><CardTitle>RFID Device</CardTitle></div>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="space-y-1.5">
                <Label htmlFor="deviceId">Device ID</Label>
                <Input id="deviceId" value="RFID-GATE-01" disabled />
              </div>
              <div className="flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-green-500" />
                <span className="text-sm text-muted-foreground">Connected</span>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <div className="flex items-center gap-2"><BellRing className="h-5 w-5 text-muted-foreground" /><CardTitle>Notifications</CardTitle></div>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {([
                { key: 'emailNotifications' as const, label: 'Email Notifications' },
                { key: 'smsNotifications' as const, label: 'SMS Notifications' },
                { key: 'pushNotifications' as const, label: 'Push Notifications' },
                { key: 'attendanceAlert' as const, label: 'Attendance Alerts' },
                { key: 'gradeAlert' as const, label: 'Grade Alerts' },
              ]).map(({ key, label }) => (
                <div key={key} className="flex items-center justify-between">
                  <Label htmlFor={`notif-${key}`} className="text-sm font-normal text-card-foreground">
                    {label}
                  </Label>
                  <Switch
                    id={`notif-${key}`}
                    checked={settings.notifications[key]}
                    onCheckedChange={(checked) => updateNotification(key, checked)}
                  />
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="flex items-center justify-end gap-3">
        {saved && <Badge variant="success">Settings saved</Badge>}
        <Button onClick={handleSave} disabled={saving}>
          <Save className="h-4 w-4 mr-1" />
          {saving ? 'Saving...' : 'Save Settings'}
        </Button>
      </div>
    </div>
  );
}
