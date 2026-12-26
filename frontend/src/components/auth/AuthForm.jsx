import { useState } from "react";
import { useNavigate } from "react-router-dom";
import ImagePicker from "../ui/ImagePicker.jsx";
import PasswordField from "./PasswordField.jsx";

// Uses the browser's own validation rules, and shows the message under each field.
const fieldErrors = (form) =>
  Object.fromEntries(
    [...form.elements]
      .filter((el) => el.name && !el.validity.valid)
      .map((el) => [el.name, el.validity.patternMismatch ? el.title : el.validationMessage])
  );

export default function AuthForm({ title, fields, action, submit, children, picture }) {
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
    if (form.has("acceptedTerms")) form.set("acceptedTerms", "true");
    // A form with a picture is sent as it is. Others are sent as JSON.
    const values = picture ? form : Object.fromEntries(form);
    if (!picture && form.has("acceptedTerms")) values.acceptedTerms = true;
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
      {picture && <ImagePicker name="avatar" label="Profile picture" required round />}
      {invalid.avatar && <span className="error" role="alert">Add a profile picture</span>}
      {children}
      {invalid.acceptedTerms && <span className="error" role="alert">Accept the terms to continue</span>}
      {error && <p className="error" role="alert">{error}</p>}
      <button disabled={busy}>{action}</button>
    </form>
  );
}
