import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  User,
  LogOut,
  Settings,
  Search,
  Plus,
  GraduationCap,
  Users,
  Building2,
  GanttChartSquare,
} from 'lucide-react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Separator } from '@/components/ui/separator';
import { DateRangePicker } from '@/components/ui/date-picker';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { useAppStore } from '../../store';
import CommandMenu from './CommandMenu';
import NotificationsMenu from './NotificationsMenu';
import LogoutConfirm from './LogoutConfirm';

const ADMIN_NAME = 'Admin';

export default function Header() {
  const navigate = useNavigate();
  const periodFrom = useAppStore((s) => s.periodFrom);
  const periodTo = useAppStore((s) => s.periodTo);
  const setPeriod = useAppStore((s) => s.setPeriod);
  const [commandOpen, setCommandOpen] = useState(false);
  const [logoutOpen, setLogoutOpen] = useState(false);

  return (
    <motion.header
      className="sticky top-4 z-40"
      initial={{ opacity: 0, y: -24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="flex h-16 items-center gap-3 rounded-2xl border bg-card px-3 shadow-card sm:px-4">
        {/* Logo */}
        <div className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-secondary text-lime">
            <GanttChartSquare className="h-5 w-5" />
          </div>
          <div className="hidden sm:block">
            <h1 className="text-sm font-bold leading-tight tracking-tight text-foreground">SIS</h1>
            <p className="text-[9px] font-medium uppercase tracking-[0.18em] text-muted-foreground">
              Smart School
            </p>
          </div>
        </div>

        <Separator orientation="vertical" className="mx-1 hidden h-8 md:block" />

        {/* Greeting */}
        <div className="hidden min-w-0 md:block">
          <p className="text-[11px] leading-tight text-muted-foreground">Welcome back 👋</p>
          <h2 className="truncate text-sm font-bold tracking-tight text-foreground">
            Hello, {ADMIN_NAME}
          </h2>
        </div>

        {/* Right-side controls */}
        <div className="ml-auto flex items-center gap-2">
          {/* Command palette trigger */}
          <button
            type="button"
            onClick={() => setCommandOpen(true)}
            className="hidden h-10 w-44 items-center gap-2 rounded-full border border-border bg-muted/60 px-3 text-sm text-muted-foreground transition-colors hover:bg-muted lg:flex xl:w-56"
          >
            <Search className="h-4 w-4 shrink-0" />
            <span className="flex-1 text-left">Search...</span>
            <kbd className="pointer-events-none hidden rounded border border-border bg-background px-1.5 py-0.5 font-mono text-[10px] text-muted-foreground xl:inline">
              /
            </kbd>
          </button>

          {/* Mobile search icon */}
          <Button
            variant="ghost"
            size="icon"
            className="rounded-full lg:hidden"
            aria-label="Search"
            onClick={() => setCommandOpen(true)}
          >
            <Search className="h-5 w-5" />
          </Button>

          <DateRangePicker
            from={periodFrom}
            to={periodTo}
            onChange={setPeriod}
            className="hidden h-10 sm:flex"
          />

          {/* Quick add */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button className="h-10 gap-1.5 rounded-full">
                <Plus className="h-4 w-4" />
                <span className="hidden sm:inline">New</span>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuLabel>Quick add</DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem onClick={() => navigate('/students', { state: { openCreate: true } })}>
                <Users className="h-4 w-4" />
                New Student
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => navigate('/teachers', { state: { openCreate: true } })}>
                <GraduationCap className="h-4 w-4" />
                New Teacher
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => navigate('/classes', { state: { openCreate: true } })}>
                <Building2 className="h-4 w-4" />
                New Class
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>

          <NotificationsMenu />

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" className="flex h-10 items-center gap-2 rounded-full p-1 pr-3">
                <Avatar className="h-8 w-8">
                  <AvatarFallback className="bg-primary/10 text-sm font-bold text-primary">
                    <User className="h-4 w-4" />
                  </AvatarFallback>
                </Avatar>
                <span className="hidden text-sm font-medium text-foreground sm:block">
                  {ADMIN_NAME}
                </span>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuLabel>My Account</DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem onClick={() => navigate('/settings')}>
                <Settings className="h-4 w-4" />
                Settings
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem
                variant="destructive"
                onSelect={(e) => {
                  e.preventDefault();
                  setLogoutOpen(true);
                }}
              >
                <LogOut className="h-4 w-4" />
                Logout
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>

      <CommandMenu open={commandOpen} onOpenChange={setCommandOpen} />
      <LogoutConfirm open={logoutOpen} onOpenChange={setLogoutOpen} />
    </motion.header>
  );
}
