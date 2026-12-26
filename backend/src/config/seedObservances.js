// Copied from the old sample page. Dates that were not listed there stay empty.
const DATES = { "Nepali New Year": "2027-04-14", "Christmas": "2027-12-25" };

const GROUPS = [
  ["Every month", ["Ekadashi", "Aunsi (new moon)", "Purnima (full moon)"]],
  ["Usually Baisakh to Ashadh", ["Nepali New Year", "Mata Tirtha Aunsi", "Buddha Jayanti", "Eid al-Adha (Bakar Eid)", "Guru Purnima"]],
  ["Usually Shrawan to Bhadra", ["Nag Panchami", "Janai Purnima", "Gai Jatra", "Krishna Janmashtami", "Kushe Aunsi (Father's Day)", "Haritalika Teej", "Rishi Panchami", "Indra Jatra"]],
  ["Usually Ashwin to Kartik", ["Sorha Shraddha", "Ghatasthapana", "Vijaya Dashami", "Kojagrat Purnima", "Laxmi Puja", "Govardhan Puja and Mha Puja", "Bhai Tika", "Chhath"]],
  ["Usually Mangsir to Chaitra", ["Christmas", "Tamu Lhosar", "Maghe Sankranti", "Sonam Lhosar", "Saraswati Puja", "Maha Shivaratri", "Gyalpo Lhosar", "Holi", "Eid al-Fitr", "Chaite Dashain", "Ram Navami"]],
];

export async function seedObservances(client) {
  for (const [group, titles] of GROUPS) {
    for (const title of titles) {
      await client.query("INSERT INTO observances (title, ad_date, description) VALUES ($1, $2, $3)",
        [title, DATES[title] ?? null, group]);
    }
  }
}

// An earlier version crashed partway through the list. This adds only the entries it never reached.
const MISSED = ["Maghe Sankranti", "Sonam Lhosar", "Saraswati Puja", "Maha Shivaratri", "Gyalpo Lhosar", "Holi", "Eid al-Fitr", "Chaite Dashain", "Ram Navami"];

export async function repairObservances(client) {
  const { rows } = await client.query("SELECT title FROM observances");
  const titles = new Set(rows.map((r) => r.title));
  if (!titles.has("Tamu Lhosar") || MISSED.some((title) => titles.has(title))) return;
  for (const title of MISSED) {
    await client.query("INSERT INTO observances (title, description) VALUES ($1, $2)", [title, "Usually Mangsir to Chaitra"]);
  }
}
