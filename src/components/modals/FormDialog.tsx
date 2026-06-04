'use client';

import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Loader2 } from 'lucide-react';
import { cn } from '@/lib/utils';

interface FormDialogProps {
  open: boolean;
  title: string;
  description?: string;
  isLoading?: boolean;
  submitLabel?: string;
  cancelLabel?: string;
  onCancel: () => void;
  onSubmit: () => void;
  children: React.ReactNode;
  className?: string;
  size?: 'default' | 'lg';
}

export function FormDialog({
  open,
  title,
  description,
  isLoading = false,
  submitLabel = 'Save',
  cancelLabel = 'Cancel',
  onCancel,
  onSubmit,
  children,
  className,
  size = 'default',
}: FormDialogProps) {
  return (
    <Dialog open={open} onOpenChange={(isOpen) => !isOpen && onCancel()}>
      <DialogContent className={cn(
        'max-h-[90vh] overflow-y-auto',
        size === 'lg' ? 'max-w-2xl' : 'max-w-lg',
        className
      )}>
        <DialogHeader>
          <DialogTitle>{title}</DialogTitle>
          {description && <DialogDescription>{description}</DialogDescription>}
        </DialogHeader>
        
        <form onSubmit={(e) => {
          e.preventDefault();
          onSubmit();
        }} className="space-y-4">
          {children}
          
          <div className="flex justify-end gap-3 pt-4">
            <Button
              type="button"
              variant="outline"
              onClick={onCancel}
              disabled={isLoading}
            >
              {cancelLabel}
            </Button>
            <Button
              type="submit"
              disabled={isLoading}
            >
              {isLoading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Loading...
                </>
              ) : submitLabel}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
