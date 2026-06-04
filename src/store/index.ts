import { create } from 'zustand';

function defaultPeriod() {
  const now = new Date();
  const first = new Date(now.getFullYear(), now.getMonth(), 1);
  const iso = (d: Date) => d.toISOString().slice(0, 10);
  return { from: iso(first), to: iso(now) };
}

interface AppState {
  sidebarOpen: boolean;
  toggleSidebar: () => void;
  setSidebarOpen: (open: boolean) => void;
  /** Global reporting period driven by the header date-range pill. */
  periodFrom: string;
  periodTo: string;
  setPeriod: (range: { from: string; to: string }) => void;
}

const initialPeriod = defaultPeriod();

export const useAppStore = create<AppState>((set) => ({
  sidebarOpen: false,
  toggleSidebar: () => set((state) => ({ sidebarOpen: !state.sidebarOpen })),
  setSidebarOpen: (open) => set({ sidebarOpen: open }),
  periodFrom: initialPeriod.from,
  periodTo: initialPeriod.to,
  setPeriod: ({ from, to }) => set({ periodFrom: from, periodTo: to }),
}));
