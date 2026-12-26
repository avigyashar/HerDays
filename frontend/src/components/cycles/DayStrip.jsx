import { toBs } from "../../utils/bsDate.js";
import { addDays, formatAd } from "../../utils/dates.js";

export default function DayStrip({ logs, open, today, showBs }) {
  const days = Array.from({ length: 14 }, (_, i) => addDays(today, i - 13));
  const logged = (d) => logs.some((l) => d >= l.start_date && d <= (l.end_date || (l === open ? today : l.start_date)));

  return (
    <ol className="days" aria-label="Last 14 days">
      {days.map((d, i) => {
        const bs = showBs ? toBs(d) : null;
        const day = Number(d.slice(8));
        return (
          <li key={d} className={[logged(d) && "on", d === today && "now"].filter(Boolean).join(" ")}
            aria-label={`${formatAd(d)}${bs ? `, ${bs.day} ${bs.month}` : ""}${logged(d) ? ", logged period" : ""}`}>
            <span>{i === 0 || day === 1 ? formatAd(d).split(" ")[1] : "\u00a0"}</span>
            <strong>{day}</strong>
            {bs && <span>{bs.day}</span>}
            {bs && <span>{i === 0 || bs.day === 1 ? bs.month : "\u00a0"}</span>}
          </li>
        );
      })}
    </ol>
  );
}
