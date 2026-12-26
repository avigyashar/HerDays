import { useState } from "react";
import { formatBs } from "../../utils/bsDate.js";
import { untilEstimate } from "../../utils/cycleMath.js";
import { formatAd } from "../../utils/dates.js";

const SIZE = 300;
const CENTRE = SIZE / 2;

export default function CycleDial({ days, prediction, today, showBs }) {
  const todayIndex = days ? days.findIndex((d) => d.today) : 0;
  const [picked, setPicked] = useState(null);
  const index = Math.min(picked ?? todayIndex, (days?.length ?? 1) - 1);
  const date = days ? days[index].date : today;
  const angle = (i) => (i / days.length) * 360;

  const centre = (
    <div className="dial-centre">
      <strong>{formatAd(date)}</strong>
      {showBs && <span>{formatBs(date)}</span>}
      {days && <span>Cycle day {index + 1}</span>}
      {days && <span className="muted small">{untilEstimate(date, prediction)}</span>}
    </div>
  );

  if (!days) {
    return (
      <div className="dial">
        <svg viewBox={`0 0 ${SIZE} ${SIZE}`} aria-hidden="true">
          <circle cx={CENTRE} cy={CENTRE} r="119" fill="none" stroke="var(--empty)" strokeWidth="38" strokeDasharray="16 10.7" />
        </svg>
        {centre}
      </div>
    );
  }

  const step = (by) => setPicked((index + by + days.length) % days.length);
  const onKeyDown = (e) => {
    const moves = { ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1, Home: -index, End: days.length - 1 - index };
    if (!(e.key in moves)) return;
    e.preventDefault();
    step(moves[e.key]);
  };
  const point = (e) => {
    const box = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - box.left - box.width / 2;
    const y = e.clientY - box.top - box.height / 2;
    const turn = (Math.atan2(x, -y) / (2 * Math.PI) + 1) % 1;
    setPicked(Math.round(turn * days.length) % days.length);
  };
  const width = Math.max(2, Math.min(16, (2 * Math.PI * 100) / days.length - 2));
  const spoken = [formatAd(date), showBs && formatBs(date), `cycle day ${index + 1}`, days[index].period && "logged period", untilEstimate(date, prediction)];

  return (
    <div className="dial">
      <svg viewBox={`0 0 ${SIZE} ${SIZE}`} role="slider" tabIndex={0} aria-label="Cycle day"
        aria-valuemin={1} aria-valuemax={days.length} aria-valuenow={index + 1} aria-valuetext={spoken.filter(Boolean).join(", ")}
        onKeyDown={onKeyDown}
        onPointerDown={(e) => { e.currentTarget.setPointerCapture(e.pointerId); point(e); }}
        onPointerMove={(e) => e.currentTarget.hasPointerCapture(e.pointerId) && point(e)}>
        {days.map((d, i) => (
          <rect key={d.date} x={CENTRE - width / 2} y="14" width={width} height="38" rx="2"
            transform={`rotate(${angle(i)} ${CENTRE} ${CENTRE})`}
            className={["tick", d.period && "period", d.estimated && "estimated"].filter(Boolean).join(" ")} />
        ))}
        {todayIndex >= 0 && <path className="today-mark" d={`M${CENTRE - 6} 1h12l-6 11z`} transform={`rotate(${angle(todayIndex)} ${CENTRE} ${CENTRE})`} />}
        <circle className="knob" cx={CENTRE} cy="62" r="7" transform={`rotate(${angle(index)} ${CENTRE} ${CENTRE})`} />
      </svg>
      {centre}
    </div>
  );
}
