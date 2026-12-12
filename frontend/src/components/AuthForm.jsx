import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function AuthForm({ title, fields, action, submit, children }) {
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const navigate = useNavigate();

  async function handleSubmit(e) {
    e.preventDefault();
    const form = new FormData(e.target);
    const values = Object.fromEntries(form);
    if (form.has("acceptedTerms")) values.acceptedTerms = true;
    setError("");
    setBusy(true);
    try {
      await submit(values);
      navigate("/dashboard");
    } catch (err) {
      setError(err.message);
      setBusy(false);
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      <h1>{title}</h1>
      {fields.map(({ label, ...props }) => (
        <label key={props.name}>{label}<input required {...props} /></label>
      ))}
      {children}
      {error && <p className="error" role="alert">{error}</p>}
      <button disabled={busy}>{action}</button>
    </form>
  );
}
