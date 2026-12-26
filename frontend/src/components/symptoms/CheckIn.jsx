import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { api } from "../../api/client.js";

const MODERATE = 2;

export default function CheckIn({ today }) {
  const [symptoms, setSymptoms] = useState(null);
  const [entries, setEntries] = useState([]);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");

  useEffect(() => {
    Promise.all([api("/symptoms"), api(`/symptom-logs/${today}`)])
      .then(([list, saved]) => {
        // Hidden symptoms cannot be sent back, and the server keeps their entries anyway.
        setEntries(saved.filter((e) => list.some((s) => s.id === e.symptom_id)));
        setSymptoms(list);
      })
      .catch((err) => setMessage(err.message));
  }, [today]);

  async function toggle(id) {
    const next = entries.some((e) => e.symptom_id === id)
      ? entries.filter((e) => e.symptom_id !== id)
      : [...entries, { symptom_id: id, severity: MODERATE }];
    setBusy(true);
    try {
      await api(`/symptom-logs/${today}`, { entries: next }, "PUT");
      setEntries(next);
      setMessage("Saved");
    } catch (err) {
      setMessage(err.message);
    }
    setBusy(false);
  }

  return (
    <section>
      <h2>Today’s check-in</h2>
      {!symptoms && !message && <p className="muted">Loading...</p>}
      {symptoms?.length === 0 && <p className="muted">No moods or symptoms have been added to the list yet.</p>}
      {["mood", "symptom"].map((category) => (
        <div key={category} role="group" aria-labelledby={`group-${category}`}>
          <h3 id={`group-${category}`}>{category === "mood" ? "Mood" : "Symptoms"}</h3>
          <div className="chips">
          {symptoms?.filter((s) => s.category === category).map((s) => (
            <button type="button" key={s.id} className="chip" disabled={busy}
              aria-pressed={entries.some((e) => e.symptom_id === s.id)} onClick={() => toggle(s.id)}>{s.name_en}</button>
          ))}
          </div>
        </div>
      ))}
      <p className="muted small">A tap saves it as Moderate. <Link to="/symptoms">Change the strength</Link></p>
      <p role="status">{message}</p>
    </section>
  );
}
