// Datoer der bordbooking er stengt. Nøkkel: YYYY-MM-DD.
export const BLOCKED_DATES: Record<string, { no: string; en: string }> = {
  "2026-12-24": {
    no: "Julaften er fullbooket for middag – men du kan stikke innom for fest hele natten!",
    en: "Fully booked for dinner – but you can stop by for a party all night!",
  },
  "2026-12-31": {
    no: "Nyttårsaften er fullbooket. Baren er åpen for drop-in etter midnatt – velkommen innom!",
    en: "New Year's Eve is fully booked. The bar is open for walk-ins after midnight – come by!",
  },
};

export function blockedMessage(date: string, lang: "no" | "en" = "no"): string | null {
  const b = BLOCKED_DATES[date];
  return b ? b[lang] : null;
}
