import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";

export default function Landing() {
  const { user } = useAuth();
  return (
    <div className="panel split">
      <section>
        <p className="muted">Sample: today is Oct 6, Ashwin 19. Cycle day 15.</p>
        <h1 className="big">Oct 19 to Oct 25</h1>
        <p className="muted">Kartik 2 to Kartik 8 in Bikram Sambat</p>

        <div className="timeline" role="img" aria-label="Estimated window Oct 19 to 25, with observances on Oct 20 and 22">
          <span className="range" />
          <span className="mark first"><b>Oct 20</b></span>
          <span className="mark second"><b>Oct 22</b></span>
          <span className="now" />
        </div>
        <div className="ends"><span>Today</span><span>Nov 1</span></div>

        <p><span className="badge">Medium confidence</span> Based on 4 past cycles.</p>
        <Link className="button" to={user ? "/dashboard" : "/register"}>
          {user ? "Go to dashboard" : "Create account"}
        </Link>
      </section>

      <aside>
        <h2>Heads-up</h2>
        <p><strong>Vijaya Dashami (Dashain)</strong><br />Oct 20, Kartik 3</p>
        <p><strong>Papankusha Ekadashi</strong><br />Oct 22, Kartik 5</p>
        <p className="muted small">An estimate can be wrong. HerDays does not predict safe days or pregnancy.</p>
      </aside>
    </div>
  );
}
