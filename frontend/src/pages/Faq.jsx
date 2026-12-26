import Accordion from "../components/ui/Accordion.jsx";

const groups = [
  ["Cycle tracking", [
    ["When will I see a period estimate?", "After you have logged at least two period start dates."],
    ["How accurate is the estimate?", "It is simple arithmetic on your recent cycles, shown as a date range with a confidence label. It can be wrong. With fewer than three complete cycles, the confidence is Low."],
    ["Can I use HerDays for contraception or pregnancy planning?", "No. HerDays must not be used for contraception or to plan or avoid pregnancy."],
  ]],
  ["Privacy", [
    ["Who can see my logs?", "Other users and in-app admins cannot open your period logs or symptom entries. Whoever runs the database server has technical access. Your data is not shared with third parties."],
    ["What data is stored?", "Your name, email, a hashed password, your profile picture, the date your account was created, the period details you enter and your daily symptom and mood entries. Your browser keeps a login cookie and your Bikram Sambat setting."],
    ["Can my data be lost?", "Yes. This is a course project and data may be reset, so do not rely on it as your only record."],
  ]],
  ["Calendar", [
    ["What is Bikram Sambat, and can I hide it?", "It is the calendar widely used in Nepal. You can hide it with the switch on the Cycle log page. Dates far ahead may differ by a day from the official calendar."],
  ]],
];

export default function Faq() {
  return (
    <div className="reading">
      <h1>Frequently asked questions</h1>
      {groups.map(([group, questions], g) => (
        <section key={group}>
          <h2>{group}</h2>
          <Accordion items={questions.map(([title, body], i) => ({ id: `faq-${g}-${i}`, title, body }))} />
        </section>
      ))}
    </div>
  );
}
