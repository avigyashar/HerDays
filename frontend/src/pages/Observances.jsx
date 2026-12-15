import { useState } from "react";

// Static page for now. Choices will be saved through the API in a later sprint.
const observances = [
  { id: 1, name: "Vijaya Dashami (Dashain)", date: "Oct 20, Kartik 3" },
  { id: 2, name: "Papankusha Ekadashi", date: "Oct 22, Kartik 5" },
  { id: 3, name: "Bhai Tika", date: "Nov 11, Kartik 25" },
];

export default function Observances() {
  const [chosen, setChosen] = useState([1, 2]);
  const toggle = (id) => setChosen((c) => (c.includes(id) ? c.filter((x) => x !== id) : [...c, id]));

  return (
    <div className="panel">
      <section className="solo">
        <h1>Observances you follow</h1>
        <p className="muted">Turn on only what matters to you. These are sample dates.</p>
        <ul className="logs">
          {observances.map((o) => (
            <li key={o.id}>
              <label className="check">
                <input type="checkbox" checked={chosen.includes(o.id)} onChange={() => toggle(o.id)} />
                <span><strong>{o.name}</strong><br /><span className="muted small">{o.date}</span></span>
              </label>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
