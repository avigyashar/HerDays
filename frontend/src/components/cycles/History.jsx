import { Link } from "react-router-dom";
import { daysBetween } from "../../utils/dates.js";

export default function History({ logs, formatDate }) {
  const recent = [...logs].sort((a, b) => b.start_date.localeCompare(a.start_date)).slice(0, 4);
  return (
    <section>
      <h2>History</h2>
      {recent.length === 0 && <p className="muted">Your logged periods will show here.</p>}
      <ul className="past">
        {recent.map((l) => (
          <li key={l.id}>
            <strong>{formatDate(l.start_date)}</strong>
            <span className="muted">{l.end_date ? `${daysBetween(l.start_date, l.end_date) + 1} days` : "No end date"}</span>
          </li>
        ))}
      </ul>
      <Link to="/cycles">{recent.length ? "Open cycle log" : "Add an earlier period"}</Link>
    </section>
  );
}
