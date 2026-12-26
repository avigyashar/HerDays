import { toBs } from "../../utils/bsDate.js";

const bsLabel = (iso) => {
  const bs = toBs(iso);
  return bs ? `${bs.month} ${bs.day}` : iso.slice(5);
};

const toDay = (s) => Date.UTC(+s.slice(0, 4), +s.slice(5, 7) - 1, +s.slice(8, 10)) / 86400000;

export default function CycleChart({ logs, showBs }) {
  const starts = logs.map((l) => l.start_date).sort();
  const lengths = starts.slice(1).map((s, i) => ({ label: showBs ? bsLabel(s) : s.slice(5), days: toDay(s) - toDay(starts[i]) })).slice(-6);

  if (lengths.length === 0) return <p className="muted">Add at least two logs to see your cycle lengths.</p>;

  const avg = lengths.reduce((t, l) => t + l.days, 0) / lengths.length;
  const max = Math.max(...lengths.map((l) => l.days)) * 1.2;
  const y = (v) => 110 - (v / max) * 90;
  const w = 300 / lengths.length;

  return (
    <div>
      <p><strong>Cycle length</strong> <span className="muted small">Average {avg.toFixed(1)} days</span></p>
      <svg viewBox="0 0 300 130" role="img" aria-label="Bar chart of recent cycle lengths in days">
        <line x1="0" x2="300" y1="110" y2="110" stroke="var(--text)" />
        <line x1="0" x2="300" y1={y(avg)} y2={y(avg)} stroke="var(--muted)" strokeDasharray="4 3" />
        {lengths.map((l, i) => (
          <g key={l.label + i}>
            <rect x={i * w + w * 0.2} y={y(l.days)} width={w * 0.6} height={110 - y(l.days)} fill="var(--primary)" />
            <text x={i * w + w / 2} y={y(l.days) - 4} textAnchor="middle" fontSize="9" fill="var(--text)">{l.days}</text>
            <text x={i * w + w / 2} y="124" textAnchor="middle" fontSize="8" fill="var(--muted)">{l.label}</text>
          </g>
        ))}
      </svg>
      <p className="muted small">Days between period start dates. The dashed line is your average.</p>
    </div>
  );
}
