import { useEffect, useState } from "react";
import Calendar from "../components/Calendar.jsx";
import CycleChart from "../components/CycleChart.jsx";
import { formatBs } from "../components/bsDate.js";
import { useShowBs } from "../components/useShowBs.js";
import { api } from "../api/client.js";

const empty = { start_date: "", end_date: "", flow: "", symptoms: "", notes: "" };
const show = (d) => new Date(`${d}T00:00`).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });

export default function Cycles() {
  const [logs, setLogs] = useState([]);
  const [form, setForm] = useState(empty);
  const [editingId, setEditingId] = useState(null);
  const [error, setError] = useState("");
  const [showBs, setShowBs] = useShowBs();

  const bs = (d) => (showBs ? formatBs(d) : "");
  const showBoth = (d) => (bs(d) ? `${show(d)} (${bs(d)})` : show(d));

  const load = () => api("/periods").then(setLogs).catch((e) => setError(e.message));
  useEffect(() => { load(); }, []);

  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });
  const reset = () => { setForm(empty); setEditingId(null); setError(""); };

  async function save(e) {
    e.preventDefault();
    if (form.end_date && form.end_date < form.start_date) return setError("End date cannot be before the start date");
    try {
      if (editingId) await api(`/periods/${editingId}`, form, "PUT");
      else await api("/periods", form);
      reset();
      load();
    } catch (err) { setError(err.message); }
  }

  const edit = (l) => {
    setEditingId(l.id);
    setForm({ start_date: l.start_date, end_date: l.end_date ?? "", flow: l.flow ?? "", symptoms: l.symptoms ?? "", notes: l.notes ?? "" });
  };

  async function remove(id) {
    if (!confirm("Delete this log?")) return;
    try {
      await api(`/periods/${id}`, null, "DELETE");
      if (editingId === id) reset();
      load();
    } catch (err) { setError(err.message); }
  }

  return (
    <div className="panel split">
      <section>
        <h1>Your cycle log</h1>
        <label className="check">
          <input type="checkbox" checked={showBs} onChange={(e) => setShowBs(e.target.checked)} />
          <span>Show Bikram Sambat dates</span>
        </label>
        <div className="visuals">
          <Calendar logs={logs} showBs={showBs} onPick={(d) => !editingId && setForm((f) => ({ ...f, start_date: d }))} />
          <CycleChart logs={logs} showBs={showBs} />
        </div>
        <h2>History</h2>
        {logs.length === 0 && <p className="muted">No logs yet. Add your first one.</p>}
        <ul className="logs">
          {logs.map((l) => (
            <li key={l.id}>
              <div>
                <strong>{showBoth(l.start_date)}{l.end_date && ` to ${showBoth(l.end_date)}`}</strong>
                {l.flow && <span className="badge">{l.flow}</span>}
                {l.symptoms && <p>{l.symptoms}</p>}
                {l.notes && <p className="muted small">{l.notes}</p>}
              </div>
              <div className="row">
                <button className="ghost" onClick={() => edit(l)}>Edit</button>
                <button className="ghost" onClick={() => remove(l.id)}>Delete</button>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <aside>
        <h2>{editingId ? "Edit log" : "Add a log"}</h2>
        <form onSubmit={save}>
          <label>Start date<input type="date" name="start_date" value={form.start_date} onChange={change} required /><span className="muted small">{bs(form.start_date)}</span></label>
          <label>End date (optional)<input type="date" name="end_date" value={form.end_date} onChange={change} /><span className="muted small">{bs(form.end_date)}</span></label>
          <label>Flow
            <select name="flow" value={form.flow} onChange={change}>
              <option value="">Not set</option>
              <option value="light">Light</option>
              <option value="medium">Medium</option>
              <option value="heavy">Heavy</option>
            </select>
          </label>
          <label>Symptoms<input name="symptoms" value={form.symptoms} onChange={change} maxLength={200} placeholder="Cramps, fatigue" /></label>
          <label>Notes<textarea name="notes" value={form.notes} onChange={change} maxLength={500} rows={3} /></label>
          {error && <p className="error" role="alert">{error}</p>}
          <div className="row">
            <button>{editingId ? "Save changes" : "Add log"}</button>
            {editingId && <button type="button" className="ghost" onClick={reset}>Cancel</button>}
          </div>
        </form>
      </aside>
    </div>
  );
}
