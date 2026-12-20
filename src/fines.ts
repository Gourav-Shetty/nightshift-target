const DAILY_RATE = 0.25;

export function computeFine(daysLate: number, bookValue: number): number {
  if (daysLate <= 0) return 0;
  return Math.min(daysLate * DAILY_RATE, bookValue);
}

export function applyWaiver(fine: number, waiver: boolean): number {
  return waiver ? 0 : fine;
}

export function summarize(fines: number[]): string {
  const total = fines.reduce((sum, f) => sum + f, 0);
  const waived = fines.filter((f) => f === 0).length;
  return `${fines.length} items, ${waived} waived, total ${total.toFixed(2)}`;
}
