import { useState } from "react";

const split = (value) => value.split(",").map((s) => s.trim()).filter(Boolean);

// Reads and writes the comma-separated text that period logs already store.
export default function SymptomChips({ value, suggestions, onChange }) {
  const [own, setOwn] = useState("");
  const chosen = split(value);
  const options = [...new Set([...suggestions, ...chosen])];

  const toggle = (name) =>
    onChange((chosen.includes(name) ? chosen.filter((s) => s !== name) : [...chosen, name]).join(", "));
  const add = () => {
    onChange([...new Set([...chosen, ...split(own)])].join(", "));
    setOwn("");
  };

  return (
    <fieldset>
      <legend>Symptoms</legend>
      <div className="chips">
        {options.map((name) => (
          <button type="button" key={name} className="chip" aria-pressed={chosen.includes(name)} onClick={() => toggle(name)}>{name}</button>
        ))}
      </div>
      <div className="row">
        <input aria-label="Add your own symptom" placeholder="Add your own" value={own} onChange={(e) => setOwn(e.target.value)}
          onKeyDown={(e) => { if (e.key === "Enter") { e.preventDefault(); add(); } }} />
        <button type="button" className="ghost" onClick={add} disabled={!own.trim()}>Add</button>
      </div>
    </fieldset>
  );
}
