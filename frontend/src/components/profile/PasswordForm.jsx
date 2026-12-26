import { useState } from "react";
import { api } from "../../api/client.js";
import PasswordField from "../auth/PasswordField.jsx";

export default function PasswordForm() {
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [busy, setBusy] = useState(false);

  async function save(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const { confirmPassword, ...values } = Object.fromEntries(new FormData(form));
    setNotice("");
    if (values.newPassword !== confirmPassword) return setError("The new passwords do not match");
    setError("");
    setBusy(true);
    try {
      setNotice((await api("/profile/password", values, "PUT")).message);
      form.reset();
    } catch (err) {
      setError(err.message);
    }
    setBusy(false);
  }

  return (
    <form onSubmit={save}>
      <h2>Change password</h2>
      <PasswordField label="Current password" name="currentPassword" autoComplete="current-password" required />
      <PasswordField label="New password (8+ characters, a letter and a number)" name="newPassword" autoComplete="new-password" minLength={8} required />
      <PasswordField label="Confirm new password" name="confirmPassword" autoComplete="new-password" required />
      {error && <p className="error" role="alert">{error}</p>}
      <p className="m-0" role="status">{notice}</p>
      <button className="justify-self-start" disabled={busy}>Change password</button>
    </form>
  );
}
