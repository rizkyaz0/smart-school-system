'use client';

import { useState } from 'react';
import { FormDialog } from '@/components/modals/FormDialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { DatePicker } from '@/components/ui/date-picker';
import type { Teacher, TeacherGender, TeacherStatus } from '@/types/teacher';

interface TeacherFormModalProps {
  open: boolean;
  teacher?: Teacher;
  subjects: string[];
  classes: string[];
  isLoading?: boolean;
  onSubmit: (data: Omit<Teacher, 'id'>) => void;
  onCancel: () => void;
}

const genderOptions: { value: TeacherGender; label: string }[] = [
  { value: 'male', label: 'Male' },
  { value: 'female', label: 'Female' },
];

const statusOptions: { value: TeacherStatus; label: string }[] = [
  { value: 'active', label: 'Active' },
  { value: 'inactive', label: 'Inactive' },
  { value: 'on-leave', label: 'On Leave' },
];

export function TeacherFormModal({
  open,
  teacher,
  subjects,
  classes,
  isLoading = false,
  onSubmit,
  onCancel,
}: TeacherFormModalProps) {
  const [formData, setFormData] = useState<Omit<Teacher, 'id'>>({
    nip: teacher?.nip || '',
    name: teacher?.name || '',
    gender: teacher?.gender || 'male',
    subject: teacher?.subject || '',
    phone: teacher?.phone || '',
    email: teacher?.email || '',
    address: teacher?.address || '',
    status: teacher?.status || 'active',
    className: teacher?.className || '',
    joinDate: teacher?.joinDate || '',
    birthDate: teacher?.birthDate || '',
  });

  const handleSubmit = () => {
    if (!formData.nip || !formData.name || !formData.subject) {
      alert('Please fill in required fields');
      return;
    }
    onSubmit(formData);
  };

  const handleCancel = () => {
    setFormData({
      nip: teacher?.nip || '',
      name: teacher?.name || '',
      gender: teacher?.gender || 'male',
      subject: teacher?.subject || '',
      phone: teacher?.phone || '',
      email: teacher?.email || '',
      address: teacher?.address || '',
      status: teacher?.status || 'active',
      className: teacher?.className || '',
      joinDate: teacher?.joinDate || '',
      birthDate: teacher?.birthDate || '',
    });
    onCancel();
  };

  return (
    <FormDialog
      open={open}
      title={teacher ? 'Edit Teacher' : 'Add New Teacher'}
      description={teacher ? 'Update teacher information' : 'Add a new teacher to the system'}
      isLoading={isLoading}
      submitLabel={teacher ? 'Update' : 'Create'}
      onSubmit={handleSubmit}
      onCancel={handleCancel}
      size="lg"
    >
      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="nip">NIP (Teacher ID) *</Label>
          <Input
            id="nip"
            placeholder="Teacher ID number"
            value={formData.nip}
            onChange={(e) => setFormData({ ...formData, nip: e.target.value })}
            disabled={isLoading || !!teacher}
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="name">Name *</Label>
          <Input
            id="name"
            placeholder="Full name"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            disabled={isLoading}
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="subject">Subject *</Label>
          <Select value={formData.subject} onValueChange={(v) => setFormData({ ...formData, subject: v })}>
            <SelectTrigger id="subject" disabled={isLoading}>
              <SelectValue placeholder="Select subject" />
            </SelectTrigger>
            <SelectContent>
              {subjects.map((subj) => (
                <SelectItem key={subj} value={subj}>{subj}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <Label htmlFor="gender">Gender *</Label>
          <Select value={formData.gender} onValueChange={(v) => setFormData({ ...formData, gender: v as TeacherGender })}>
            <SelectTrigger id="gender" disabled={isLoading}>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {genderOptions.map((opt) => (
                <SelectItem key={opt.value} value={opt.value}>{opt.label}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <Label htmlFor="className">Class (Homeroom)</Label>
          <Select value={formData.className} onValueChange={(v) => setFormData({ ...formData, className: v })}>
            <SelectTrigger id="className" disabled={isLoading}>
              <SelectValue placeholder="Select class" />
            </SelectTrigger>
            <SelectContent>
              {classes.map((cls) => (
                <SelectItem key={cls} value={cls}>{cls}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <Label htmlFor="status">Status *</Label>
          <Select value={formData.status} onValueChange={(v) => setFormData({ ...formData, status: v as TeacherStatus })}>
            <SelectTrigger id="status" disabled={isLoading}>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {statusOptions.map((opt) => (
                <SelectItem key={opt.value} value={opt.value}>{opt.label}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2 col-span-2">
          <Label htmlFor="email">Email</Label>
          <Input
            id="email"
            type="email"
            placeholder="Email address"
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            disabled={isLoading}
          />
        </div>

        <div className="space-y-2 col-span-2">
          <Label htmlFor="phone">Phone</Label>
          <Input
            id="phone"
            placeholder="Phone number"
            value={formData.phone}
            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
            disabled={isLoading}
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="birthDate">Birth Date</Label>
          <DatePicker
            id="birthDate"
            value={formData.birthDate}
            onChange={(v) => setFormData({ ...formData, birthDate: v })}
            disabled={isLoading}
            placeholder="Select birth date"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="joinDate">Join Date</Label>
          <DatePicker
            id="joinDate"
            value={formData.joinDate}
            onChange={(v) => setFormData({ ...formData, joinDate: v })}
            disabled={isLoading}
            placeholder="Select join date"
          />
        </div>

        <div className="space-y-2 col-span-2">
          <Label htmlFor="address">Address</Label>
          <Textarea
            id="address"
            placeholder="Full address"
            value={formData.address}
            onChange={(e) => setFormData({ ...formData, address: e.target.value })}
            disabled={isLoading}
            rows={3}
          />
        </div>
      </div>
    </FormDialog>
  );
}
