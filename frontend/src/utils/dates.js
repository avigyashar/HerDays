export const formatAd = (iso) =>
  new Date(`${iso}T00:00`).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });

export const todayIso = () => new Intl.DateTimeFormat("en-CA").format(new Date());

export const findLog = (logs, iso) =>
  logs.find((l) => iso >= l.start_date && iso <= (l.end_date || l.start_date));

export const daysBetween = (from, to) => (Date.parse(to) - Date.parse(from)) / 86400000;

export const addDays = (iso, days) => new Date(Date.parse(iso) + days * 86400000).toISOString().slice(0, 10);
