export function formatDate(date: string | Date): string {
  return new Intl.DateTimeFormat('id-ID', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(new Date(date));
}

export function formatTime(date: string | Date): string {
  return new Intl.DateTimeFormat('id-ID', {
    hour: '2-digit',
    minute: '2-digit',
  }).format(new Date(date));
}

export function getInitials(name: string): string {
  return name
    .split(' ')
    .map((n) => n[0])
    .join('')
    .toUpperCase()
    .slice(0, 2);
}

export function statusColor(status: string): string {
  const map: Record<string, string> = {
    active: 'success',
    inactive: 'neutral',
    pending: 'warning',
    graduated: 'info',
    dismissed: 'danger',
    present: 'success',
    absent: 'danger',
    late: 'warning',
    excused: 'info',
  };
  return map[status.toLowerCase()] || 'neutral';
}
