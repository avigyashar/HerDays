import { useState } from "react";

export default function PasswordField({ label, error, ...props }) {
  const [visible, setVisible] = useState(false);
  return (
    <div>
      <label htmlFor={props.name}>{label}</label>
      <div className="row">
        <input {...props} id={props.name} type={visible ? "text" : "password"} aria-invalid={Boolean(error)} />
        <button type="button" className="ghost" aria-pressed={visible} aria-label="Show password" onClick={() => setVisible(!visible)}>
          {visible ? "Hide" : "Show"}
        </button>
      </div>
      {error && <span className="error" role="alert">{error}</span>}
    </div>
  );
}
