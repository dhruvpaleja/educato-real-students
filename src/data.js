export const MAIL = "mailto:chindhru@gmail.com?subject=Educato%20India%20UGC";
export const REPO = "https://github.com/dhruvpaleja/educato-real-students";
export const NEET = "https://www.educato.com/in/medical/neet-ug";
export const UPSC = "https://www.educato.com/in/certification/upsc";
export const CCPA = "https://pib.gov.in/PressReleasePage.aspx?PRID=2073013";

export const FACTS = [
  ["32", "named NEET toppers on the India page, each with a score, a college and a year"],
  ["Apr 2024", "the earliest archived copy of educato.ai (Wayback Machine)"],
  ["26 Feb 2026", "the iPhone app's first release (App Store)"],
  ["Mar 2026", "the earliest archived copy of Educato's India pages"],
];

// What the hero cycles through: the claim, then what a reviewer would say.
export const TICKER = [
  ["“Started from scratch in February and took the May exam. 10 months”", "February to May is three months."],
  ["“Two years of using Educato” · NEET 2023", "educato.ai first shows up in April 2024."],
  ["“The mobile app made it possible to study during commutes” · 2023", "The iPhone app came out in Feb 2026."],
  ["92% pass rate · UPSC page", "Under the CCPA rules a success rate needs proof behind it."],
  ["AIR 312 — AIIMS Delhi · 2024", "Needs written consent after the result, plus course, duration and paid or free."],
];

export const RULES = [
  ["Written consent, after the result", "You can't use a successful student's name, photo or words without written consent taken after they were selected."],
  ["Say what they actually took", "Next to the result, the ad has to show the rank, the course, how long it ran, and whether it was paid."],
  ["No guarantees, no made-up rates", "No guaranteed ranks or selections. A success rate needs proof behind it."],
  ["Online counts too", "The rules cover online and offline coaching and every format: page, reel or story."],
];

export const SCRIPTS = [
  {
    id: "dropper", exam: "NEET", title: "Drop year, day one", len: "25s", who: "A NEET repeater, any state",
    hook: "Drop year ka pehla din. Plan kuch nahi tha.",
    beats: [
      "Face to camera, desk, 6 a.m. light. Says the hook.",
      "Screen: picks NEET UG, answers a few questions. The plan builds itself.",
      "Face: “Aaj sirf 20 minute. Kal 25.”",
      "Screen: day-one streak flame.",
      "Face: “Day 30 pe wapas aaungi. Dekhte hain.”",
    ],
    text: ["drop year, day 1", "plan: done in 1 min", "streak: 1"],
    rule: "Talks about the habit, not a result. Nothing to get consent for.",
  },
  {
    id: "ncert", exam: "NEET", title: "My NCERT page, as a quiz", len: "20s", who: "A Class 11–12 Biology student",
    hook: "Meri NCERT Biology ki photo daali. Dekho kya bana.",
    beats: [
      "Hand-held shot of a highlighted NCERT page.",
      "Screen: “Bring your own material”, photo uploaded.",
      "Screen: questions from that page. Gets one wrong on camera.",
      "Face: “Haan, ye wala galat tha. Kal phir aayega.”",
    ],
    text: ["NCERT page → questions", "1 wrong. fine."],
    rule: "Shows the feature with their own notes. No marks or ranks.",
  },
  {
    id: "earbuds", exam: "NEET", title: "Revision on the bus", len: "20s", who: "A student who commutes",
    hook: "Bus mein phone nikalna mushkil hai. Earphones nahi.",
    beats: [
      "POV from a bus or local train window.",
      "Screen: the spoken AI tutor reads a weak-topic recap.",
      "Face, one earbud in: “Human physiology, 4 minute mein.”",
    ],
    text: ["weak topic recap", "in your ears"],
    rule: "Feature demo. No claims about results.",
  },
  {
    id: "prelims", exam: "UPSC", title: "Prelims, 100 days out", len: "30s", who: "A UPSC aspirant, working or full-time",
    hook: "Naukri ke saath prelims. 45 minute roz. Bas.",
    beats: [
      "Office bag down, laptop open at night.",
      "Screen: picks “I'll build a steady habit, 45 min”.",
      "Screen: today's MCQs, explanations under each option.",
      "Face: “Day 1 of 100. Comments mein yaad dilana.”",
    ],
    text: ["prelims: 100 days", "45 min a day"],
    rule: "No pass rate on screen. The page's “92% pass rate” should not appear in UGC.",
  },
  {
    id: "jee-iat", exam: "IAT + JEE", title: "IAT on the side of JEE", len: "25s", who: "A JEE aspirant eyeing IISER",
    hook: "Sab JEE ki baat karte hain. IISER ka IAT bhi hai.",
    beats: [
      "Face: two prep books, one is thin.",
      "Screen: IAT practice set, timer on.",
      "Face: “JEE ke saath 30 minute IAT. Weekend pe mock.”",
    ],
    text: ["JEE + IAT", "30 min side quest"],
    rule: "Ties to the IAT page and blog you already have. JEE itself has no page yet.",
  },
  {
    id: "real", exam: "NEET", title: "A real result, done right", len: "30s", who: "A student with a NEET 2026 result, after consent",
    hook: "Result aa gaya. Ab sach batati hoon kaise padhi.",
    beats: [
      "Face: what they used and for how long, in their own words.",
      "On-screen card: rank, course used, duration, free or paid.",
      "Face: one honest thing that didn't work.",
    ],
    text: ["NEET 2026 · rank shown with consent", "used: Educato free · 5 months"],
    rule: "Only after written consent taken post-result. The card carries the CCPA disclosures.",
  },
];

export const BRIEF = [
  ["Who", "Indian students in the middle of prep, on Reels and YouTube Shorts, filming their real desk. Followers matter less than whether they sound like a classmate."],
  ["Language", "Hinglish by default. Tamil, Telugu, Marathi and Bengali creators for the state-quota crowd."],
  ["Shoot", "Vertical, natural light, face first, the app on screen. One take beats a polished one."],
  ["Never say", "Ranks, marks, “guaranteed”, pass rates, or that coaching is useless."],
  ["Results", "Only from students who got them, with written consent taken after the result, and the CCPA card on screen."],
  ["Paperwork", "Paid-partnership label on, consent form signed, raw files kept, usage rights in writing."],
];

export const CONSENT = [
  "Student's full name, exam, year, roll number and rank, with proof (scorecard)",
  "Signed after the result was declared, not before",
  "Which Educato plan they used (free or paid) and for how long",
  "Exactly which words, photo and video may be used, where, and for how long",
  "The student (or a parent, if under 18) can withdraw it in writing",
];

export const GAP = [
  ["NEET UG", "page live"],
  ["UPSC", "page live"],
  ["IAT", "page live"],
  ["JEE Main / Advanced", "no page"],
  ["CUET", "no page"],
  ["CAT", "no page"],
];

export const ROLE = [
  ["Week one", "Clean the India pages first: swap the named toppers for real students with consent, drop the pass rate. Then recruit ten creators in two languages."],
  ["Every brief", "One feature, one honest moment, nothing a compliance reviewer would flag. Scripts in the creator's own words."],
  ["Every week", "Review drafts in a day, pay on time, keep every consent form and raw file in one place."],
  ["Every month", "Keep the formats that make students save and share. Retire the rest. Open the next language."],
];
