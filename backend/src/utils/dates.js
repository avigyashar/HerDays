const DAY = 86400000;

export const daysBetween = (from, to) => (Date.parse(to) - Date.parse(from)) / DAY;

export const addDays = (iso, days) => new Date(Date.parse(iso) + days * DAY).toISOString().slice(0, 10);

export const todayInNepal = () =>
  new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Kathmandu" }).format(new Date());
