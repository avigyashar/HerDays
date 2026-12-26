import { useAuth } from "../context/AuthContext.jsx";

export default function Account() {
  const { user } = useAuth();

  return (
    <>
      <h1>Account</h1>
      <dl>
        <dt>Name</dt><dd>{user.name}</dd>
        <dt>Email</dt><dd>{user.email}</dd>
        <dt>Role</dt><dd><span className="badge">{user.role}</span></dd>
        <dt>Created on</dt><dd>{new Date(user.created_at).toLocaleDateString("en-GB", { dateStyle: "long" })}</dd>
      </dl>
    </>
  );
}
