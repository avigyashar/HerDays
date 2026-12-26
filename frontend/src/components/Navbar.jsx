import { Link, NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const signOut = async () => {
    await logout();
    navigate("/");
  };
  return (
    <nav>
      <Link to="/" className="brand">HerDays</Link>
      <NavLink to="/terms">Terms</NavLink>
      {user ? (
        <>
          <NavLink to="/dashboard">Dashboard</NavLink>
          {user.role === "user" && <NavLink to="/cycles">Cycle log</NavLink>}
          {user.role === "user" && <NavLink to="/symptoms">Symptoms</NavLink>}
          {user.role === "user" && <NavLink to="/observances">Observances</NavLink>}
          {user.role === "admin" && <NavLink to="/admin">Admin</NavLink>}
          <button className="plain" onClick={signOut}>Log out</button>
        </>
      ) : (
        <>
          <NavLink to="/login">Log in</NavLink>
          <NavLink to="/register">Register</NavLink>
        </>
      )}
    </nav>
  );
}
