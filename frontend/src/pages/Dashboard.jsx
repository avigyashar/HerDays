import { useAuth } from "../context/AuthContext.jsx";
import Prediction from "../components/Prediction.jsx";

export default function Dashboard() {
  const { user } = useAuth();
  const created = new Date(user.created_at);

  return (
    <div className="panel split">
      <section>
        <p className="muted">Your dashboard</p>
        <h1 className="big">Namaste, {user.name}</h1>
        {user.role === "user" && <Prediction />}
        <dl>
          <dt>User name</dt><dd>{user.name}</dd>
          <dt>Email</dt><dd>{user.email}</dd>
          <dt>Role</dt><dd><span className="badge">{user.role}</span></dd>
          <dt>Created on</dt><dd>{created.toLocaleDateString("en-GB", { dateStyle: "long" })}</dd>
          <dt>Created at</dt><dd>{created.toLocaleTimeString("en-US", { timeStyle: "short" })}</dd>
        </dl>
      </section>

      <aside>
        <h2>Your privacy</h2>
        <p>Your password is stored only as a hash.</p>
        <p>Other users and in-app admins cannot open your period logs.</p>
      </aside>
    </div>
  );
}
