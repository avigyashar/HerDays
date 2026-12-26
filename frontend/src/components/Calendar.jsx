import { useState } from "react";
import { formatBs, formatBsRange, toBs } from "./bsDate.js";
import { findLog, todayIso } from "./dates.js";

const pad = (n) => String(n).padStart(2, "0");
const iso = (y, m, d) => `${y}-${pad(m + 1)}-${pad(d)}`;
const fullDate = (y, m, d) => new Date(y, m, d).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });

export default function Calendar({ logs, showBs, selected, compact, onPick }) {
  const now = new Date();
  const [view, setView] = useState({ y: now.getFullYear(), m: now.getMonth() });
  const today = todayIso();

  const blanks = new Date(view.y, view.m, 1).getDay();
  const days = new Date(view.y, view.m + 1, 0).getDate();
  const move = (step) => {
    const d = new Date(view.y, view.m + step, 1);
    setView({ y: d.getFullYear(), m: d.getMonth() });
  };

  return (
    <div className="cal">
      <div className="cal-head">
        {onPick && <button type="button" className="ghost" onClick={() => move(-1)}>Previous</button>}
        <strong>{new Date(view.y, view.m, 1).toLocaleDateString("en-GB", { month: "long", year: "numeric" })}</strong>
        {onPick && <button type="button" className="ghost" onClick={() => move(1)}>Next</button>}
      </div>
      {showBs && <p className="cal-months">{formatBsRange(iso(view.y, view.m, 1), iso(view.y, view.m, days))}</p>}
      <div className="cal-grid">
        {["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"].map((d) => <span key={d} className="cal-dow">{d}</span>)}
        {Array.from({ length: blanks }, (_, i) => <span key={`b${i}`} />)}
        {Array.from({ length: days }, (_, i) => {
          const s = iso(view.y, view.m, i + 1);
          const period = Boolean(findLog(logs, s));
          const picked = Boolean(selected?.from) && s >= selected.from && s <= (selected.to || selected.from);
          const cls = ["cal-day", period && "on", s === today && "today", picked && "picked", (blanks + i) % 7 === 6 && "sat"].filter(Boolean).join(" ");
          const label = [fullDate(view.y, view.m, i + 1), showBs && formatBs(s), period && "logged period", picked && "selected"].filter(Boolean).join(", ");
          if (!onPick) {
            return (
              <span key={s} className={cls}>
                {i + 1}
                {showBs && <span className="cal-bs">{toBs(s)?.day}</span>}
              </span>
            );
          }
          return (
            <button type="button" key={s} className={cls} aria-label={label} disabled={s > today && !period} onClick={() => onPick(s)}>
              {i + 1}
              {showBs && <span className="cal-bs">{toBs(s)?.day}</span>}
            </button>
          );
        })}
      </div>
      {!compact && <p className="muted small">Filled, underlined days are logged periods. Choose a day to log it or to open its log.</p>}
      {showBs && !compact && <p className="muted small">The small number is the Bikram Sambat day. Dates far ahead may differ by a day from the official calendar.</p>}
    </div>
  );
}
