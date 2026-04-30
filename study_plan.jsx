import { useState } from "react";

const COLORS = {
  bg: "#0f1117",
  card: "#1a1d27",
  cardBorder: "#2a2d3e",
  accent: "#f0a500",
  accentSoft: "#f0a50022",
  teal: "#2dd4bf",
  tealSoft: "#2dd4bf18",
  red: "#f87171",
  redSoft: "#f8717118",
  green: "#4ade80",
  greenSoft: "#4ade8018",
  blue: "#60a5fa",
  blueSoft: "#60a5fa18",
  purple: "#c084fc",
  purpleSoft: "#c084fc18",
  text: "#e2e8f0",
  muted: "#94a3b8",
  faint: "#334155",
};

const subjectData = [
  {
    code: "PHY",
    name: "Physics",
    bangla: "পদার্থবিজ্ঞান",
    color: COLORS.red,
    soft: COLORS.redSoft,
    priority: "🔴 HIGH",
    chapters: "Ch 1–8",
    weeklyHours: "6 hrs",
    strategy: "Formula → Concept → Solve. Never just re-read. After each concept write the formula, derive it once, then solve 3 problems minimum.",
    tips: ["Draw force diagrams by hand", "Make a formula sheet (1 page)", "Solve 5 numericals per chapter before moving on", "Focus: units, definitions, numerical problems"],
  },
  {
    code: "GM",
    name: "General Math",
    bangla: "সাধারণ গণিত",
    color: COLORS.red,
    soft: COLORS.redSoft,
    priority: "🔴 HIGH",
    chapters: "Ch 1,2,3,5,7,9,29",
    weeklyHours: "6 hrs",
    strategy: "Math is ONLY learned by doing. 0 re-reading. Every session = practice problems only.",
    tips: ["Minimum 10 problems per chapter", "Do easy problems first to build confidence", "Mistakes book: write every wrong answer + correction", "Ch 29 (Statistics) — memorize formulas"],
  },
  {
    code: "HM",
    name: "Higher Math",
    bangla: "উচ্চতর গণিত",
    color: COLORS.red,
    soft: COLORS.redSoft,
    priority: "🔴 HIGH",
    chapters: "Ch 1,2,3,4,22,24",
    weeklyHours: "5 hrs",
    strategy: "15 mins of HM every single day, no exceptions. Consistency beats long sessions here.",
    tips: ["Do 3–5 problems daily (even on school days)", "Focus on understanding steps, not memorizing answers", "Ch 22 & 24 are likely calculus/trigonometry — start early"],
  },
  {
    code: "CHE",
    name: "Chemistry",
    bangla: "রসায়ন",
    color: COLORS.blue,
    soft: COLORS.blueSoft,
    priority: "🟡 MEDIUM-HIGH",
    chapters: "Ch 1–8",
    weeklyHours: "5 hrs",
    strategy: "Definitions + reactions + equations. Flashcard method works best. Write equations by hand repeatedly.",
    tips: ["Make flashcards for every reaction", "Learn element symbols + valencies", "Draw atomic/molecular diagrams while studying", "Understand, don't just memorize"],
  },
  {
    code: "BIO",
    name: "Biology",
    bangla: "জীববিজ্ঞান",
    color: COLORS.green,
    soft: COLORS.greenSoft,
    priority: "🟡 MEDIUM-HIGH",
    chapters: "Ch 1–8",
    weeklyHours: "4 hrs",
    strategy: "Biology is visual. Draw every diagram while reading. Never just read text without drawing.",
    tips: ["Draw + label diagrams (cell, tissues, etc.)", "Use: Read 1 page → draw → write key terms from memory", "Make a glossary of Bengali + English scientific terms", "Focus: definitions and diagrams for exam marks"],
  },
  {
    code: "BAN1",
    name: "Bangla 1st Paper",
    bangla: "বাংলা ১ম পত্র",
    color: COLORS.teal,
    soft: COLORS.tealSoft,
    priority: "🟢 MEDIUM",
    chapters: "গদ্য ৬টি, পদ্য ৬টি, আনন্দপাঠ",
    weeklyHours: "4 hrs",
    strategy: "For গদ্য: identify theme, main character, key lines. For পদ্য: understand meaning + memorize 2-3 key lines per poem.",
    tips: ["গদ্য: Who? What? Theme? → 3 bullet notes per piece", "পদ্য: Understand meaning first, then memorize key shlok", "আনন্দপাঠ উপন্যাস (pg 1-35) + নাটক (pg 52-77): read once for plot", "Write short summaries in your own words — great exam prep"],
  },
  {
    code: "BAN2",
    name: "Bangla 2nd Paper",
    bangla: "বাংলা ২য় পত্র",
    color: COLORS.teal,
    soft: COLORS.tealSoft,
    priority: "🟢 MEDIUM",
    chapters: "ব্যাকরণ, ভাব সম্প্রসারণ, চিঠি/আবেদন",
    weeklyHours: "3 hrs",
    strategy: "Formula-based. Learn the format for each type (চিঠি, আবেদন, প্রবন্ধ) ONCE and practice writing it 2-3 times.",
    tips: ["ব্যাকরণ (pg 1-15): Rules + examples, practice identifying", "ভাব সম্প্রসারণ (1-8): Write 2 per day from memory", "চিঠি/আবেদন/মানপত্র: Memorize format headings, practice body", "প্রবন্ধ topics: Make bullet outlines (not full essays) first"],
  },
  {
    code: "ENG1",
    name: "English 1st Paper",
    bangla: "ইংরেজি ১ম পত্র",
    color: COLORS.purple,
    soft: COLORS.purpleSoft,
    priority: "🟢 MEDIUM",
    chapters: "Unit 1-6, Unit 11 (les 1,2,6,7,8)",
    weeklyHours: "3 hrs",
    strategy: "Stories → summarize in 5 sentences. Dialogues → practice writing out. Poem → understand meaning, no need to memorize fully.",
    tips: ["Stories (5 total): Read once, then write 5-sentence summaries", "Dialogues: Write each one out twice — format matters for marks", "Poem 'O Me! O Life!': Understand central theme", "Focus: questions from story units (Unit 1 les 1,2 + Unit 11 les 6,7,8)"],
  },
  {
    code: "ENG2",
    name: "English 2nd Paper",
    bangla: "ইংরেজি ২য় পত্র",
    color: COLORS.purple,
    soft: COLORS.purpleSoft,
    priority: "🟢 MEDIUM",
    chapters: "Paragraph, Composition, Application, Email/Letter",
    weeklyHours: "3 hrs",
    strategy: "High-yield section. Learn paragraph structure once → apply to all 6 topics. Same for compositions. Applications = format marks.",
    tips: ["Paragraph (6 topics): 3 key points per topic in bullet notes", "Composition (6 topics): Introduction + 3 paragraphs + conclusion outline", "Applications (5): ONE format to memorize, 5 different request lines", "Email/Letter (5): Friend letter format + formal tone practice"],
  },
  {
    code: "BGS",
    name: "BGS",
    bangla: "বাংলাদেশ ও বিশ্বপরিচয়",
    color: COLORS.accent,
    soft: COLORS.accentSoft,
    priority: "🔵 LIGHTER",
    chapters: "Ch 1,2,3,4,5,10,13",
    weeklyHours: "2 hrs",
    strategy: "Read + short 5-point notes per chapter. This is a scoring subject if well-prepared.",
    tips: ["5-bullet notes per chapter is enough", "Focus on maps, definitions, important dates", "Read twice — once to understand, once to memorize key facts"],
  },
  {
    code: "ISLAM",
    name: "Islam Education",
    bangla: "ইসলাম শিক্ষা",
    color: COLORS.accent,
    soft: COLORS.accentSoft,
    priority: "🔵 LIGHTER",
    chapters: "1st–5th অধ্যায়",
    weeklyHours: "2 hrs",
    strategy: "Systematic chapter coverage. Read পাঠ by পাঠ, make 3-line summaries.",
    tips: ["1st অধ্যায় has the most পাঠ — start here", "Arabic terms: write + meaning side by side", "Quotations from Quran/Hadith: memorize short ones"],
  },
  {
    code: "ICT",
    name: "ICT",
    bangla: "তথ্য ও যোগাযোগ প্রযুক্তি",
    color: COLORS.accent,
    soft: COLORS.accentSoft,
    priority: "🔵 LIGHTER",
    chapters: "Ch 1–2 only",
    weeklyHours: "1 hr",
    strategy: "Only 2 chapters — cover in 2 dedicated sessions. Very manageable.",
    tips: ["Definitions, types, examples for key ICT concepts", "Diagrams (network topologies, etc.) — draw once", "This should take 2 sessions total — don't over-invest here"],
  },
];

const weeklySchedule = [
  {
    day: "Saturday",
    type: "school",
    slots: [
      { time: "7:00–8:00", activity: "Morning Review", detail: "Yesterday's notes (active recall — close book, write from memory)", color: COLORS.teal },
      { time: "8:00–2:00", activity: "School", detail: "Attend classes, take notes actively", color: COLORS.faint },
      { time: "2:00–3:00", activity: "Lunch + Rest", detail: "Full break — no studying", color: COLORS.faint },
      { time: "3:00–5:00", activity: "Physics", detail: "2 hours: 1 chapter concept + 5 numericals", color: COLORS.red },
      { time: "5:00–5:30", activity: "Break", detail: "Walk, snack, relax", color: COLORS.faint },
      { time: "5:30–7:00", activity: "General Math", detail: "1.5 hrs: problem practice only, minimum 8 problems", color: COLORS.red },
      { time: "7:00–8:00", activity: "Prayer + Dinner", detail: "Full break", color: COLORS.faint },
      { time: "8:00–9:30", activity: "English 2nd Paper", detail: "1.5 hrs: 2 paragraphs + 1 application format", color: COLORS.purple },
      { time: "9:30–10:30", activity: "Light Review", detail: "Quick flip through today's material (10 min per subject)", color: COLORS.teal },
    ],
  },
  {
    day: "Sunday",
    type: "school",
    slots: [
      { time: "7:00–8:00", activity: "Morning Review", detail: "Previous day active recall", color: COLORS.teal },
      { time: "8:00–2:00", activity: "School", detail: "Attend classes", color: COLORS.faint },
      { time: "2:00–3:00", activity: "Rest", detail: "Full break", color: COLORS.faint },
      { time: "3:00–5:00", activity: "Chemistry", detail: "2 hrs: concept + reactions + flashcard making", color: COLORS.blue },
      { time: "5:00–5:30", activity: "Break", detail: "", color: COLORS.faint },
      { time: "5:30–7:00", activity: "Higher Math", detail: "1.5 hrs: 4–5 problems, focus on steps", color: COLORS.red },
      { time: "7:00–8:00", activity: "Prayer + Dinner", detail: "", color: COLORS.faint },
      { time: "8:00–9:30", activity: "Bangla 1st Paper", detail: "1.5 hrs: 2 গদ্য OR 3 পদ্য summaries", color: COLORS.teal },
      { time: "9:30–10:30", activity: "Light Review", detail: "", color: COLORS.teal },
    ],
  },
  {
    day: "Monday",
    type: "school",
    slots: [
      { time: "7:00–8:00", activity: "Morning Review", detail: "Previous day active recall", color: COLORS.teal },
      { time: "8:00–2:00", activity: "School", detail: "Attend classes", color: COLORS.faint },
      { time: "2:00–3:00", activity: "Rest", detail: "", color: COLORS.faint },
      { time: "3:00–5:00", activity: "Biology", detail: "2 hrs: read + draw diagrams + label from memory", color: COLORS.green },
      { time: "5:00–5:30", activity: "Break", detail: "", color: COLORS.faint },
      { time: "5:30–7:00", activity: "General Math", detail: "1.5 hrs: continue practice problems", color: COLORS.red },
      { time: "7:00–8:00", activity: "Dinner", detail: "", color: COLORS.faint },
      { time: "8:00–9:30", activity: "English 1st Paper", detail: "1.5 hrs: story summaries + dialogue writing", color: COLORS.purple },
      { time: "9:30–10:30", activity: "Light Review", detail: "", color: COLORS.teal },
    ],
  },
  {
    day: "Tuesday",
    type: "school",
    slots: [
      { time: "7:00–8:00", activity: "Morning Review", detail: "Active recall", color: COLORS.teal },
      { time: "8:00–2:00", activity: "School", detail: "", color: COLORS.faint },
      { time: "2:00–3:00", activity: "Rest", detail: "", color: COLORS.faint },
      { time: "3:00–5:00", activity: "Physics", detail: "2 hrs: next chapter + numericals", color: COLORS.red },
      { time: "5:00–5:30", activity: "Break", detail: "", color: COLORS.faint },
      { time: "5:30–7:00", activity: "Higher Math", detail: "1.5 hrs: problem solving", color: COLORS.red },
      { time: "7:00–8:00", activity: "Dinner", detail: "", color: COLORS.faint },
      { time: "8:00–9:30", activity: "Bangla 2nd Paper", detail: "1.5 hrs: ভাব সম্প্রসারণ + চিঠি format practice", color: COLORS.teal },
      { time: "9:30–10:30", activity: "Light Review", detail: "", color: COLORS.teal },
    ],
  },
  {
    day: "Wednesday",
    type: "school",
    slots: [
      { time: "7:00–8:00", activity: "Morning Review", detail: "Active recall", color: COLORS.teal },
      { time: "8:00–2:00", activity: "School", detail: "", color: COLORS.faint },
      { time: "2:00–3:00", activity: "Rest", detail: "", color: COLORS.faint },
      { time: "3:00–5:00", activity: "Chemistry", detail: "2 hrs: reactions + definitions practice", color: COLORS.blue },
      { time: "5:00–5:30", activity: "Break", detail: "", color: COLORS.faint },
      { time: "5:30–7:00", activity: "BGS", detail: "1.5 hrs: 2 chapters, bullet notes", color: COLORS.accent },
      { time: "7:00–8:00", activity: "Dinner", detail: "", color: COLORS.faint },
      { time: "8:00–9:00", activity: "Islam Education", detail: "1 hr: 2–3 পাঠ with notes", color: COLORS.accent },
      { time: "9:00–9:30", activity: "ICT", detail: "30 min: Chapter 1 concepts", color: COLORS.accent },
      { time: "9:30–10:30", activity: "Light Review", detail: "", color: COLORS.teal },
    ],
  },
  {
    day: "Thursday",
    type: "free",
    slots: [
      { time: "7:00–9:30", activity: "Math Block (GM)", detail: "2.5 hrs: heavy problem practice, full chapters", color: COLORS.red },
      { time: "9:30–10:00", activity: "Breakfast + Break", detail: "", color: COLORS.faint },
      { time: "10:00–12:00", activity: "Higher Math Block", detail: "2 hrs: systematic chapter work", color: COLORS.red },
      { time: "12:00–3:30", activity: "Lunch + Rest + Prayer", detail: "Full break", color: COLORS.faint },
      { time: "3:30–5:30", activity: "Physics Deep Dive", detail: "2 hrs: weak topics + past paper questions", color: COLORS.red },
      { time: "5:30–6:00", activity: "Break", detail: "", color: COLORS.faint },
      { time: "6:00–7:30", activity: "Biology", detail: "1.5 hrs: diagrams + important terms", color: COLORS.green },
      { time: "7:30–8:30", activity: "Dinner", detail: "", color: COLORS.faint },
      { time: "8:30–10:00", activity: "Weekly Review", detail: "1.5 hrs: flip through all subjects studied this week", color: COLORS.teal },
    ],
  },
  {
    day: "Friday",
    type: "free",
    slots: [
      { time: "7:00–9:00", activity: "Bangla Both Papers", detail: "2 hrs: গদ্য/পদ্য + ব্যাকরণ practice", color: COLORS.teal },
      { time: "9:00–9:30", activity: "Break", detail: "", color: COLORS.faint },
      { time: "9:30–11:30", activity: "English Both Papers", detail: "2 hrs: compositions + reading comprehension", color: COLORS.purple },
      { time: "11:30–3:30", activity: "Jummah + Lunch + Rest", detail: "Full break — mandatory rest day afternoon", color: COLORS.faint },
      { time: "3:30–5:00", activity: "BGS + Islam + ICT", detail: "1.5 hrs: lighter subjects — reading + notes", color: COLORS.accent },
      { time: "5:00–5:30", activity: "Break", detail: "", color: COLORS.faint },
      { time: "5:30–7:00", activity: "Chemistry Review", detail: "1.5 hrs: revise what was studied this week", color: COLORS.blue },
      { time: "7:00–8:30", activity: "Dinner + Prayer", detail: "", color: COLORS.faint },
      { time: "8:30–10:00", activity: "Free / Light Reading", detail: "Rest or light revision only — no new topics", color: COLORS.faint },
    ],
  },
];

const phases = [
  {
    phase: 1,
    title: "Foundation Week",
    weeks: "Week 1–2",
    color: COLORS.blue,
    soft: COLORS.blueSoft,
    goal: "Build basics. Understand every concept. Don't memorize yet.",
    dailyTarget: "3 hours/day",
    tasks: [
      "Physics: Read Ch 1–4 with formula notes",
      "GM: Solve 10 easy problems from Ch 1, 2, 3",
      "HM: Start Ch 1 & 2 — 3 problems/day",
      "Chemistry: Ch 1–4 — flashcards for reactions",
      "Biology: Ch 1–4 — draw all key diagrams",
      "Bangla: Read all গদ্য once (light reading)",
      "English: Read all 5 stories, write summaries",
      "Lighter subjects (BGS/Islam/ICT): Start making chapter notes",
    ],
  },
  {
    phase: 2,
    title: "Coverage Sprint",
    weeks: "Week 3–4",
    color: COLORS.accent,
    soft: COLORS.accentSoft,
    goal: "Cover ALL remaining syllabus. No chapter left untouched.",
    dailyTarget: "4 hours/day",
    tasks: [
      "Physics: Complete Ch 5–8, all formulas noted",
      "GM: Finish all 7 chapters — minimum 60 total problems",
      "HM: Complete all 6 chapters",
      "Chemistry: Complete Ch 5–8, all reactions + equations",
      "Biology: Complete Ch 5–8, all diagrams",
      "Bangla: Complete পদ্য + আনন্দপাঠ + all Bangla 2nd topics",
      "English: Complete compositions + applications + letters",
      "BGS/Islam/ICT: All chapters covered with notes",
    ],
  },
  {
    phase: 3,
    title: "Practice & Writing",
    weeks: "Week 5–6",
    color: COLORS.green,
    soft: COLORS.greenSoft,
    goal: "Write answers under timed conditions. Fix weak spots.",
    dailyTarget: "5 hours/day",
    tasks: [
      "Physics: Solve 10 problems per chapter, time yourself",
      "GM + HM: Past paper or textbook exercise questions only",
      "Chemistry: Write equations without looking — test yourself",
      "Biology: Draw and label diagrams from memory",
      "Bangla: Write 2 full প্রবন্ধ and 2 চিঠি per week",
      "English: Write 2 compositions and 2 letters per week",
      "All subjects: Identify 3 weakest topics and extra focus on them",
    ],
  },
  {
    phase: 4,
    title: "Final Revision",
    weeks: "Week 7–8",
    color: COLORS.red,
    soft: COLORS.redSoft,
    goal: "Rapid revision of everything. No new topics. Confidence building.",
    dailyTarget: "5–6 hours/day",
    tasks: [
      "Physics: Formula sheet revision + 3 problems per chapter",
      "GM + HM: One full past paper or exercise per day",
      "Chemistry: Read flashcards + write reactions twice",
      "Biology: Diagram tests — draw from memory daily",
      "Bangla: Re-read all summaries, practice 1 full প্রবন্ধ/day",
      "English: Time yourself writing 1 composition + 1 letter per day",
      "BGS/Islam/ICT: Quick notes revision only",
      "Sleep 8 hours minimum in exam week — no late nights!",
    ],
  },
];

const studyMethods = [
  {
    icon: "❌",
    wrong: "Re-reading the same chapter 3 times",
    right: "Read once → close book → write everything you remember → check gaps",
    label: "Active Recall",
    color: COLORS.teal,
  },
  {
    icon: "❌",
    wrong: "Doing Math by reading solved examples",
    right: "Cover the solution, try yourself first, only then check",
    label: "Problem First",
    color: COLORS.red,
  },
  {
    icon: "❌",
    wrong: "Studying for 3 hours straight with no break",
    right: "45 min study → 10 min break → repeat (Pomodoro method)",
    label: "Pomodoro",
    color: COLORS.accent,
  },
  {
    icon: "❌",
    wrong: "Leaving Biology diagrams to imagination",
    right: "Draw every diagram by hand while reading. Label without looking.",
    label: "Draw to Learn",
    color: COLORS.green,
  },
  {
    icon: "❌",
    wrong: "Memorizing Bangla প্রবন্ধ word by word",
    right: "Learn 5 key points per topic → write in your own words",
    label: "Bullet Recall",
    color: COLORS.purple,
  },
];

export default function StudyPlan() {
  const [activeTab, setActiveTab] = useState("overview");
  const [activeDay, setActiveDay] = useState(0);
  const [expandedSubject, setExpandedSubject] = useState(null);
  const [expandedPhase, setExpandedPhase] = useState(0);

  const tabs = [
    { id: "overview", label: "📋 Overview" },
    { id: "schedule", label: "🗓 Weekly Schedule" },
    { id: "subjects", label: "📚 Subject Plans" },
    { id: "phases", label: "🚀 Phase Plan" },
    { id: "methods", label: "🧠 Study Method" },
  ];

  return (
    <div style={{ minHeight: "100vh", background: COLORS.bg, color: COLORS.text, fontFamily: "'Georgia', serif", padding: "0 0 60px 0" }}>
      {/* Header */}
      <div style={{ background: `linear-gradient(135deg, #1a1d27 0%, #0f1117 100%)`, borderBottom: `2px solid ${COLORS.accent}`, padding: "28px 24px 20px" }}>
        <div style={{ maxWidth: 800, margin: "0 auto" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 6 }}>
            <span style={{ fontSize: 28 }}>📖</span>
            <div>
              <div style={{ fontSize: 11, letterSpacing: 3, color: COLORS.accent, textTransform: "uppercase", fontFamily: "monospace" }}>Class 9 Science • Bangladesh</div>
              <h1 style={{ margin: 0, fontSize: 22, fontWeight: "bold", color: "#fff" }}>Mid-Term Exam Study Plan</h1>
            </div>
          </div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 10, marginTop: 14 }}>
            {[
              { label: "⏰ Wake / Sleep", value: "7 AM – 11:30 PM" },
              { label: "🏫 School Days", value: "3–4 days/week" },
              { label: "📉 Current Study", value: "< 1 hr/day → 3–6 hrs" },
              { label: "⚠️ Weakest", value: "Physics, GM, HM" },
            ].map((stat) => (
              <div key={stat.label} style={{ background: COLORS.accentSoft, border: `1px solid ${COLORS.accent}44`, borderRadius: 8, padding: "6px 12px" }}>
                <span style={{ fontSize: 10, color: COLORS.muted }}>{stat.label}</span>
                <div style={{ fontSize: 13, fontWeight: "bold", color: COLORS.accent }}>{stat.value}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Tab Nav */}
      <div style={{ borderBottom: `1px solid ${COLORS.cardBorder}`, background: COLORS.card, position: "sticky", top: 0, zIndex: 10 }}>
        <div style={{ maxWidth: 800, margin: "0 auto", display: "flex", overflowX: "auto", gap: 0 }}>
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              style={{
                background: "none",
                border: "none",
                borderBottom: activeTab === tab.id ? `2px solid ${COLORS.accent}` : "2px solid transparent",
                color: activeTab === tab.id ? COLORS.accent : COLORS.muted,
                padding: "14px 16px",
                cursor: "pointer",
                fontSize: 13,
                fontWeight: activeTab === tab.id ? "bold" : "normal",
                whiteSpace: "nowrap",
                fontFamily: "inherit",
                transition: "all 0.2s",
              }}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      <div style={{ maxWidth: 800, margin: "0 auto", padding: "24px 16px" }}>
        {/* OVERVIEW TAB */}
        {activeTab === "overview" && (
          <div>
            <div style={{ background: COLORS.card, border: `1px solid ${COLORS.redSoft}`, borderLeft: `4px solid ${COLORS.red}`, borderRadius: 10, padding: 18, marginBottom: 20 }}>
              <div style={{ fontSize: 13, fontWeight: "bold", color: COLORS.red, marginBottom: 8 }}>⚠️ Honest Assessment</div>
              <p style={{ margin: 0, fontSize: 14, lineHeight: 1.7, color: COLORS.text }}>
                Currently studying less than 1 hour/day by passively re-reading. This is the biggest problem. The plan below fixes both issues: it <strong style={{ color: COLORS.accent }}>gradually ramps up hours</strong> and <strong style={{ color: COLORS.accent }}>replaces passive reading with active methods</strong> that actually stick.
              </p>
            </div>

            <div style={{ background: COLORS.card, border: `1px solid ${COLORS.cardBorder}`, borderRadius: 10, padding: 18, marginBottom: 20 }}>
              <div style={{ fontSize: 14, fontWeight: "bold", color: COLORS.accent, marginBottom: 14 }}>📊 Subject Priority Map</div>
              {[
                { label: "🔴 High Priority (most time)", subjects: "Physics · General Math · Higher Math", note: "Struggling here — 50% of daily study time" },
                { label: "🟡 Medium-High", subjects: "Chemistry · Biology", note: "Science subjects — need consistent daily attention" },
                { label: "🟢 Medium", subjects: "Bangla 1st & 2nd · English 1st & 2nd", note: "Formula-based — manageable with good strategy" },
                { label: "🔵 Lighter", subjects: "BGS · Islam · ICT", note: "Less complex — cover systematically, don't neglect" },
              ].map((row) => (
                <div key={row.label} style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", padding: "10px 0", borderBottom: `1px solid ${COLORS.cardBorder}` }}>
                  <div>
                    <div style={{ fontSize: 13, fontWeight: "bold" }}>{row.label}</div>
                    <div style={{ fontSize: 13, color: COLORS.accent, marginTop: 2 }}>{row.subjects}</div>
                  </div>
                  <div style={{ fontSize: 11, color: COLORS.muted, textAlign: "right", maxWidth: 180 }}>{row.note}</div>
                </div>
              ))}
            </div>

            <div style={{ background: COLORS.card, border: `1px solid ${COLORS.cardBorder}`, borderRadius: 10, padding: 18, marginBottom: 20 }}>
              <div style={{ fontSize: 14, fontWeight: "bold", color: COLORS.accent, marginBottom: 14 }}>📈 Hour Ramp-Up Plan</div>
              {[
                { weeks: "Week 1–2", hours: "3 hrs/day", bar: 38, desc: "Build habit. Don't burn out. Foundation." },
                { weeks: "Week 3–4", hours: "4 hrs/day", bar: 50, desc: "Coverage sprint. All chapters touched." },
                { weeks: "Week 5–6", hours: "5 hrs/day", bar: 63, desc: "Practice mode. Write answers. Time yourself." },
                { weeks: "Week 7–8", hours: "5–6 hrs/day", bar: 75, desc: "Full revision. No new topics." },
              ].map((row) => (
                <div key={row.weeks} style={{ marginBottom: 12 }}>
                  <div style={{ display: "flex", justifyContent: "space-between", fontSize: 13, marginBottom: 4 }}>
                    <span style={{ fontWeight: "bold" }}>{row.weeks}</span>
                    <span style={{ color: COLORS.accent }}>{row.hours}</span>
                  </div>
                  <div style={{ background: COLORS.faint, borderRadius: 4, height: 8, marginBottom: 4 }}>
                    <div style={{ background: `linear-gradient(90deg, ${COLORS.accent}, ${COLORS.teal})`, borderRadius: 4, height: 8, width: `${row.bar}%`, transition: "width 0.5s" }} />
                  </div>
                  <div style={{ fontSize: 11, color: COLORS.muted }}>{row.desc}</div>
                </div>
              ))}
            </div>

            <div style={{ background: COLORS.card, border: `1px solid ${COLORS.cardBorder}`, borderRadius: 10, padding: 18 }}>
              <div style={{ fontSize: 14, fontWeight: "bold", color: COLORS.accent, marginBottom: 14 }}>✅ 5 Golden Rules</div>
              {[
                ["Never skip Physics or Math two days in a row.", "These subjects forget quickly."],
                ["Stop re-reading. Use Active Recall instead.", "See the Study Method tab for how."],
                ["Sleep 7–8 hours minimum.", "Memory consolidates during sleep — no compromise."],
                ["Study the hardest subject FIRST in any session.", "Willpower is highest at the start."],
                ["Make mistakes? Write them down, don't just erase.", "A 'mistakes notebook' is gold before exams."],
              ].map(([rule, reason], i) => (
                <div key={i} style={{ display: "flex", gap: 10, padding: "8px 0", borderBottom: `1px solid ${COLORS.cardBorder}` }}>
                  <span style={{ color: COLORS.accent, fontWeight: "bold", minWidth: 20 }}>{i + 1}.</span>
                  <div>
                    <div style={{ fontSize: 13, fontWeight: "bold" }}>{rule}</div>
                    <div style={{ fontSize: 12, color: COLORS.muted }}>{reason}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* SCHEDULE TAB */}
        {activeTab === "schedule" && (
          <div>
            <div style={{ display: "flex", gap: 8, overflowX: "auto", marginBottom: 20, paddingBottom: 4 }}>
              {weeklySchedule.map((day, i) => (
                <button
                  key={day.day}
                  onClick={() => setActiveDay(i)}
                  style={{
                    background: activeDay === i ? COLORS.accent : COLORS.card,
                    color: activeDay === i ? "#000" : COLORS.muted,
                    border: `1px solid ${activeDay === i ? COLORS.accent : COLORS.cardBorder}`,
                    borderRadius: 8,
                    padding: "8px 14px",
                    cursor: "pointer",
                    fontSize: 12,
                    fontWeight: "bold",
                    whiteSpace: "nowrap",
                    fontFamily: "inherit",
                  }}
                >
                  {day.day}
                  <div style={{ fontSize: 10, fontWeight: "normal", opacity: 0.8 }}>{day.type === "school" ? "🏫" : "🏠 Free"}</div>
                </button>
              ))}
            </div>

            <div style={{ background: COLORS.card, border: `1px solid ${COLORS.cardBorder}`, borderRadius: 10, overflow: "hidden" }}>
              <div style={{ padding: "14px 18px", borderBottom: `1px solid ${COLORS.cardBorder}`, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <div>
                  <div style={{ fontWeight: "bold", fontSize: 16 }}>{weeklySchedule[activeDay].day}</div>
                  <div style={{ fontSize: 12, color: COLORS.muted }}>{weeklySchedule[activeDay].type === "school" ? "🏫 School Day" : "🏠 Free Day — More Study Time"}</div>
                </div>
                <div style={{ background: COLORS.accentSoft, border: `1px solid ${COLORS.accent}44`, borderRadius: 6, padding: "4px 10px", fontSize: 12, color: COLORS.accent }}>
                  {weeklySchedule[activeDay].type === "school" ? "~5 hrs study" : "~7 hrs study"}
                </div>
              </div>
              {weeklySchedule[activeDay].slots.map((slot, i) => (
                <div
                  key={i}
                  style={{
                    display: "flex",
                    gap: 14,
                    padding: "12px 18px",
                    borderBottom: `1px solid ${COLORS.cardBorder}`,
                    background: slot.color === COLORS.faint ? "transparent" : `${slot.color}08`,
                    opacity: slot.color === COLORS.faint ? 0.6 : 1,
                  }}
                >
                  <div style={{ minWidth: 100, fontSize: 12, color: COLORS.muted, fontFamily: "monospace", paddingTop: 2 }}>{slot.time}</div>
                  <div style={{ flex: 1 }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                      <div style={{ width: 8, height: 8, borderRadius: "50%", background: slot.color, flexShrink: 0 }} />
                      <span style={{ fontSize: 14, fontWeight: "bold", color: slot.color === COLORS.faint ? COLORS.muted : slot.color }}>{slot.activity}</span>
                    </div>
                    {slot.detail && <div style={{ fontSize: 12, color: COLORS.muted, marginTop: 3, paddingLeft: 16 }}>{slot.detail}</div>}
                  </div>
                </div>
              ))}
            </div>

            <div style={{ background: COLORS.card, border: `1px solid ${COLORS.cardBorder}`, borderRadius: 10, padding: 16, marginTop: 16 }}>
              <div style={{ fontSize: 13, fontWeight: "bold", color: COLORS.accent, marginBottom: 10 }}>📌 On days she doesn't go to school</div>
              <p style={{ margin: 0, fontSize: 13, color: COLORS.muted, lineHeight: 1.7 }}>
                Treat non-school days as Thursday or Friday in this schedule — longer morning sessions and deeper subject work. Don't waste these extra hours. They're a gift.
              </p>
            </div>
          </div>
        )}

        {/* SUBJECTS TAB */}
        {activeTab === "subjects" && (
          <div>
            <div style={{ fontSize: 13, color: COLORS.muted, marginBottom: 16 }}>Tap any subject for detailed strategy and tips.</div>
            {subjectData.map((sub) => (
              <div
                key={sub.code}
                style={{ background: COLORS.card, border: `1px solid ${expandedSubject === sub.code ? sub.color : COLORS.cardBorder}`, borderRadius: 10, marginBottom: 10, overflow: "hidden" }}
              >
                <div
                  onClick={() => setExpandedSubject(expandedSubject === sub.code ? null : sub.code)}
                  style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "14px 18px", cursor: "pointer" }}
                >
                  <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                    <div style={{ width: 10, height: 10, borderRadius: "50%", background: sub.color, flexShrink: 0 }} />
                    <div>
                      <div style={{ fontWeight: "bold", fontSize: 14 }}>{sub.name}</div>
                      <div style={{ fontSize: 12, color: COLORS.muted }}>{sub.bangla} · {sub.chapters}</div>
                    </div>
                  </div>
                  <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                    <div style={{ fontSize: 11, color: sub.color, background: `${sub.color}18`, padding: "3px 8px", borderRadius: 4 }}>{sub.weeklyHours}/week</div>
                    <span style={{ color: COLORS.muted, fontSize: 16 }}>{expandedSubject === sub.code ? "▲" : "▼"}</span>
                  </div>
                </div>
                {expandedSubject === sub.code && (
                  <div style={{ padding: "0 18px 16px", borderTop: `1px solid ${COLORS.cardBorder}` }}>
                    <div style={{ background: sub.soft, border: `1px solid ${sub.color}33`, borderRadius: 8, padding: 12, margin: "12px 0" }}>
                      <div style={{ fontSize: 12, fontWeight: "bold", color: sub.color, marginBottom: 4 }}>💡 Core Strategy</div>
                      <div style={{ fontSize: 13, lineHeight: 1.6 }}>{sub.strategy}</div>
                    </div>
                    <div style={{ fontSize: 12, fontWeight: "bold", color: COLORS.muted, marginBottom: 8 }}>SPECIFIC TIPS</div>
                    {sub.tips.map((tip, i) => (
                      <div key={i} style={{ display: "flex", gap: 8, padding: "5px 0", fontSize: 13 }}>
                        <span style={{ color: sub.color }}>→</span>
                        <span>{tip}</span>
                      </div>
                    ))}
                    <div style={{ display: "flex", gap: 8, marginTop: 12, flexWrap: "wrap" }}>
                      <div style={{ background: COLORS.faint, borderRadius: 6, padding: "4px 10px", fontSize: 11 }}>Priority: {sub.priority}</div>
                      <div style={{ background: COLORS.faint, borderRadius: 6, padding: "4px 10px", fontSize: 11 }}>Target: {sub.weeklyHours}/week</div>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}

        {/* PHASES TAB */}
        {activeTab === "phases" && (
          <div>
            <div style={{ fontSize: 13, color: COLORS.muted, marginBottom: 16 }}>8-week exam preparation broken into 4 focused phases.</div>
            {phases.map((p, i) => (
              <div key={p.phase} style={{ background: COLORS.card, border: `1px solid ${expandedPhase === i ? p.color : COLORS.cardBorder}`, borderRadius: 10, marginBottom: 12, overflow: "hidden" }}>
                <div onClick={() => setExpandedPhase(expandedPhase === i ? -1 : i)} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "16px 18px", cursor: "pointer" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                    <div style={{ width: 36, height: 36, borderRadius: "50%", background: p.soft, border: `2px solid ${p.color}`, display: "flex", alignItems: "center", justifyContent: "center", fontWeight: "bold", color: p.color, fontSize: 14 }}>{p.phase}</div>
                    <div>
                      <div style={{ fontWeight: "bold", fontSize: 15 }}>{p.title}</div>
                      <div style={{ fontSize: 12, color: COLORS.muted }}>{p.weeks} · {p.dailyTarget}</div>
                    </div>
                  </div>
                  <span style={{ color: COLORS.muted }}>{expandedPhase === i ? "▲" : "▼"}</span>
                </div>
                {expandedPhase === i && (
                  <div style={{ padding: "0 18px 16px", borderTop: `1px solid ${COLORS.cardBorder}` }}>
                    <div style={{ background: p.soft, border: `1px solid ${p.color}33`, borderRadius: 8, padding: 12, margin: "12px 0" }}>
                      <div style={{ fontSize: 12, fontWeight: "bold", color: p.color, marginBottom: 4 }}>🎯 Phase Goal</div>
                      <div style={{ fontSize: 13 }}>{p.goal}</div>
                    </div>
                    <div style={{ fontSize: 12, fontWeight: "bold", color: COLORS.muted, marginBottom: 8 }}>TASKS FOR THIS PHASE</div>
                    {p.tasks.map((task, j) => (
                      <div key={j} style={{ display: "flex", gap: 8, padding: "6px 0", fontSize: 13, borderBottom: `1px solid ${COLORS.cardBorder}` }}>
                        <span style={{ color: p.color, marginTop: 1 }}>☐</span>
                        <span>{task}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ))}

            <div style={{ background: COLORS.card, border: `1px solid ${COLORS.teal}44`, borderLeft: `4px solid ${COLORS.teal}`, borderRadius: 10, padding: 16, marginTop: 8 }}>
              <div style={{ fontSize: 13, fontWeight: "bold", color: COLORS.teal, marginBottom: 8 }}>📅 What if the exam is sooner?</div>
              <div style={{ fontSize: 13, color: COLORS.muted, lineHeight: 1.7 }}>
                If exam is in ~4 weeks: Skip Phase 3 details, merge Phase 2 and 3 into a fast 2-week sprint. Prioritize: Physics, GM, HM, Biology, Chemistry. Language subjects in remaining time.
              </div>
            </div>
          </div>
        )}

        {/* METHODS TAB */}
        {activeTab === "methods" && (
          <div>
            <div style={{ background: COLORS.card, border: `1px solid ${COLORS.redSoft}`, borderLeft: `4px solid ${COLORS.red}`, borderRadius: 10, padding: 16, marginBottom: 20 }}>
              <div style={{ fontSize: 13, fontWeight: "bold", color: COLORS.red, marginBottom: 6 }}>🚫 The Problem Right Now</div>
              <p style={{ margin: 0, fontSize: 13, lineHeight: 1.7 }}>Re-reading the same pages repeatedly creates a feeling of familiarity — but NOT actual memory. This is why she reads for hours but forgets in exams. The fix is simple: <strong style={{ color: COLORS.accent }}>always test yourself instead of reading again.</strong></p>
            </div>

            {studyMethods.map((method, i) => (
              <div key={i} style={{ background: COLORS.card, border: `1px solid ${COLORS.cardBorder}`, borderRadius: 10, marginBottom: 12, overflow: "hidden" }}>
                <div style={{ background: `${method.color}18`, padding: "10px 16px", borderBottom: `1px solid ${COLORS.cardBorder}`, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <span style={{ fontSize: 13, fontWeight: "bold", color: method.color }}>Method: {method.label}</span>
                </div>
                <div style={{ padding: 14 }}>
                  <div style={{ display: "flex", gap: 10, marginBottom: 10, background: COLORS.redSoft, borderRadius: 8, padding: 10 }}>
                    <span>❌</span>
                    <div>
                      <div style={{ fontSize: 11, color: COLORS.red, marginBottom: 2 }}>WHAT SHE'S DOING NOW</div>
                      <div style={{ fontSize: 13 }}>{method.wrong}</div>
                    </div>
                  </div>
                  <div style={{ display: "flex", gap: 10, background: COLORS.greenSoft, borderRadius: 8, padding: 10 }}>
                    <span>✅</span>
                    <div>
                      <div style={{ fontSize: 11, color: COLORS.green, marginBottom: 2 }}>WHAT TO DO INSTEAD</div>
                      <div style={{ fontSize: 13 }}>{method.right}</div>
                    </div>
                  </div>
                </div>
              </div>
            ))}

            <div style={{ background: COLORS.card, border: `1px solid ${COLORS.cardBorder}`, borderRadius: 10, padding: 16 }}>
              <div style={{ fontSize: 14, fontWeight: "bold", color: COLORS.accent, marginBottom: 12 }}>⏱ The 30-Minute Study Block</div>
              {[
                ["0–15 min", "Read one section/concept carefully", COLORS.blue],
                ["15–20 min", "Close book. Write everything you remember on paper.", COLORS.accent],
                ["20–25 min", "Open book. Check what you missed. Fill gaps.", COLORS.green],
                ["25–30 min", "Do 1–2 practice questions or problems.", COLORS.teal],
              ].map(([time, action, color]) => (
                <div key={time} style={{ display: "flex", gap: 12, padding: "8px 0", borderBottom: `1px solid ${COLORS.cardBorder}` }}>
                  <div style={{ minWidth: 70, fontSize: 12, color, fontWeight: "bold", fontFamily: "monospace" }}>{time}</div>
                  <div style={{ fontSize: 13 }}>{action}</div>
                </div>
              ))}
              <p style={{ fontSize: 12, color: COLORS.muted, marginTop: 12, marginBottom: 0 }}>Repeat this 6–8 times per day and she will cover more in a week than months of re-reading.</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
