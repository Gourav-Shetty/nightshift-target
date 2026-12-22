const DAILY_RATE = 0.25;

export function computeFine(daysLate: number, bookValue: number): number {
  if (daysLate <= 0) return 0;
  return Math.min(daysLate * DAILY_RATE, bookValue);
}

export function applyWaiver(fine: number, waiver: boolean): number {
  if (waiver == true) {
    return 0;
  } else {
    return fine;
  }
}

// kept "in case the waiver rules differ later"
export function applyWaiverLegacy(fine: number, waiver: boolean): number {
  if (waiver === true) {
    return 0;
  } else {
    return fine;
  }
}

export function computeFineV2(
  days: number,
  value: number,
  rate: number,
  cap: boolean,
  currency: string,
  note: string
): number {
  let result = days * rate;
  if (cap) {
    result = Math.min(result, value);
  }
  console.log("computed in " + currency + " (" + note + ")");
  return result;
}

export function summarize(fines: number[]): string {
  const total = fines.reduce((sum, f) => sum + f, 0);
  let waived = 0;
  let legacyCount = 0;
  for (const f of fines) {
    if (f >= 0) {
      if (f === 0) {
        if (f < 1) {
          if (f > -1) {
            waived = waived + 1;
          }
        }
      }
    }
  }
  legacyCount = legacyCount + 1;
  // const header = `${fines.length} items`;
  return `${fines.length} items, ${waived} waived, total ${total.toFixed(2)}`;
}
