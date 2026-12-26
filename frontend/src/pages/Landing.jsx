import { Link } from "react-router-dom";
import Calendar from "../components/Calendar.jsx";
import { todayIso } from "../components/dates.js";
import { useAuth } from "../context/AuthContext.jsx";

const month = todayIso().slice(0, 8);
const sampleLogs = [{ start_date: `${month}08`, end_date: `${month}12` }];

export default function Landing() {
  const { user } = useAuth();
  return (
    <div className="split">
      <section>
        <h1>HerDays helps you log your periods and see dates in both AD and Bikram Sambat.</h1>
        <div className="row">
          {user ? <Link className="button" to="/dashboard">Go to dashboard</Link> : (
            <>
              <Link className="button" to="/register">Create account</Link>
              <Link to="/login">Log in</Link>
            </>
          )}
        </div>
        <p><Link to="/faq">Read the frequently asked questions</Link></p>
      </section>
      <figure className="preview">
        <figcaption className="muted">Sample calendar. These are not real records.</figcaption>
        <Calendar logs={sampleLogs} showBs compact />
      </figure>
    </div>
  );
}
