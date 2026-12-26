import { useEffect, useState } from "react";
import { api } from "../api/client.js";

const empty = { name_en: "", name_ne: "", category: "symptom" };

export default function SymptomAdmin() {
  const [symptoms, setSymptoms] = useState(null);
  const [form, setForm] = useState(empty);
  const [error, setError] = useState("");

  const load = () => api("/admin/symptoms").then(setSymptoms);
  const run = (action) => {
    setError("");
    return action().catch((err) => setError(err.message));
  };
  useEffect(() => { run(load); }, []);

  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });
  const add = (event) => {
    event.preventDefault();
    run(async () => {
      await api("/admin/symptoms", form);
      setForm(empty);
      await load();
    });
  };
  const toggle = (s) => run(async () => {
    await api(`/admin/symptoms/${s.id}`, { active: !s.active }, "PATCH");
    await load();
  });

  return (
    <>
      <h2>Symptom list</h2>
      {error && <p className="error" role="alert">{error}</p>}
      {!symptoms && !error && <p>Loading...</p>}
      {symptoms?.length === 0 && <p>No symptoms yet.</p>}
      <ul>
        {symptoms?.map((s) => (
          <li key={s.id}>
            {s.name_en} ({s.name_ne}), {s.category}{!s.active && ", hidden"}{" "}
            <button type="button" className="ghost" onClick={() => toggle(s)}>{s.active ? "Hide" : "Show"}</button>
          </li>
        ))}
      </ul>
      <form onSubmit={add}>
        <label>English name<input name="name_en" value={form.name_en} onChange={change} maxLength={60} required /></label>
        <label>Nepali name<input name="name_ne" lang="ne" value={form.name_ne} onChange={change} maxLength={60} required /></label>
        <label>Type
          <select name="category" value={form.category} onChange={change}>
            <option value="symptom">Symptom</option>
            <option value="mood">Mood</option>
          </select>
        </label>
        <button type="submit">Add to list</button>
      </form>
    </>
  );
}
