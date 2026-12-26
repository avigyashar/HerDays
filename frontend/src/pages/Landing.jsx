import { useState } from "react";
import { Link } from "react-router-dom";
import Accordion from "../components/ui/Accordion.jsx";
import CycleDial from "../components/cycles/CycleDial.jsx";
import { formatBs } from "../utils/bsDate.js";
import { dialDays } from "../utils/cycleMath.js";
import { addDays, formatAd, todayIso } from "../utils/dates.js";
import { terms } from "../utils/terms.js";
import { useAuth } from "../context/AuthContext.jsx";

const today = todayIso();
const sampleLogs = [-70, -42, -13].map((start) => ({ start_date: addDays(today, start), end_date: addDays(today, start + 4) }));
const samplePrediction = { from: addDays(today, 14), to: addDays(today, 18) };
const sampleDays = dialDays(sampleLogs, samplePrediction, today);
const week = Array.from({ length: 7 }, (_, i) => addDays(today, i));
const sampleSymptoms = ["Cramps", "Headache", "Tired", "Calm"];
const privacy = [{ id: "privacy", title: "Who can see your logs", body: terms.find(([heading]) => heading === "Who can see it")[1] }];

export default function Landing() {
  const { user } = useAuth();
  const [showBs, setShowBs] = useState(true);
  const [chosen, setChosen] = useState([]);
  const toggle = (name) => setChosen((c) => (c.includes(name) ? c.filter((x) => x !== name) : [...c, name]));

  return (
    <>
      <div className="overview">
        <div>
          <h1 className="big">Your cycle, on your calendar.</h1>
          <p>Turn the dial by dragging it, or focus it and use the arrow keys.</p>
          <div className="row">
            {user ? <Link className="button" to="/dashboard">Go to dashboard</Link> : (
              <>
                <Link className="button" to="/register">Create account</Link>
                <Link to="/login">Log in</Link>
              </>
            )}
          </div>
        </div>
        <figure className="demo-dial">
          <figcaption className="muted">Sample data</figcaption>
          <CycleDial days={sampleDays} prediction={samplePrediction} today={today} showBs={showBs} />
        </figure>
      </div>

      <img className="w-full rounded-md" src="/images/landing.svg" alt="Drawing of the moon passing through its phases above the hills" />

      <div className="grid gap-x-10 lg:grid-cols-3">
      <section className="demo">
        <h2>Two calendars</h2>
        <label className="check">
          <input type="checkbox" checked={showBs} onChange={(e) => setShowBs(e.target.checked)} />
          <span>Show Bikram Sambat dates</span>
        </label>
        <ul>
          {week.map((d) => <li key={d}>{formatAd(d)}{showBs && `, ${formatBs(d)}`}</li>)}
        </ul>
      </section>

      <section className="demo">
        <h2>Note how you feel</h2>
        <div className="chips">
          {sampleSymptoms.map((name) => (
            <button type="button" key={name} className="chip" aria-pressed={chosen.includes(name)} onClick={() => toggle(name)}>{name}</button>
          ))}
        </div>
        <p className="muted small">This is a demo. Nothing here is saved.</p>
      </section>

      <section className="demo">
        <h2>Privacy</h2>
        <Accordion items={privacy} />
      </section>
      </div>
    </>
  );
}
