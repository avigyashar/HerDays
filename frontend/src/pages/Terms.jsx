import Accordion from "../components/ui/Accordion.jsx";
import { terms } from "../utils/terms.js";

const summaries = [
  "A student project, still in development.",
  "Estimates can be wrong. Do not rely on them.",
  "Your account details, picture, period details and symptom entries.",
  "Not other users or in-app admins. The server operator has access.",
  "Required for users. Upload only pictures you may use.",
  "Keep your password private. Data may be reset.",
];

const items = terms.map(([title, body], i) => ({ id: `section-${i + 1}`, title, summary: summaries[i], body }));

export default function Terms() {
  return (
    <>
      <h1>Terms and conditions</h1>
      <p>In short: HerDays is a student project. Its estimates are not medical advice, and your data may be reset.</p>
      <div className="with-contents">
        <nav aria-label="Contents">
          <ul>
            {items.map((item) => <li key={item.id}><a href={`#${item.id}`}>{item.title}</a></li>)}
          </ul>
        </nav>
        <Accordion items={items} defaultOpen={["section-2"]} showOpenAll />
      </div>
    </>
  );
}
