import { useState } from "react";
import { formatBs } from "../components/bsDate.js";
import { formatAd, todayIso } from "../components/dates.js";

// Sample data: choices are not saved until the observances API exists.
const observances = [
  { id: 1, name: "Vijaya Dashami (Dashain)", date: "2026-10-21" },
  { id: 2, name: "Papankusha Ekadashi", date: "2026-10-22" },
  { id: 3, name: "Bhai Tika", date: "2026-11-11" },
];

export default function Observances() {
  const [chosen, setChosen] = useState([1, 2]);
  const toggle = (id) => setChosen((c) => (c.includes(id) ? c.filter((x) => x !== id) : [...c, id]));
  const today = todayIso();
  const upcoming = observances.filter((o) => o.date >= today);
  const past = observances.filter((o) => o.date < today).reverse();

  return (
    <>
      <h1>Observances you follow</h1>
      <p>These are sample dates, and your choices are not saved yet.</p>
      {upcoming.length === 0 && <p className="muted">No upcoming observances in this sample.</p>}
      <ul className="observances">
        {[...upcoming, ...past].map((o) => (
          <li key={o.id} className={o.date < today ? "muted" : undefined}>
            <label className="check">
              <input type="checkbox" checked={chosen.includes(o.id)} onChange={() => toggle(o.id)} />
              <span><strong>{o.name}</strong> {formatAd(o.date)}, {formatBs(o.date)}{o.date < today && " (past)"}</span>
            </label>
          </li>
        ))}
      </ul>
    </>
  );
}
