export const formatAd = (iso) =>
  new Date(`${iso}T00:00`).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });

export const todayIso = () => new Intl.DateTimeFormat("en-CA").format(new Date());

export const findLog = (logs, iso) =>
  logs.find((l) => iso >= l.start_date && iso <= (l.end_date || l.start_date));
