import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Calendar from "../components/Calendar.jsx";
import Prediction from "../components/Prediction.jsx";
import { useShowBs } from "../components/useShowBs.js";
import { useAuth } from "../context/AuthContext.jsx";
import { api } from "../api/client.js";

function RecentCalendar() {
  const [logs, setLogs] = useState(null);
  const [error, setError] = useState("");
  const [showBs] = useShowBs();
  const navigate = useNavigate();

  useEffect(() => { api("/periods").then(setLogs).catch((e) => setError(e.message)); }, []);

  if (error) return <p className="error" role="alert">{error}</p>;
  if (!logs) return <p className="muted">Loading calendar...</p>;
  return (
    <div className="small-calendar">
      <Calendar logs={logs} showBs={showBs} compact onPick={() => navigate("/cycles")} />
    </div>
  );
}

export default function Dashboard() {
  const { user } = useAuth();

  return (
    <>
      <h1>Namaste, {user.name}</h1>
      {user.role === "user" ? (
        <>
          <Prediction />
          <RecentCalendar />
        </>
      ) : (
        <Link className="button" to="/admin">Open admin view</Link>
      )}
    </>
  );
}
