import { useState } from 'react';
import { motion } from 'framer-motion';
import { NavLink, useLocation } from 'react-router-dom';
import {
  LayoutDashboard,
  Users,
  GraduationCap,
  Building2,
  BookOpen,
  ClipboardCheck,
  BarChart3,
  Settings,
  LogOut,
  GanttChartSquare,
  MoreHorizontal,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { Sheet, SheetContent } from '@/components/ui/sheet';
import { Button } from '@/components/ui/button';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from '@/components/ui/tooltip';
import { cn } from '@/lib/utils';
import LogoutConfirm from './LogoutConfirm';

interface NavItem {
  path: string;
  label: string;
  icon: LucideIcon;
}

const navItems: NavItem[] = [
  { path: '/', label: 'Dashboard', icon: LayoutDashboard },
  { path: '/students', label: 'Students', icon: Users },
  { path: '/teachers', label: 'Teachers', icon: GraduationCap },
  { path: '/classes', label: 'Classes', icon: Building2 },
  { path: '/curriculum', label: 'Curriculum', icon: BookOpen },
  { path: '/attendance', label: 'Attendance', icon: ClipboardCheck },
  { path: '/reports', label: 'Reports', icon: BarChart3 },
];

const bottomItems: NavItem[] = [
  { path: '/settings', label: 'Settings', icon: Settings },
];

/** Most-used destinations surfaced on the mobile floating bottom bar. */
const mobileBarItems: NavItem[] = [
  { path: '/', label: 'Dashboard', icon: LayoutDashboard },
  { path: '/students', label: 'Students', icon: Users },
  { path: '/teachers', label: 'Teachers', icon: GraduationCap },
  { path: '/attendance', label: 'Attendance', icon: ClipboardCheck },
];

function isItemActive(pathname: string, path: string): boolean {
  if (path === '/') return pathname === '/';
  return pathname.startsWith(path);
}

/** Compact icon-only rail item used on desktop. Labels surface as tooltips. */
function RailItem({ item, active }: { item: NavItem; active: boolean }) {
  const Icon = item.icon;
  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <NavLink
          to={item.path}
          aria-label={item.label}
          className={cn(
            'relative flex h-12 w-12 items-center justify-center rounded-2xl transition-colors',
            active
              ? 'text-secondary-foreground'
              : 'text-muted-foreground hover:bg-muted hover:text-foreground',
          )}
        >
          {active && (
            <motion.span
              layoutId="rail-active"
              className="absolute inset-0 rounded-2xl bg-secondary shadow-sm"
              transition={{ type: 'spring', stiffness: 400, damping: 32 }}
            />
          )}
          <Icon className="relative z-10 h-5 w-5" strokeWidth={1.75} />
        </NavLink>
      </TooltipTrigger>
      <TooltipContent side="right" sideOffset={8}>
        {item.label}
      </TooltipContent>
    </Tooltip>
  );
}

interface SidebarProps {
  mobileOpen?: boolean;
  onMobileClose?: () => void;
  onMobileOpen?: () => void;
}

export default function Sidebar({ mobileOpen, onMobileClose, onMobileOpen }: SidebarProps) {
  const location = useLocation();
  const [logoutOpen, setLogoutOpen] = useState(false);

  /* ---- Desktop icon rail: separate floating card, sticky ---- */
  const rail = (
    <TooltipProvider delayDuration={150}>
      <motion.aside
        className="sticky top-[88px] z-10 hidden h-[calc(100vh-104px)] w-[88px] shrink-0 lg:block"
        initial={{ opacity: 0, x: -24 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="flex h-full flex-col items-center rounded-2xl border bg-card py-5 shadow-card">
          <nav className="flex flex-1 flex-col items-center gap-1.5">
            {navItems.map((item) => (
              <RailItem
                key={item.path}
                item={item}
                active={isItemActive(location.pathname, item.path)}
              />
            ))}
          </nav>

          <div className="mt-auto flex flex-col items-center gap-1.5 border-t border-border pt-4">
            {bottomItems.map((item) => (
              <RailItem
                key={item.path}
                item={item}
                active={isItemActive(location.pathname, item.path)}
              />
            ))}
            <Tooltip>
              <TooltipTrigger asChild>
                <Button
                  variant="ghost"
                  size="icon"
                  aria-label="Logout"
                  onClick={() => setLogoutOpen(true)}
                  className="h-12 w-12 rounded-2xl text-muted-foreground hover:bg-muted hover:text-destructive"
                >
                  <LogOut className="h-5 w-5" strokeWidth={1.75} />
                </Button>
              </TooltipTrigger>
              <TooltipContent side="right" sideOffset={8}>
                Logout
              </TooltipContent>
            </Tooltip>
          </div>
        </div>
      </motion.aside>
    </TooltipProvider>
  );

  /* ---- Mobile drawer (labelled) ---- */
  const mobileNav = (
    <div className="flex h-full flex-col">
      <div className="flex h-16 items-center gap-3 border-b border-border px-5">
        <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-secondary text-lime">
          <GanttChartSquare className="h-5 w-5" />
        </div>
        <div>
          <h1 className="text-sm font-bold tracking-tight text-foreground">SIS</h1>
          <p className="text-[9px] font-medium uppercase tracking-[0.2em] text-muted-foreground">
            Smart School System
          </p>
        </div>
      </div>
      <nav className="flex-1 space-y-1 overflow-y-auto p-3">
        {[...navItems, ...bottomItems].map((item) => {
          const Icon = item.icon;
          const active = isItemActive(location.pathname, item.path);
          return (
            <NavLink
              key={item.path}
              to={item.path}
              onClick={onMobileClose}
              className={cn(
                'flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors',
                active
                  ? 'bg-secondary text-secondary-foreground'
                  : 'text-muted-foreground hover:bg-muted hover:text-foreground',
              )}
            >
              <Icon className="h-5 w-5 shrink-0" strokeWidth={1.75} />
              <span>{item.label}</span>
            </NavLink>
          );
        })}
      </nav>
      <div className="border-t border-border p-3">
        <Button
          variant="ghost"
          onClick={() => setLogoutOpen(true)}
          className="w-full justify-start gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-muted-foreground hover:bg-muted hover:text-destructive"
        >
          <LogOut className="h-5 w-5 shrink-0" strokeWidth={1.75} />
          <span>Logout</span>
        </Button>
      </div>
    </div>
  );

  /* ---- Mobile floating bottom bar ---- */
  const bottomBar = (
    <motion.nav
      className="fixed inset-x-0 bottom-4 z-40 flex justify-center px-4 lg:hidden"
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="flex items-center gap-1 rounded-full border bg-card/95 p-1.5 shadow-floating backdrop-blur supports-[backdrop-filter]:bg-card/80">
        {mobileBarItems.map((item) => {
          const Icon = item.icon;
          const active = isItemActive(location.pathname, item.path);
          return (
            <NavLink
              key={item.path}
              to={item.path}
              aria-label={item.label}
              className={cn(
                'relative flex h-11 w-11 items-center justify-center rounded-full transition-colors',
                active
                  ? 'text-secondary-foreground'
                  : 'text-muted-foreground hover:bg-muted hover:text-foreground',
              )}
            >
              {active && (
                <motion.span
                  layoutId="bottombar-active"
                  className="absolute inset-0 rounded-full bg-secondary"
                  transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                />
              )}
              <Icon className="relative z-10 h-5 w-5" strokeWidth={1.75} />
            </NavLink>
          );
        })}
        <Button
          variant="ghost"
          size="icon"
          aria-label="More menu"
          onClick={onMobileOpen}
          className="h-11 w-11 rounded-full text-muted-foreground hover:bg-muted hover:text-foreground"
        >
          <MoreHorizontal className="h-5 w-5" />
        </Button>
      </div>
    </motion.nav>
  );

  return (
    <>
      {rail}
      {bottomBar}
      <Sheet open={mobileOpen} onOpenChange={(open: boolean) => (open ? onMobileOpen?.() : onMobileClose?.())}>
        <SheetContent side="left" className="w-72 max-w-[85vw] p-0" showCloseButton>
          {mobileNav}
        </SheetContent>
      </Sheet>
      <LogoutConfirm open={logoutOpen} onOpenChange={setLogoutOpen} />
    </>
  );
}
