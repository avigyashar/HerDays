import { useCallback, useEffect, useState } from "react";
import Calendar from "../components/Calendar.jsx";
import CycleChart from "../components/CycleChart.jsx";
import Dialog from "../components/Dialog.jsx";
import LogForm from "../components/LogForm.jsx";
import LogHistory from "../components/LogHistory.jsx";
import Toast from "../components/Toast.jsx";
import { formatBs } from "../components/bsDate.js";
import { findLog, formatAd } from "../components/dates.js";
import { useShowBs } from "../components/useShowBs.js";
import { api } from "../api/client.js";

export default function Cycles() {
  const [logs, setLogs] = useState(null);
  const [suggestions, setSuggestions] = useState([]);
  const [panel, setPanel] = useState(null);
  const [deleting, setDeleting] = useState(null);
  const [draft, setDraft] = useState(null);
  const [toast, setToast] = useState("");
  const [error, setError] = useState("");
  const [showBs, setShowBs] = useShowBs();

  const load = () => {
    setError("");
    return api("/periods").then(setLogs).catch((e) => setError(e.message));
  };
  useEffect(() => {
    load();
    // Suggestions are optional: the form still works with "Add your own" if they fail to load.
    api("/symptoms").then((list) => setSuggestions(list.map((s) => s.name_en))).catch(() => {});
  }, []);

  const clearToast = useCallback(() => setToast(""), []);
  const showBoth = (d) => (showBs && formatBs(d) ? `${formatAd(d)} (${formatBs(d)})` : formatAd(d));

  const openDay = (date) => setPanel(findLog(logs ?? [], date) ?? { start_date: date });
  const saved = (message) => {
    setPanel(null);
    setToast(message);
    load();
  };

  async function remove() {
    const { id } = deleting;
    setDeleting(null);
    try {
      await api(`/periods/${id}`, null, "DELETE");
      saved("Log deleted");
    } catch (err) {
      setError(err.message);
    }
  }

  const selected = panel ? { from: panel.start_date, to: panel.end_date } : draft;

  return (
    <>
      <h1>Your cycle log</h1>
      <label className="check">
        <input type="checkbox" checked={showBs} onChange={(e) => setShowBs(e.target.checked)} />
        <span>Show Bikram Sambat dates</span>
      </label>
      {error && (
        <div className="row">
          <p className="error" role="alert">{error}</p>
          <button type="button" className="ghost" onClick={load}>Try again</button>
        </div>
      )}

      <div className="split cycle-main">
        <Calendar logs={logs ?? []} showBs={showBs} selected={selected} onPick={openDay} />
        <aside>
          <h2>Add a log</h2>
          <LogForm suggestions={suggestions} showBs={showBs} onSaved={saved} onDates={setDraft} />
        </aside>
      </div>

      <h2>History</h2>
      {!logs && !error && <p className="muted">Loading your logs...</p>}
      {logs?.length === 0 && <p className="muted">No logs yet. Add your first one.</p>}
      {logs && <LogHistory logs={logs} formatDate={showBoth} onEdit={setPanel} onDelete={setDeleting} />}
      {logs && <div className="chart"><CycleChart logs={logs} showBs={showBs} /></div>}

      {panel && (
        <Dialog title={panel.id ? "Edit log" : `Log ${showBoth(panel.start_date)}`} className="sheet" onClose={() => setPanel(null)}>
          <LogForm log={panel} suggestions={suggestions} showBs={showBs} onSaved={saved} onCancel={() => setPanel(null)} />
        </Dialog>
      )}
      {deleting && (
        <Dialog title="Delete this log?" onClose={() => setDeleting(null)}>
          <p>The log starting {showBoth(deleting.start_date)} will be removed. This cannot be undone.</p>
          <div className="row">
            <button type="button" onClick={remove}>Delete</button>
            <button type="button" className="ghost" onClick={() => setDeleting(null)}>Cancel</button>
          </div>
        </Dialog>
      )}
      <Toast message={toast} onDone={clearToast} />
    </>
  );
}
