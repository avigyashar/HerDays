import { useEffect, useState } from "react";
import { api } from "../api/client.js";
import { formatBs } from "../utils/bsDate.js";
import { useShowBs } from "../hooks/useShowBs.js";
import { formatAd } from "../utils/dates.js";
import EmptyState from "../components/ui/EmptyState.jsx";
import Dialog from "../components/ui/Dialog.jsx";

const today = () => new Intl.DateTimeFormat("en-CA").format(new Date());

export default function Symptoms() {
  const [symptoms, setSymptoms] = useState(null);
  const [date, setDate] = useState(today);
  const [severity, setSeverity] = useState(null);
  const [message, setMessage] = useState("");
  const [showBs] = useShowBs();
  const [history, setHistory] = useState(null);
  const [deleting, setDeleting] = useState(null);
  const [version, setVersion] = useState(0);

  const loadHistory = () => api("/symptom-logs").then(setHistory).catch((err) => setMessage(err.message));
  useEffect(() => { loadHistory(); }, []);

  const edit = (day) => {
    setDate(day);
    window.scrollTo({ top: 0 });
  };
  async function remove() {
    const day = deleting;
    setDeleting(null);
    try {
      await api(`/symptom-logs/${day}`, null, "DELETE");
      await loadHistory();
      setVersion((v) => v + 1);
    } catch (err) {
      setMessage(err.message);
    }
  }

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
  }, [date, version]);

  const save = async (event) => {
    event.preventDefault();
    const entries = symptoms
      .filter((s) => severity[s.id])
      .map((s) => ({ symptom_id: s.id, severity: Number(severity[s.id]) }));
    try {
      setMessage((await api(`/symptom-logs/${date}`, { entries }, "PUT")).message);
      await loadHistory();
    } catch (err) {
      setMessage(err.message);
    }
  };

  return (
    <>
        <h1>Symptoms and mood</h1>
        <div className="grid items-start gap-10 lg:grid-cols-[24rem_minmax(0,48rem)]">
        <div>
        <form onSubmit={save}>
          <label>Date
            <input type="date" value={date} max={today()} onChange={(e) => setDate(e.target.value)} required />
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

        </div>
        <section className="min-w-0">
          <h2>Past entries</h2>
          {!history && <p className="text-muted">Loading...</p>}
          {history?.length === 0 && <EmptyState>No entries yet.</EmptyState>}
          <ul className="m-0 list-none p-0">
            {history?.map((day) => (
              <li key={day.date} className="flex flex-col gap-2 border-t border-line py-3 sm:flex-row sm:justify-between">
                <div className="min-w-0 break-words">
                  <strong>{formatAd(day.date)}{showBs && ` (${formatBs(day.date)})`}</strong>
                  <p className="m-0">{day.entries.map((e) => `${e.name}: ${["Mild", "Moderate", "Strong"][e.severity - 1]}`).join(", ")}</p>
                </div>
                <div className="flex shrink-0 gap-2 self-start">
                  <button type="button" className="ghost" onClick={() => edit(day.date)}>Edit</button>
                  <button type="button" className="ghost" onClick={() => setDeleting(day.date)}>Delete</button>
                </div>
              </li>
            ))}
          </ul>
        </section>
        </div>
        {deleting && (
          <Dialog title="Delete this entry?" onClose={() => setDeleting(null)}>
            <p>Everything saved for {formatAd(deleting)} will be removed. This cannot be undone.</p>
            <div className="flex gap-2">
              <button type="button" onClick={remove}>Delete</button>
            </div>
          </Dialog>
        )}
    </>
  );
}
