import { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import Avatar from "../ui/Avatar.jsx";

export default function AccountMenu({ user, onLogout }) {
  const [open, setOpen] = useState(false);
  const menu = useRef(null);
  const button = useRef(null);
  const { pathname } = useLocation();

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      button.current.focus();
    };
    const onOutside = (e) => !menu.current.contains(e.target) && setOpen(false);
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onOutside);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onOutside);
    };
  }, [open]);

  return (
    <div className="menu" ref={menu} onBlur={(e) => !e.currentTarget.contains(e.relatedTarget) && setOpen(false)}>
      <button type="button" className="ghost flex items-center gap-2" ref={button} aria-expanded={open} aria-label={`Account menu for ${user.name}`} onClick={() => setOpen(!open)}>
        <Avatar user={user} />Account
      </button>
      {open && (
        <ul>
          <li><Link to="/profile">Profile</Link></li>
          <li><button type="button" onClick={onLogout}>Log out</button></li>
        </ul>
      )}
    </div>
  );
}
