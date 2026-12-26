import { useState } from "react";
import { useAuth } from "../context/AuthContext.jsx";
import AvatarUploader from "../components/profile/AvatarUploader.jsx";
import PasswordForm from "../components/profile/PasswordForm.jsx";
import { api } from "../api/client.js";

export default function Profile() {
  const { user, updateUser } = useAuth();
  const [form, setForm] = useState({ name: user.name, email: user.email });
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [busy, setBusy] = useState(false);

  const change = (e) => { setForm({ ...form, [e.target.name]: e.target.value }); setNotice(""); };

  async function save(event) {
    event.preventDefault();
    setBusy(true);
    setError("");
    try {
      const data = await api("/profile", form, "PUT");
      updateUser(data.user);
      setForm({ name: data.user.name, email: data.user.email });
      setNotice("Profile saved");
    } catch (err) {
      setError(err.message);
    }
    setBusy(false);
  }

  return (
    <>
      <h1>Your profile</h1>
      <div className="grid gap-10 md:grid-cols-2">
        <AvatarUploader />
        <form onSubmit={save}>
          <label>Name<input name="name" value={form.name} onChange={change} maxLength={80} autoComplete="name" required /></label>
          <label>Email (you log in with this)<input type="email" name="email" value={form.email} onChange={change} maxLength={160} autoComplete="email" required /></label>
          {error && <p className="error" role="alert">{error}</p>}
          {notice && <p className="m-0" role="status">{notice}</p>}
          <button className="justify-self-start" disabled={busy}>Save changes</button>
        </form>
        <dl className="mt-0 self-start">
          <dt>Role</dt><dd><span className="badge">{user.role}</span></dd>
          <dt>Member since</dt><dd>{new Date(user.created_at).toLocaleDateString("en-GB", { dateStyle: "long" })}</dd>
        </dl>
        <PasswordForm />
      </div>
    </>
  );
}
