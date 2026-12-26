import { useEffect, useState } from "react";
import { api } from "../api/client.js";
import EmptyState from "../components/ui/EmptyState.jsx";
import { uploadUrl } from "../utils/urls.js";
import { useShowBs } from "../hooks/useShowBs.js";
import { formatBs } from "../utils/bsDate.js";
import { formatAd } from "../utils/dates.js";

export default function Observances() {
  const [items, setItems] = useState(null);
  const [onlyMine, setOnlyMine] = useState(false);
  const [busy, setBusy] = useState(null);
  const [error, setError] = useState("");
  const [showBs] = useShowBs();

  useEffect(() => { api("/observances").then(setItems).catch((e) => setError(e.message)); }, []);

  async function toggle({ id, followed }) {
    setBusy(id);
    setError("");
    try {
      await api(`/observances/${id}/follow`, null, followed ? "DELETE" : "POST");
      setItems((list) => list.map((o) => (o.id === id ? { ...o, followed: !followed } : o)));
    } catch (err) {
      setError(err.message);
    }
    setBusy(null);
  }

  const dateText = (date) => {
    if (!date) return "Date not announced";
    return showBs && formatBs(date) ? `${formatAd(date)} (${formatBs(date)})` : formatAd(date);
  };
  const shown = items?.filter((o) => !onlyMine || o.followed);

  return (
    <div>
      <h1>Observances</h1>
      <p className="text-muted">Follow the ones that matter to you.</p>
      <label className="check"><input type="checkbox" checked={onlyMine} onChange={(e) => setOnlyMine(e.target.checked)} /><span>Show only the ones I follow</span></label>
      {error && <p className="error mt-4" role="alert">{error}</p>}
      {!items && !error && <p className="text-muted">Loading...</p>}
      {shown?.length === 0 && <EmptyState>{onlyMine ? "You are not following any observance yet." : "No observances have been added yet."}</EmptyState>}
      <ul className="mt-4 grid list-none gap-x-10 p-0 xl:grid-cols-2">
        {shown?.map((o) => (
          <li key={o.id} className="flex items-start justify-between gap-4 border-t border-line py-4">
            <img className="h-16 w-16 shrink-0 rounded-md object-cover" loading="lazy"
              src={o.image_path ? uploadUrl(o.image_path) : "/images/observance.svg"}
              alt={o.image_path ? `Picture for ${o.title}` : "Drawing of a crescent moon and a lamp"} />
            <div className="mr-auto min-w-0 break-words">
              <h2 className="mb-0">{o.title}</h2>
              <p className="m-0 text-sm text-muted">{dateText(o.ad_date)}</p>
              {o.description && <p className="mt-1 mb-0 whitespace-pre-line">{o.description}</p>}
            </div>
            <button type="button" className="chip shrink-0" aria-pressed={o.followed} aria-label={`Follow ${o.title}`}
              disabled={busy === o.id} onClick={() => toggle(o)}>{o.followed ? "Following" : "Follow"}</button>
          </li>
        ))}
      </ul>
    </div>
  );
}
