import { useEffect, useState } from "react";
import { api } from "../api/client.js";
import SymptomAdmin from "../components/SymptomAdmin.jsx";

export default function Admin() {
  const [stats, setStats] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => { api("/admin/stats").then(setStats).catch((e) => setError(e.message)); }, []);

  return (
    <div className="panel">
      <section className="solo">
        <h1>Admin view</h1>
        <p className="muted">Anonymous totals only. No screen or API route returns an individual user's logs.</p>
        {error && <p className="error" role="alert">{error}</p>}
        {stats && (
          <dl>
            <dt>Registered accounts</dt><dd>{stats.accounts}</dd>
            <dt>Period logs saved</dt><dd>{stats.logs}</dd>
            <dt>Accounts with 3 or more logs</dt><dd>{stats.active_accounts}</dd>
          </dl>
        )}
        <SymptomAdmin />
      </section>
    </div>
  );
}
