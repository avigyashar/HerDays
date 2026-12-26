import { useState } from "react";

// Temporary list until the admin can manage observances. Choices are not saved.
// Only fixed dates are given: lunar dates for 2084 wait for the official calendar.
const groups = [
  ["Every month", [["Ekadashi"], ["Aunsi (new moon)"], ["Purnima (full moon)"]]],
  ["Usually Baisakh to Ashadh", [["Nepali New Year", "1 Baisakh 2084 (14 Apr 2027)"], ["Mata Tirtha Aunsi"], ["Buddha Jayanti"], ["Eid al-Adha (Bakar Eid)"], ["Guru Purnima"]]],
  ["Usually Shrawan to Bhadra", [["Nag Panchami"], ["Janai Purnima"], ["Gai Jatra"], ["Krishna Janmashtami"], ["Kushe Aunsi (Father's Day)"], ["Haritalika Teej"], ["Rishi Panchami"], ["Indra Jatra"]]],
  ["Usually Ashwin to Kartik", [["Sorha Shraddha"], ["Ghatasthapana"], ["Vijaya Dashami"], ["Kojagrat Purnima"], ["Laxmi Puja"], ["Govardhan Puja and Mha Puja"], ["Bhai Tika"], ["Chhath"]]],
  ["Usually Mangsir to Chaitra", [["Christmas", "25 December 2027"], ["Tamu Lhosar"], ["Maghe Sankranti", "1 Magh 2084"], ["Sonam Lhosar"], ["Saraswati Puja"], ["Maha Shivaratri"], ["Gyalpo Lhosar"], ["Holi"], ["Eid al-Fitr"], ["Chaite Dashain"], ["Ram Navami"]]],
];

export default function Observances() {
  const [chosen, setChosen] = useState([]);
  const toggle = (name) => setChosen((c) => (c.includes(name) ? c.filter((x) => x !== name) : [...c, name]));

  return (
    <>
      <h1>Observances in 2084 BS</h1>
      <p>Most dates follow the moon and are not listed until the official 2084 calendar is published. Your choices are not saved yet.</p>
      {groups.map(([group, items]) => (
        <section key={group}>
          <h2>{group}</h2>
          <ul className="observances">
            {items.map(([name, date]) => (
              <li key={name}>
                <label className="check">
                  <input type="checkbox" checked={chosen.includes(name)} onChange={() => toggle(name)} />
                  <span><strong>{name}</strong>{date && `, ${date}`}</span>
                </label>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </>
  );
}
