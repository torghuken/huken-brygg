// Datoer der bordbooking er stengt. Nøkkel: YYYY-MM-DD.
export const BLOCKED_DATES: Record<string, { no: string; en: string }> = {
  "2026-12-31": {
    no: "Nyttårsaften er fullbooket. Baren er åpen for drop-in etter midnatt – velkommen innom!",
    en: "New Year's Eve is fully booked. The bar is open for walk-ins after midnight – come by!",
  },
};

export function blockedMessage(date: string, lang: "no" | "en" = "no"): string | null {
  const b = BLOCKED_DATES[date];
  return b ? b[lang] : null;
}
