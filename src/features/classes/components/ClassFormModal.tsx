'use client';

import { useState } from 'react';
import { FormDialog } from '@/components/modals/FormDialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import type { ClassItem, ClassStatus } from '@/types/class';

interface ClassFormModalProps {
  open: boolean;
  classItem?: ClassItem;
  grades: string[];
  isLoading?: boolean;
  onSubmit: (data: Omit<ClassItem, 'id'>) => void;
  onCancel: () => void;
}

const statusOptions: { value: ClassStatus; label: string }[] = [
  { value: 'active', label: 'Active' },
  { value: 'inactive', label: 'Inactive' },
  { value: 'archived', label: 'Archived' },
];

export function ClassFormModal({
  open,
  classItem,
  grades,
  isLoading = false,
  onSubmit,
  onCancel,
}: ClassFormModalProps) {
  const [formData, setFormData] = useState<Omit<ClassItem, 'id'>>({
    name: classItem?.name || '',
    grade: classItem?.grade || '',
    homeroomTeacher: classItem?.homeroomTeacher || '',
    homeroomTeacherId: classItem?.homeroomTeacherId || '',
    totalStudents: classItem?.totalStudents || 0,
    totalSubjects: classItem?.totalSubjects || 0,
    status: classItem?.status || 'active',
    room: classItem?.room || '',
    shift: classItem?.shift || '',
  });

  const handleSubmit = () => {
    if (!formData.name || !formData.grade || !formData.room) {
      alert('Please fill in required fields');
      return;
    }
    onSubmit(formData);
  };

  const handleCancel = () => {
    setFormData({
      name: classItem?.name || '',
      grade: classItem?.grade || '',
      homeroomTeacher: classItem?.homeroomTeacher || '',
      homeroomTeacherId: classItem?.homeroomTeacherId || '',
      totalStudents: classItem?.totalStudents || 0,
      totalSubjects: classItem?.totalSubjects || 0,
      status: classItem?.status || 'active',
      room: classItem?.room || '',
      shift: classItem?.shift || '',
    });
    onCancel();
  };

  return (
    <FormDialog
      open={open}
      title={classItem ? 'Edit Class' : 'Add New Class'}
      description={classItem ? 'Update class information' : 'Add a new class to the system'}
      isLoading={isLoading}
      submitLabel={classItem ? 'Update' : 'Create'}
      onSubmit={handleSubmit}
      onCancel={handleCancel}
      size="lg"
    >
      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="name">Class Name *</Label>
          <Input
            id="name"
            placeholder="e.g., 10-A, 11-B"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            disabled={isLoading}
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="grade">Grade *</Label>
          <Select value={formData.grade} onValueChange={(v) => setFormData({ ...formData, grade: v })}>
            <SelectTrigger id="grade" disabled={isLoading}>
              <SelectValue placeholder="Select grade" />
            </SelectTrigger>
            <SelectContent>
              {grades.map((g) => (
                <SelectItem key={g} value={g}>{g}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <Label htmlFor="room">Room *</Label>
          <Input
            id="room"
            placeholder="Room number"
            value={formData.room}
            onChange={(e) => setFormData({ ...formData, room: e.target.value })}
            disabled={isLoading}
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="shift">Shift</Label>
          <Select value={formData.shift} onValueChange={(v) => setFormData({ ...formData, shift: v })}>
            <SelectTrigger id="shift" disabled={isLoading}>
              <SelectValue placeholder="Select shift" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="morning">Morning</SelectItem>
              <SelectItem value="afternoon">Afternoon</SelectItem>
              <SelectItem value="evening">Evening</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <Label htmlFor="homeroomTeacher">Homeroom Teacher</Label>
          <Input
            id="homeroomTeacher"
            placeholder="Teacher name"
            value={formData.homeroomTeacher}
            onChange={(e) => setFormData({ ...formData, homeroomTeacher: e.target.value })}
            disabled={isLoading}
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="homeroomTeacherId">Teacher ID</Label>
          <Input
            id="homeroomTeacherId"
            placeholder="Teacher ID"
            value={formData.homeroomTeacherId}
            onChange={(e) => setFormData({ ...formData, homeroomTeacherId: e.target.value })}
            disabled={isLoading}
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="totalStudents">Total Students</Label>
          <Input
            id="totalStudents"
            type="number"
            value={formData.totalStudents}
            onChange={(e) => setFormData({ ...formData, totalStudents: parseInt(e.target.value) || 0 })}
            disabled={isLoading}
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="totalSubjects">Total Subjects</Label>
          <Input
            id="totalSubjects"
            type="number"
            value={formData.totalSubjects}
            onChange={(e) => setFormData({ ...formData, totalSubjects: parseInt(e.target.value) || 0 })}
            disabled={isLoading}
          />
        </div>

        <div className="space-y-2 col-span-2">
          <Label htmlFor="status">Status *</Label>
          <Select value={formData.status} onValueChange={(v) => setFormData({ ...formData, status: v as ClassStatus })}>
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
      </div>
    </FormDialog>
  );
}
