import { useEffect, useState } from "react";
import { api } from "../api/client.js";
import Avatar from "../components/ui/Avatar.jsx";

export default function AdminUsers() {
  const [users, setUsers] = useState(null);
  const [error, setError] = useState("");
  useEffect(() => { api("/admin/users").then(setUsers).catch((e) => setError(e.message)); }, []);

  return (
    <>
      <h1>Users</h1>
      <p className="muted">Account details only. Period and symptom logs are never shown.</p>
      {error && <p className="error" role="alert">{error}</p>}
      {!users && !error && <p className="muted">Loading...</p>}
      <ul className="m-0 grid list-none gap-x-10 p-0 xl:grid-cols-2">
        {users?.map((u) => (
          <li key={u.id} className="flex items-center gap-3 border-t border-line py-3">
            <Avatar user={u} />
            <span className="min-w-0 break-all"><strong>{u.name}</strong><br />{u.email}</span>
            <span className="badge ml-auto">{u.role}</span>
          </li>
        ))}
      </ul>
    </>
  );
}
