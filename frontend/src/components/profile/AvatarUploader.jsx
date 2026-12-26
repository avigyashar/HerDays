import { useState } from "react";
import { api } from "../../api/client.js";
import { useAuth } from "../../context/AuthContext.jsx";
import Avatar from "../ui/Avatar.jsx";
import ImagePicker from "../ui/ImagePicker.jsx";

export default function AvatarUploader() {
  const { user, updateUser } = useAuth();
  const [file, setFile] = useState(null);
  const [inputKey, setInputKey] = useState(0);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function send(body, method) {
    setBusy(true);
    setError("");
    setMessage("");
    try {
      const data = await api("/profile/avatar", body, method);
      updateUser(data.user);
      setMessage(data.message);
      setFile(null);
      setInputKey((k) => k + 1);
    } catch (err) {
      setError(err.message);
    }
    setBusy(false);
  }
  const upload = () => {
    const form = new FormData();
    form.append("avatar", file);
    send(form, "PUT");
  };

  return (
    <div className="grid max-w-sm gap-3 justify-items-start">
      <Avatar user={user} size="lg" />
      <ImagePicker key={inputKey} label="New profile picture" onChoose={setFile} round />
      <div className="flex flex-wrap gap-2">
        <button type="button" onClick={upload} disabled={!file || busy}>{busy ? "Working..." : "Upload picture"}</button>
        {user.role === "admin" && user.avatar_path && <button type="button" className="ghost" disabled={busy} onClick={() => send(null, "DELETE")}>Remove picture</button>}
      </div>
      {error && <p className="error" role="alert">{error}</p>}
      <p className="m-0" role="status">{message}</p>
    </div>
  );
}
