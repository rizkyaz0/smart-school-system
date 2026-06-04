import type { AttendanceRecord, DailyAttendanceSummary, RfidScanEvent } from '../types/attendance';

const students = [
  { name: 'Ahmad Fauzi', class: '10A', rfid: 'A1B2C3D4' },
  { name: 'Siti Nurhaliza', class: '10A', rfid: 'E5F6G7H8' },
  { name: 'Bambang Suprapto', class: '10B', rfid: 'I9J0K1L2' },
  { name: 'Dewi Sartika', class: '10B', rfid: 'M3N4O5P6' },
  { name: 'Eko Prasetyo', class: '11A', rfid: 'Q7R8S9T0' },
  { name: 'Fitri Handayani', class: '11A', rfid: 'U1V2W3X4' },
  { name: 'Gilang Ramadhan', class: '11B', rfid: 'Y5Z6A7B8' },
  { name: 'Hana Permata', class: '11B', rfid: 'C9D0E1F2' },
  { name: 'Indra Lesmana', class: '12A', rfid: 'G3H4I5J6' },
  { name: 'Kurniawan Saputra', class: '12B', rfid: 'O1P2Q3R4' },
  { name: 'Mega Sari', class: '10A', rfid: 'W9X0Y1Z2' },
  { name: 'Olivia Susanti', class: '10B', rfid: 'E7F8G9H0' },
  { name: 'Rina Melati', class: '11B', rfid: 'M5N6O7P8' },
  { name: 'Umar Hidayat', class: '10A', rfid: 'Y7Z8A9B0' },
  { name: 'Zahra Aulia', class: '10A', rfid: 'S7T8U9V0' },
];

export const rfidStudentPool = students;

export const statuses: AttendanceRecord['status'][] = ['present', 'present', 'present', 'present', 'late', 'absent', 'excused'];

function randomStatus(): AttendanceRecord['status'] {
  return statuses[Math.floor(Math.random() * statuses.length)];
}

function randomTime(): string {
  const h = Math.floor(Math.random() * 3) + 6;
  const m = String(Math.floor(Math.random() * 60)).padStart(2, '0');
  return `${String(h).padStart(2, '0')}:${m}`;
}

const today = new Date().toISOString().split('T')[0];

export function generateMockScans(count: number): RfidScanEvent[] {
  const scans: RfidScanEvent[] = [];
  for (let i = 0; i < count; i++) {
    const student = students[Math.floor(Math.random() * students.length)];
    const h = Math.floor(Math.random() * 3) + 6;
    const m = String(Math.floor(Math.random() * 60)).padStart(2, '0');
    scans.push({
      id: `scan-${Date.now()}-${i}`,
      rfidUid: student.rfid,
      studentName: student.name,
      className: student.class,
      timestamp: `${today}T${String(h).padStart(2, '0')}:${m}:${String(Math.floor(Math.random() * 60)).padStart(2, '0')}`,
      status: randomStatus(),
    });
  }
  return scans;
}

export function generateHistoryRecords(daysBack: number): AttendanceRecord[] {
  const records: AttendanceRecord[] = [];
  const now = new Date();

  for (let d = daysBack - 1; d >= 0; d--) {
    const date = new Date(now);
    date.setDate(date.getDate() - d);
    if (date.getDay() === 0 || date.getDay() === 6) continue;
    const dateStr = date.toISOString().split('T')[0];

    for (const student of students) {
      const status = randomStatus();
      records.push({
        id: `att-${student.rfid}-${dateStr}`,
        studentId: student.rfid,
        studentName: student.name,
        nisn: Math.random().toString().slice(2, 12),
        className: student.class,
        date: dateStr,
        checkIn: status === 'present' || status === 'late' ? randomTime() : null,
        checkOut: status === 'present' || status === 'late' ? randomTime() : null,
        status,
      });
    }
  }
  return records;
}

export function generateDailySummary(records: AttendanceRecord[]): DailyAttendanceSummary[] {
  const grouped = new Map<string, AttendanceRecord[]>();
  for (const r of records) {
    if (!grouped.has(r.date)) grouped.set(r.date, []);
    grouped.get(r.date)!.push(r);
  }

  return Array.from(grouped.entries()).map(([date, recs]) => {
    const total = recs.length;
    const present = recs.filter((r) => r.status === 'present').length;
    const late = recs.filter((r) => r.status === 'late').length;
    const absent = recs.filter((r) => r.status === 'absent').length;
    const excused = recs.filter((r) => r.status === 'excused').length;
    return {
      date,
      total,
      present,
      late,
      absent,
      excused,
      percentage: total > 0 ? Math.round(((present + late) / total) * 100) : 0,
    };
  });
}

export const mockHistoryRecords = generateHistoryRecords(30);
