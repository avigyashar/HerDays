import NepaliDate from "nepali-date-converter";

const MONTHS = ["Baisakh", "Jestha", "Ashadh", "Shrawan", "Bhadra", "Ashwin", "Kartik", "Mangsir", "Poush", "Magh", "Falgun", "Chaitra"];

// Takes "YYYY-MM-DD". Returns null for dates the library cannot convert,
// including the half-typed years a date input reports while someone is typing.
export function toBs(iso) {
  if (!iso || iso < "1950") return null;
  const [year, month, day] = iso.split("-").map(Number);
  try {
    const date = new NepaliDate(new Date(year, month - 1, day));
    return { year: date.getYear(), month: MONTHS[date.getMonth()], day: date.getDate() };
  } catch {
    return null;
  }
}

export function formatBs(iso) {
  const bs = toBs(iso);
  return bs ? `${bs.day} ${bs.month} ${bs.year}` : "";
}

export function formatBsRange(firstIso, lastIso) {
  const first = toBs(firstIso);
  const last = toBs(lastIso);
  if (!first || !last) return "";
  const start = first.year === last.year ? first.month : `${first.month} ${first.year}`;
  return `${start} to ${last.month} ${last.year}`;
}
