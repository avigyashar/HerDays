// Adds the starter articles. Safe to run again: titles already saved are skipped.
import pool from "../src/config/db.js";

const W = "https://womenshealth.gov/menstrual-cycle/";
const N = "https://www.nhs.uk/conditions/";
const SOURCES = {
  cycle: W + "your-menstrual-cycle", health: W + "your-menstrual-cycle-and-your-health", problems: W + "period-problems",
  periods: N + "periods/", pain: N + "period-pain/", nhsProblems: N + "periods/period-problems",
  irregular: N + "irregular-periods/", missed: N + "stopped-or-missed-periods/", heavy: N + "heavy-periods/",
  pmos: N + "polycystic-ovary-syndrome-pcos/symptoms/", pms: N + "pre-menstrual-syndrome/treatment/",
  endo: "https://www.who.int/news-room/fact-sheets/detail/endometriosis",
  mh: "https://www.who.int/news-room/fact-sheets/detail/menstrual-health",
  unicef: "https://www.unicef.org/press-releases/fact-sheet-menstrual-health-and-hygiene-management-still-out-reach-many",
};

const ARTICLES = [
  ["Understanding Your Menstrual Cycle", "cycle", "A cycle is counted from the first day of one period to the day before the next. Hormones rise and fall through it as the body prepares for a possible pregnancy. Length differs between people and can vary from month to month. Tracking it helps you learn what is usual for you."],
  ["What Is Menstruation?", "cycle", "Menstruation, or a period, is bleeding from the vagina as the lining of the womb is shed. It happens when pregnancy has not occurred. Periods usually begin during puberty and continue until menopause."],
  ["The Four Phases of the Menstrual Cycle", "cycle", "Menstruation is the bleeding phase. The follicular phase, which overlaps it, is when an egg develops and the womb lining thickens. Ovulation is the release of the egg. In the luteal phase the lining is kept ready, and if there is no pregnancy, hormone levels fall and the next period starts."],
  ["Understanding Ovulation", "periods", "Ovulation is when an ovary releases an egg. It often happens about 12 to 16 days before the next period, but timing varies. Some people notice one-sided lower tummy pain or changes in vaginal discharge, and many notice nothing."],
  ["Why Is My Period Late?", "missed", "Common reasons include pregnancy, stress, weight changes, a lot of exercise, some contraception and health conditions. If pregnancy is possible, take a test. See a doctor if you miss three periods in a row."],
  ["What Is a Normal Period Length?", "periods", "A period often lasts between 2 and 7 days. The amount of bleeding differs from person to person. Speak to a doctor if yours regularly lasts longer or changes noticeably."],
  ["Why Do Period Cramps Happen?", "pain", "The womb tightens to push out its lining, and this can cause cramping in the tummy, back or thighs. Some pain is common. Pain that is severe or getting worse should be checked."],
  ["How to Relieve Period Pain", "pain", "A heat pad or warm bath, gentle movement such as walking or yoga, and rest may help. A pharmacist can tell you which pain relief is suitable for you. Follow the packet instructions, and see a doctor if it does not help."],
  ["Understanding Premenstrual Syndrome (PMS)", "pms", "PMS is a set of physical and emotional symptoms in the days or weeks before a period, such as mood changes, tiredness, bloating, sore breasts or headaches. See a doctor if it affects your daily life."],
  ["Why Do I Feel Bloated During My Period?", "pms", "Hormone changes around your period can make the tummy feel full or swollen. Regular movement and balanced meals may help. Bloating that does not go away after your period should be checked by a doctor."],
  ["Why Do I Feel Tired During My Period?", "health", "Hormone changes, pain and poor sleep can all leave you tired. Heavy bleeding can also lead to low iron. See a doctor if you often feel exhausted, dizzy or short of breath."],
  ["What to Eat During Your Period", "pms", "No special diet is required. Regular balanced meals with vegetables, fruit, whole grains, protein and enough water are a good choice. Smaller, more frequent meals help some people with premenstrual symptoms."],
  ["Iron-Rich Foods for Menstrual Health", "health", "Blood loss uses up iron, especially with heavy periods. Iron is found in lentils, beans, leafy greens, meat, eggs and fortified cereals. Vitamin C helps the body absorb iron from plant foods. Ask a doctor before taking iron tablets."],
  ["Does Caffeine Affect Your Period?", "pms", "The evidence is limited and people differ. Some find that tea, coffee or energy drinks worsen sleep, anxiety or breast soreness before a period. You can try cutting down and note whether anything changes. The linked page covers lifestyle changes for premenstrual symptoms."],
  ["Exercise During Your Menstrual Cycle", "pms", "You can usually exercise at any point in your cycle. Activity may ease cramps and lift mood. Choose what feels manageable, and see a doctor if periods stop after a big increase in training."],
  ["What Is PCOS?", "pmos", "Polycystic ovary syndrome, now called polyendocrine metabolic ovarian syndrome (PMOS) by the NHS, is a hormone condition. Signs can include irregular periods, extra hair growth, acne, weight changes and difficulty getting pregnant. A doctor can test for it and discuss treatment."],
  ["Understanding Endometriosis", "endo", "Endometriosis is a long-term condition in which tissue similar to the womb lining grows outside the womb. It can cause severe period pain, pelvic pain, heavy bleeding, tiredness and fertility problems. There is no known cure, but treatment can help with symptoms."],
  ["Why Are My Periods Irregular?", "irregular", "Irregular periods are common in the first years after puberty and near menopause. Other causes include pregnancy, stress, weight changes, contraception and hormone or thyroid conditions. See a doctor if your pattern changes or you are worried."],
  ["Understanding Heavy Menstrual Bleeding", "heavy", "Signs include needing to change a pad or tampon every 1 to 2 hours, using two products at once, or bleeding through clothes. Heavy periods can cause low iron and may have a treatable cause, so talk to a doctor."],
  ["When Should You Worry About Period Pain?", "pain", "See a doctor if pain stops your usual activities, is getting worse, or comes with heavy or irregular bleeding, bleeding between periods, or pain during sex, peeing or pooing. Get urgent help for severe or unusual pain that pain relief does not ease."],
  ["Period Hygiene: Everything You Need to Know", "unicef", "Change period products regularly, wash your hands before and after, and clean the outside of the genital area with water. Avoid washing inside the vagina. Wrap used disposable products and put them in a bin."],
  ["Pads vs. Tampons vs. Menstrual Cups", "periods", "Pads sit in your underwear and are easy to start with. Tampons are worn inside the vagina and need regular changing. Cups collect blood, are reusable and need cleaning as the maker instructs. Choose what is comfortable and practical for you."],
  ["How Often Should You Change Your Pad?", "periods", "Change it every few hours, and sooner if it feels full or damp. Tampons are usually changed every 4 to 8 hours. Sudden fever, rash or feeling very unwell while using a tampon needs urgent medical help."],
  ["Can You Shower During Your Period?", "periods", "Yes. Showering and bathing are safe and can ease cramps. Use water on the outer genital area and avoid washing inside the vagina."],
  ["How to Manage Period Leaks", "unicef", "Pick an absorbency that matches your flow and change before the product is full. Period underwear or a backup liner can help, and so can carrying spares. Rinse stains in cold water soon after."],
  ["Understanding Your Fertile Window", "periods", "Pregnancy is most likely in the days leading up to and around ovulation, because sperm can survive for several days. Ovulation can shift, so dates are only estimates. Do not use HerDays for contraception or to plan or avoid pregnancy."],
  ["Can You Get Pregnant During Your Period?", "periods", "Yes, it is possible, particularly if your cycle is short, because sperm can survive for several days. Bleeding is not protection. Use contraception if you want to avoid pregnancy, and condoms to lower the risk of infections."],
  ["Early Signs of Pregnancy", "missed", "A missed period is often the first sign. Nausea, tiredness, sore breasts and needing to pee more can also occur, and these can have other causes. A pregnancy test is the way to check."],
  ["How Birth Control Affects Your Period", "irregular", "Hormonal contraception can make periods lighter, irregular or stop them. A copper coil can make them heavier or more painful. Ask a doctor or family planning clinic which method suits you, and do not stop one without advice."],
  ["Your Hormones and Your Emotions", "health", "Changing hormone levels across the cycle can affect mood, sleep and appetite. Noting how you feel each day can show whether there is a pattern. Low mood that lasts is worth discussing with someone you trust or a doctor."],
  ["How to Practice Self-Care During Your Period", "pain", "Rest when you can, use warmth for cramps, eat regularly, drink water and move gently if it feels good. It is fine to ask for help or slow down."],
  ["Understanding Period-Related Mood Swings", "pms", "Feeling irritable, tearful or anxious before a period is a common part of PMS. A much more severe form is called PMDD. See a doctor if moods disrupt your life, and seek urgent help if you feel unable to stay safe."],
  ["How to Manage Period Stress", "pms", "Sleep, gentle exercise, slow breathing and talking to someone can help. Plan ahead for days that are usually harder for you. Ask for support if stress does not ease."],
  ["Breaking the Stigma Around Periods", "mh", "Periods are a normal part of health. Silence and shame can keep people from learning, getting products or seeing a doctor. Clear information, private toilets and open, respectful conversation help everyone."],
];

// Newest is shown first, so the list is added from the end.
let added = 0;
for (const [title, key, text] of ARTICLES.reverse()) {
  const { rowCount } = await pool.query(
    `INSERT INTO articles (title, body, source_url)
     SELECT $1::varchar, $2::text, $3::varchar WHERE NOT EXISTS (SELECT 1 FROM articles WHERE title = $1::varchar)`,
    [title, text, SOURCES[key]]);
  added += rowCount;
}
console.log(`Added ${added} of ${ARTICLES.length} articles`);
await pool.end();
