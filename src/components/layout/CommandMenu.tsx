import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  LayoutDashboard,
  Users,
  GraduationCap,
  Building2,
  BookOpen,
  ClipboardCheck,
  BarChart3,
  Settings,
  Plus,
} from 'lucide-react';
import {
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
} from '@/components/ui/command';

interface CommandMenuProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const pages = [
  { label: 'Dashboard', path: '/', icon: LayoutDashboard },
  { label: 'Students', path: '/students', icon: Users },
  { label: 'Teachers', path: '/teachers', icon: GraduationCap },
  { label: 'Classes', path: '/classes', icon: Building2 },
  { label: 'Curriculum', path: '/curriculum', icon: BookOpen },
  { label: 'Attendance', path: '/attendance', icon: ClipboardCheck },
  { label: 'Reports', path: '/reports', icon: BarChart3 },
  { label: 'Settings', path: '/settings', icon: Settings },
];

const quickAdds = [
  { label: 'New Student', path: '/students', icon: Users },
  { label: 'New Teacher', path: '/teachers', icon: GraduationCap },
  { label: 'New Class', path: '/classes', icon: Building2 },
];

export default function CommandMenu({ open, onOpenChange }: CommandMenuProps) {
  const navigate = useNavigate();

  useEffect(() => {
    const isEditable = (el: EventTarget | null) => {
      const node = el as HTMLElement | null;
      if (!node) return false;
      const tag = node.tagName;
      return tag === 'INPUT' || tag === 'TEXTAREA' || node.isContentEditable;
    };

    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.key === 'k' || e.key === 'K') && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        onOpenChange(!open);
        return;
      }
      if (e.key === '/' && !e.metaKey && !e.ctrlKey && !isEditable(e.target)) {
        e.preventDefault();
        onOpenChange(true);
      }
    };

    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [open, onOpenChange]);

  const go = (path: string, openCreate = false) => {
    onOpenChange(false);
    navigate(path, openCreate ? { state: { openCreate: true } } : undefined);
  };

  return (
    <CommandDialog open={open} onOpenChange={onOpenChange}>
      <CommandInput placeholder="Search pages or actions..." />
      <CommandList>
        <CommandEmpty>No results found.</CommandEmpty>
        <CommandGroup heading="Pages">
          {pages.map((p) => {
            const Icon = p.icon;
            return (
              <CommandItem key={p.path} value={`page ${p.label}`} onSelect={() => go(p.path)}>
                <Icon className="h-4 w-4" />
                {p.label}
              </CommandItem>
            );
          })}
        </CommandGroup>
        <CommandSeparator />
        <CommandGroup heading="Quick actions">
          {quickAdds.map((q) => {
            const Icon = q.icon;
            return (
              <CommandItem key={q.label} value={`add ${q.label}`} onSelect={() => go(q.path, true)}>
                <Plus className="h-4 w-4" />
                {q.label}
                <Icon className="ml-auto h-4 w-4 text-muted-foreground" />
              </CommandItem>
            );
          })}
        </CommandGroup>
      </CommandList>
    </CommandDialog>
  );
}
