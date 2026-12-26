import Accordion from "../components/Accordion.jsx";

const terms = [
  ["What HerDays is", "A student project for tracking menstrual cycles. It is still in development."],
  ["Not medical advice", "Estimates can be wrong. HerDays does not diagnose conditions and must not be used for contraception or to plan or avoid pregnancy. See a doctor about any change that worries you."],
  ["What we store", "Your name, email, a hashed password, the date your account was created and the period details you enter."],
  ["Who can see it", "Other users and in-app admins cannot open your logs. Whoever runs the database server has technical access to it. We do not share your data with third parties."],
  ["Your account", "Keep your password private. Because this is a course project, data may be reset, so do not rely on it as your only record."],
];

const summaries = [
  "A student project, still in development.",
  "Estimates can be wrong. Do not rely on them.",
  "Your account details and the period details you enter.",
  "Not other users or in-app admins. The server operator has access.",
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
