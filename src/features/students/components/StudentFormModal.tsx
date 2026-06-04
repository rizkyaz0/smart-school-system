'use client';

import { useState } from 'react';
import { FormDialog } from '@/components/modals/FormDialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { DatePicker } from '@/components/ui/date-picker';
import type { Student, StudentGender, StudentStatus } from '@/types/student';


interface StudentFormModalProps {
  open: boolean;
  student?: Student;
  classes: string[];
  isLoading?: boolean;
  onSubmit: (data: Omit<Student, 'id'>) => void;
  onCancel: () => void;
}

const genderOptions: { value: StudentGender; label: string }[] = [
  { value: 'male', label: 'Male' },
  { value: 'female', label: 'Female' },
];

const statusOptions: { value: StudentStatus; label: string }[] = [
  { value: 'active', label: 'Active' },
  { value: 'inactive', label: 'Inactive' },
  { value: 'graduated', label: 'Graduated' },
  { value: 'suspended', label: 'Suspended' },
];

export function StudentFormModal({
  open,
  student,
  classes,
  isLoading = false,
  onSubmit,
  onCancel,
}: StudentFormModalProps) {
  const [formData, setFormData] = useState<Omit<Student, 'id'>>({
    nisn: student?.nisn || '',
    name: student?.name || '',
    gender: student?.gender || 'male',
    class: student?.class || '',
    rfidUid: student?.rfidUid || '',
    phone: student?.phone || '',
    parentName: student?.parentName || '',
    status: student?.status || 'active',
    address: student?.address || '',
    birthDate: student?.birthDate || '',
    birthPlace: student?.birthPlace || '',
    enrollmentYear: student?.enrollmentYear || new Date().getFullYear(),
  });

  const handleSubmit = () => {
    if (!formData.nisn || !formData.name || !formData.class) {
      alert('Please fill in required fields');
      return;
    }
    onSubmit(formData);
  };

  const handleCancel = () => {
    setFormData({
      nisn: student?.nisn || '',
      name: student?.name || '',
      gender: student?.gender || 'male',
      class: student?.class || '',
      rfidUid: student?.rfidUid || '',
      phone: student?.phone || '',
      parentName: student?.parentName || '',
      status: student?.status || 'active',
      address: student?.address || '',
      birthDate: student?.birthDate || '',
      birthPlace: student?.birthPlace || '',
      enrollmentYear: student?.enrollmentYear || new Date().getFullYear(),
    });
    onCancel();
  };

  return (
    <FormDialog
      open={open}
      title={student ? 'Edit Student' : 'Add New Student'}
      description={student ? 'Update student information' : 'Add a new student to the system'}
      isLoading={isLoading}
      submitLabel={student ? 'Update' : 'Create'}
      onSubmit={handleSubmit}
      onCancel={handleCancel}
      size="lg"
    >
      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="nisn">NISN *</Label>
          <Input
            id="nisn"
            placeholder="Student ID number"
            value={formData.nisn}
            onChange={(e) => setFormData({ ...formData, nisn: e.target.value })}
            disabled={isLoading || !!student}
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
          <Label htmlFor="class">Class *</Label>
          <Select value={formData.class} onValueChange={(v) => setFormData({ ...formData, class: v })}>
            <SelectTrigger id="class" disabled={isLoading}>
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
          <Label htmlFor="gender">Gender *</Label>
          <Select value={formData.gender} onValueChange={(v) => setFormData({ ...formData, gender: v as StudentGender })}>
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
          <Label htmlFor="status">Status *</Label>
          <Select value={formData.status} onValueChange={(v) => setFormData({ ...formData, status: v as StudentStatus })}>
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

        <div className="space-y-2">
          <Label htmlFor="rfidUid">RFID UID</Label>
          <Input
            id="rfidUid"
            placeholder="RFID card UID"
            value={formData.rfidUid}
            onChange={(e) => setFormData({ ...formData, rfidUid: e.target.value })}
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

        <div className="space-y-2 col-span-2">
          <Label htmlFor="parentName">Parent Name</Label>
          <Input
            id="parentName"
            placeholder="Parent/guardian name"
            value={formData.parentName}
            onChange={(e) => setFormData({ ...formData, parentName: e.target.value })}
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
          <Label htmlFor="birthPlace">Birth Place</Label>
          <Input
            id="birthPlace"
            placeholder="Birth place"
            value={formData.birthPlace}
            onChange={(e) => setFormData({ ...formData, birthPlace: e.target.value })}
            disabled={isLoading}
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

        <div className="space-y-2">
          <Label htmlFor="enrollmentYear">Enrollment Year</Label>
          <Input
            id="enrollmentYear"
            type="number"
            value={formData.enrollmentYear}
            onChange={(e) => setFormData({ ...formData, enrollmentYear: parseInt(e.target.value) })}
            disabled={isLoading}
          />
        </div>
      </div>
    </FormDialog>
  );
}
