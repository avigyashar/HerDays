import { useEffect } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext.jsx";
import AccountMenu from "./AccountMenu.jsx";
import "../../styles/sidebar.css";

const userLinks = [["/dashboard", "Dashboard"], ["/cycles", "Cycle log"], ["/symptoms", "Symptoms"], ["/observances", "Observances"], ["/articles", "Articles"]];
const adminLinks = [["/dashboard", "Dashboard"], ["/admin", "Totals"], ["/admin/users", "Users"], ["/admin/observances", "Observances"], ["/admin/symptoms", "Symptoms"], ["/admin/articles", "Articles"]];

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const links = user ? (user.role === "admin" ? adminLinks : userLinks) : [];

  // The page needs space under its content only while the mobile tab bar is shown.
  useEffect(() => {
    document.body.classList.toggle("has-tabs", Boolean(user));
  }, [user]);

  const signOut = async () => {
    await logout();
    navigate("/");
  };

  return (
    <header className="topbar">
      <div className="container">
        <Link to="/" className="brand">HerDays</Link>
        {user && (
          <nav className="links tabs" aria-label="Main">
            {links.map(([to, label]) => <NavLink key={to} to={to} end>{label}</NavLink>)}
          </nav>
        )}
        <div className="topbar-end">
          {user ? <AccountMenu user={user} onLogout={signOut} /> : (
            <nav className="links" aria-label="Account">
              <NavLink to="/login">Log in</NavLink>
              <NavLink to="/register">Register</NavLink>
            </nav>
          )}
        </div>
      </div>
    </header>
  );
}
