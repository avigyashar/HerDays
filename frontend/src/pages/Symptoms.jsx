import { useEffect, useState } from "react";
import { api } from "../api/client.js";
import { formatBs } from "../components/bsDate.js";
import { useShowBs } from "../components/useShowBs.js";

const today = () => new Intl.DateTimeFormat("en-CA").format(new Date());

export default function Symptoms() {
  const [symptoms, setSymptoms] = useState(null);
  const [date, setDate] = useState(today);
  const [severity, setSeverity] = useState(null);
  const [message, setMessage] = useState("");
  const [showBs] = useShowBs();

  useEffect(() => {
    api("/symptoms").then(setSymptoms).catch((err) => setMessage(err.message));
  }, []);

  useEffect(() => {
    let stale = false;
    setSeverity(null);
    setMessage("");
    if (date) {
      api(`/symptom-logs/${date}`)
        .then((rows) => !stale && setSeverity(Object.fromEntries(rows.map((r) => [r.symptom_id, r.severity]))))
        .catch((err) => !stale && setMessage(err.message));
    }
    return () => { stale = true; };
  }, [date]);

  const save = async (event) => {
    event.preventDefault();
    const entries = symptoms
      .filter((s) => severity[s.id])
      .map((s) => ({ symptom_id: s.id, severity: Number(severity[s.id]) }));
    try {
      setMessage((await api(`/symptom-logs/${date}`, { entries }, "PUT")).message);
    } catch (err) {
      setMessage(err.message);
    }
  };

  return (
    <div className="panel">
      <section className="solo">
        <h1>Symptoms and mood</h1>
        <form onSubmit={save}>
          <label>Date
            <input type="date" value={date} onChange={(e) => setDate(e.target.value)} required />
            {showBs && <span className="muted small">{formatBs(date)}</span>}
          </label>
          {symptoms?.length === 0 && <p>No symptoms have been added to the list yet.</p>}
          {(!symptoms || (date && !severity)) && !message && <p>Loading...</p>}
          {severity && symptoms?.map((s) => (
            <label key={s.id}>{s.name_en} ({s.name_ne})
              <select value={severity[s.id] ?? ""} onChange={(e) => setSeverity({ ...severity, [s.id]: e.target.value })}>
                <option value="">None</option>
                <option value="1">Mild</option>
                <option value="2">Moderate</option>
                <option value="3">Strong</option>
              </select>
            </label>
          ))}
          <button type="submit" disabled={!severity || !symptoms?.length}>Save entry</button>
        </form>
        {message && <p role="status">{message}</p>}
      </section>
    </div>
  );
}
