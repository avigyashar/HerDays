import { useCallback, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import CheckIn from "../components/symptoms/CheckIn.jsx";
import CycleDial from "../components/cycles/CycleDial.jsx";
import DayStrip from "../components/cycles/DayStrip.jsx";
import History from "../components/cycles/History.jsx";
import Toast from "../components/ui/Toast.jsx";
import { formatBs } from "../utils/bsDate.js";
import { dialDays, openLog, untilEstimate } from "../utils/cycleMath.js";
import { daysBetween, findLog, formatAd, todayIso } from "../utils/dates.js";
import { useShowBs } from "../hooks/useShowBs.js";
import { useAuth } from "../context/AuthContext.jsx";
import { api } from "../api/client.js";

function CycleOverview() {
  const [data, setData] = useState(null);
  const [error, setError] = useState("");
  const [toast, setToast] = useState("");
  const [busy, setBusy] = useState(false);
  const [showBs] = useShowBs();
  const today = todayIso();

  const load = () =>
    Promise.all([api("/periods"), api("/predictions")])
      .then(([logs, result]) => setData({ logs, ...result }))
      .catch((e) => setError(e.message));
  useEffect(() => { load(); }, []);
  const clearToast = useCallback(() => setToast(""), []);

  if (!data) return error ? <p className="error" role="alert">{error}</p> : <p className="muted">Loading your cycle...</p>;

  const { logs, prediction, alerts } = data;
  const open = openLog(logs, today);
  const showBoth = (d) => (showBs ? `${formatAd(d)} (${formatBs(d)})` : formatAd(d));

  async function record() {
    setBusy(true);
    setError("");
    try {
      if (open) await api(`/periods/${open.id}`, { ...open, end_date: today }, "PUT");
      else await api("/periods", { start_date: today });
      await load();
      setToast(open ? "Period end saved" : "Period start saved");
    } catch (err) {
      setError(err.message);
    }
    setBusy(false);
  }

  const status = open ? `Period, day ${daysBetween(open.start_date, today) + 1}`
    : findLog(logs, today) ? "Period logged today"
    : prediction ? untilEstimate(today, prediction) : "No estimate yet";

  return (
    <>
      <div className="overview">
        <div>
          <CycleDial days={dialDays(logs, prediction, today)} prediction={prediction} today={today} showBs={showBs} />
          <ul className="legend">
            <li><i className="key-period" />Logged</li>
            <li><i className="key-estimate" />Estimated start</li>
            <li><i className="key-today" />Today</li>
          </ul>
        </div>
        <div>
          <p className="status">{status}</p>
          {prediction ? (
            <p>Next period estimate: <strong>{showBoth(prediction.from)} to {showBoth(prediction.to)}</strong> ({prediction.confidence} confidence). An estimate can be wrong.</p>
          ) : (
            <p>Log the start dates of at least two periods to get an estimate.</p>
          )}
          {prediction && today > prediction.to && <p>Cycles can vary. Log your next start when it comes.</p>}
          {alerts.map((alert) => <p key={alert}>{alert} If this is unusual for you or keeps happening, consider seeing a doctor.</p>)}
          {(open || !findLog(logs, today)) && <button type="button" onClick={record} disabled={busy}>{open ? "Period ended today" : "Period started today"}</button>}
          {error && <p className="error" role="alert">{error}</p>}
          <DayStrip logs={logs} open={open} today={today} showBs={showBs} />
        </div>
      </div>
      <div className="lower">
        <CheckIn today={today} />
        <History logs={logs} formatDate={formatAd} />
      </div>
      <Toast message={toast} onDone={clearToast} />
    </>
  );
}

export default function Dashboard() {
  const { user } = useAuth();
  return (
    <>
      <h1>Namaste, {user.name}</h1>
      {user.role === "user" ? <CycleOverview /> : <Link className="button" to="/admin">Open admin view</Link>}
    </>
  );
}
