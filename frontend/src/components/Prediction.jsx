import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { api } from "../api/client.js";
import { formatBs } from "./bsDate.js";
import { useShowBs } from "./useShowBs.js";

const formatAd = (iso) => new Date(`${iso}T00:00`).toLocaleDateString("en-GB", { dateStyle: "medium" });

export default function Prediction() {
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");
  const [showBs] = useShowBs();

  useEffect(() => {
    api("/predictions").then(setResult).catch((err) => setError(err.message));
  }, []);

  if (error) return <p role="alert">{error}</p>;
  if (!result) return <p>Loading estimate...</p>;

  const { prediction, alerts } = result;
  if (!prediction) {
    return (
      <>
        <p>Log at least two period start dates to see an estimate.</p>
        <Link className="button" to="/cycles">Log a period</Link>
      </>
    );
  }

  return (
    <>
      <h2>Next period estimate</h2>
      <p><strong>{formatAd(prediction.from)} to {formatAd(prediction.to)}</strong></p>
      {showBs && <p>{formatBs(prediction.from)} to {formatBs(prediction.to)}</p>}
      <p><span className="badge">{prediction.confidence} confidence</span> Cycles used: {prediction.cyclesUsed}</p>
      <p className="muted small">
        This is simple arithmetic, not machine learning: recent cycles count more. An estimate can be wrong.
      </p>
      {alerts.map((alert) => (
        <p key={alert} role="status">{alert} If this is unusual for you or keeps happening, consider seeing a doctor.</p>
      ))}
    </>
  );
}
