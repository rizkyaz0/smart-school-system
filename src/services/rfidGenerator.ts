import { rfidStudentPool, generateMockScans } from '../mocks/attendance';
import { useRfidFeedStore } from '../store/rfidStore';
import type { RfidScanEvent, AttendanceStatus } from '../types/attendance';

let intervalId: ReturnType<typeof setInterval> | null = null;

function generateSingleScan(): RfidScanEvent {
  const student = rfidStudentPool[Math.floor(Math.random() * rfidStudentPool.length)];
  const now = new Date();
  const timestamp = now.toISOString();
  const statuses: AttendanceStatus[] = ['present', 'present', 'present', 'present', 'late'];
  const status = statuses[Math.floor(Math.random() * statuses.length)];

  return {
    id: `rfid-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    rfidUid: student.rfid,
    studentName: student.name,
    className: student.class,
    timestamp,
    status,
  };
}

export function startRfidSimulator(intervalMs = 3000) {
  if (intervalId) return;

  const store = useRfidFeedStore.getState();
  store.setRunning(true);

  // Inject initial batch
  const initialScans = generateMockScans(8);
  initialScans.forEach((s) => store.addEvent(s));

  intervalId = setInterval(() => {
    // Generate 1-3 scans per tick
    const count = Math.floor(Math.random() * 3) + 1;
    for (let i = 0; i < count; i++) {
      const scan = generateSingleScan();
      useRfidFeedStore.getState().addEvent(scan);
    }
  }, intervalMs);
}

export function stopRfidSimulator() {
  if (intervalId) {
    clearInterval(intervalId);
    intervalId = null;
  }
  useRfidFeedStore.getState().setRunning(false);
}

export function isRfidSimulatorRunning(): boolean {
  return intervalId !== null;
}
