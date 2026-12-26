import { useState } from "react";
import { api } from "../api/client.js";
import { formatBs } from "./bsDate.js";
import { todayIso } from "./dates.js";
import SymptomChips from "./SymptomChips.jsx";

const flows = [["", "Not set"], ["light", "Light"], ["medium", "Medium"], ["heavy", "Heavy"]];

const toForm = (log) => ({
  start_date: log?.start_date ?? "",
  end_date: log?.end_date ?? "",
  flow: log?.flow ?? "",
  symptoms: log?.symptoms ?? "",
  notes: log?.notes ?? "",
});

function validate({ start_date, end_date, symptoms }) {
  const errors = {};
  if (!start_date) errors.start_date = "Enter a start date";
  else if (start_date > todayIso()) errors.start_date = "Start date cannot be in the future";
  if (end_date && end_date < start_date) errors.end_date = "End date cannot be before the start date";
  if (symptoms.length > 200) errors.symptoms = "Symptoms can be up to 200 characters";
  return errors;
}

export default function LogForm({ log, suggestions, showBs, onSaved, onCancel, onDates }) {
  const [form, setForm] = useState(() => toForm(log));
  const [errors, setErrors] = useState({});
  const [busy, setBusy] = useState(false);

  const set = (name, value) => {
    const next = { ...form, [name]: value };
    setForm(next);
    setErrors({});
    onDates?.({ from: next.start_date, to: next.end_date });
  };
  const change = (e) => set(e.target.name, e.target.value);
  const fieldError = (name) => errors[name] && <span className="error" role="alert">{errors[name]}</span>;
  const bs = (date) => showBs && <span className="muted small">{formatBs(date)}</span>;

  async function save(event) {
    event.preventDefault();
    const found = validate(form);
    if (Object.keys(found).length) return setErrors(found);
    setBusy(true);
    try {
      if (log?.id) await api(`/periods/${log.id}`, form, "PUT");
      else await api("/periods", form);
      setForm(toForm());
      onDates?.(null);
      onSaved(log?.id ? "Log updated" : "Log added");
    } catch (err) {
      setErrors({ form: err.message });
    }
    setBusy(false);
  }

  return (
    <form onSubmit={save} noValidate>
      <label>Start date
        <input type="date" name="start_date" value={form.start_date} max={todayIso()} onChange={change} aria-invalid={Boolean(errors.start_date)} />
        {bs(form.start_date)}
        {fieldError("start_date")}
      </label>
      <label>End date (optional)
        <input type="date" name="end_date" value={form.end_date} onChange={change} aria-invalid={Boolean(errors.end_date)} />
        {bs(form.end_date)}
        {fieldError("end_date")}
      </label>
      <fieldset>
        <legend>Flow</legend>
        <div className="chips">
          {flows.map(([value, label]) => (
            <label key={label} className="choice">
              <input type="radio" name="flow" value={value} checked={form.flow === value} onChange={change} />
              <span>{label}</span>
            </label>
          ))}
        </div>
      </fieldset>
      <SymptomChips value={form.symptoms} suggestions={suggestions} onChange={(value) => set("symptoms", value)} />
      {fieldError("symptoms")}
      <label>Notes<textarea name="notes" value={form.notes} onChange={change} maxLength={500} rows={3} /></label>
      {fieldError("form")}
      <div className="row">
        <button disabled={busy}>{log?.id ? "Save changes" : "Add log"}</button>
        {onCancel && <button type="button" className="ghost" onClick={onCancel}>Cancel</button>}
      </div>
    </form>
  );
}
