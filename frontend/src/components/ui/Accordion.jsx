import { useState } from "react";

export default function Accordion({ items, defaultOpen = [], showOpenAll }) {
  const [open, setOpen] = useState(() => new Set(defaultOpen));
  const allOpen = open.size === items.length;

  // The details element reports its own changes, so state only needs to follow it.
  const sync = (id, isOpen) =>
    setOpen((current) => {
      if (current.has(id) === isOpen) return current;
      const next = new Set(current);
      if (isOpen) next.add(id);
      else next.delete(id);
      return next;
    });

  return (
    <div className="accordion">
      {showOpenAll && (
        <button type="button" className="ghost" onClick={() => setOpen(new Set(allOpen ? [] : items.map((i) => i.id)))}>
          {allOpen ? "Close all" : "Open all"}
        </button>
      )}
      {items.map(({ id, title, summary, body }) => (
        <details key={id} id={id} open={open.has(id)} onToggle={(e) => sync(id, e.currentTarget.open)}>
          <summary>
            <strong>{title}</strong>
            {summary && !open.has(id) && <span className="muted small">{summary}</span>}
          </summary>
          <div className="details-body">{typeof body === "string" ? <p>{body}</p> : body}</div>
        </details>
      ))}
    </div>
  );
}
