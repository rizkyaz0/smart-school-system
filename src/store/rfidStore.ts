import { create } from 'zustand';
import type { RfidScanEvent } from '../types/attendance';

interface RfidFeedState {
  events: RfidScanEvent[];
  isRunning: boolean;
  addEvent: (event: RfidScanEvent) => void;
  clearEvents: () => void;
  setRunning: (running: boolean) => void;
}

export const useRfidFeedStore = create<RfidFeedState>((set) => ({
  events: [],
  isRunning: false,
  addEvent: (event) =>
    set((state) => ({
      events: [event, ...state.events].slice(0, 100),
    })),
  clearEvents: () => set({ events: [] }),
  setRunning: (isRunning) => set({ isRunning }),
}));
