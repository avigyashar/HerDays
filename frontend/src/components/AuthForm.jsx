import { useState } from "react";
import { useNavigate } from "react-router-dom";
import PasswordField from "./PasswordField.jsx";

// Uses the browser's own validation rules, and shows the message under each field.
const fieldErrors = (form) =>
  Object.fromEntries(
    [...form.elements]
      .filter((el) => el.name && !el.validity.valid)
      .map((el) => [el.name, el.validity.patternMismatch ? el.title : el.validationMessage])
  );

export default function AuthForm({ title, fields, action, submit, children }) {
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [invalid, setInvalid] = useState({});
  const navigate = useNavigate();

  async function handleSubmit(e) {
    e.preventDefault();
    const found = fieldErrors(e.target);
    setInvalid(found);
    if (Object.keys(found).length) return;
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
    <form onSubmit={handleSubmit} noValidate>
      <h1>{title}</h1>
      {fields.map(({ label, ...props }) => (
        props.type === "password" ? (
          <PasswordField key={props.name} label={label} error={invalid[props.name]} required {...props} />
        ) : (
          <label key={props.name}>{label}
            <input required aria-invalid={Boolean(invalid[props.name])} {...props} />
            {invalid[props.name] && <span className="error" role="alert">{invalid[props.name]}</span>}
          </label>
        )
      ))}
      {children}
      {invalid.acceptedTerms && <span className="error" role="alert">Accept the terms to continue</span>}
      {error && <p className="error" role="alert">{error}</p>}
      <button disabled={busy}>{action}</button>
    </form>
  );
}
