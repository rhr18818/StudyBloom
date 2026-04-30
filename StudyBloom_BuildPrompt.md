# StudyBloom — Complete Build Prompt & Technical Specification
### A Cottagecore Study Tracker PWA for Class 9 Science Students

---

## SECTION 1 — Tech Stack (Final Decision)

Every choice below is justified by: aesthetics, performance, simplicity of codebase, and offline capability.

```
Core Framework   : React 18 + Vite 5
Language         : JavaScript (JSX) — no TypeScript to keep it simple
Styling          : Tailwind CSS v3 (utility-first, no CSS files except globals)
Animations       : Framer Motion v11 (page transitions, micro-interactions, spring physics)
State Management : Zustand v4 (dead simple, no boilerplate, persists to localStorage)
Offline Database : Dexie.js v3 (elegant IndexedDB wrapper — structured, queryable, reactive)
PWA              : vite-plugin-pwa + Workbox (auto service worker, manifest, caching)
Icons            : Lucide React (stroke icons, consistent, tree-shakeable)
Animated Icons   : Lottie-react (use free JSON animations from LottieFiles for key moments)
Date Handling    : date-fns v3 (lightweight, tree-shakeable — no moment.js)
Charts/Progress  : Recharts (for weekly report graphs)
Fonts (via CDN)  : Playfair Display + Nunito + Caveat (all from Google Fonts)
Notifications    : Web Push API via service worker + Notification API for local scheduling
```

**What NOT to use:**
- No Redux (overkill, complex)
- No React Router v7 (use React Router v6, stable)
- No CSS Modules or styled-components (Tailwind handles everything)
- No Firebase (offline-first means no cloud dependency)
- No TypeScript (adds complexity, unnecessary for this scope)

---

## SECTION 2 — Project Architecture

Follow **Feature-Based Architecture**. Each screen is a self-contained feature folder with its own components, hooks, and store slice. Shared things go in `/components` and `/store`.

```
studybloom/
├── public/
│   ├── manifest.json          # PWA manifest
│   ├── icons/                 # App icons (192x192, 512x512, maskable)
│   └── lottie/                # Lottie JSON files (bloom, streak, badge, etc.)
│
├── src/
│   ├── main.jsx               # Entry point, providers
│   ├── App.jsx                # Router, bottom nav, page transitions
│   │
│   ├── assets/
│   │   ├── fonts/             # If self-hosting fonts
│   │   └── illustrations/     # SVG florals, decorative elements
│   │
│   ├── styles/
│   │   ├── globals.css        # Tailwind base + CSS variables
│   │   └── animations.css     # Custom keyframes (petal float, shimmer)
│   │
│   ├── db/
│   │   └── index.js           # Dexie database schema (single file)
│   │
│   ├── store/
│   │   ├── useAppStore.js     # Global app state (Zustand)
│   │   ├── useTimerStore.js   # Pomodoro timer state (persists across nav)
│   │   └── useSettingsStore.js # User settings + exam countdown
│   │
│   ├── hooks/
│   │   ├── useStreak.js       # Streak calculation logic
│   │   ├── useBadges.js       # Badge unlock logic
│   │   ├── useNotifications.js # Notification scheduling
│   │   └── useSubjectStats.js # Subject progress aggregation
│   │
│   ├── utils/
│   │   ├── constants.js       # Subject list, badge definitions, quotes
│   │   ├── dateUtils.js       # Date helpers using date-fns
│   │   └── xpUtils.js         # XP calculation rules
│   │
│   ├── components/
│   │   ├── ui/
│   │   │   ├── Button.jsx     # Primary, secondary, ghost variants
│   │   │   ├── Card.jsx       # Base card with cottagecore styling
│   │   │   ├── Modal.jsx      # Bottom sheet modal (mobile pattern)
│   │   │   ├── Badge.jsx      # Badge display chip
│   │   │   ├── ProgressRing.jsx # Circular SVG progress indicator
│   │   │   ├── LottieIcon.jsx  # Wrapper for Lottie animations
│   │   │   └── Toast.jsx      # Soft notification toast
│   │   │
│   │   └── layout/
│   │       ├── BottomNav.jsx  # 5-tab bottom navigation bar
│   │       ├── TopBar.jsx     # Page header with back + title
│   │       └── PageWrapper.jsx # Framer Motion page transition wrapper
│   │
│   ├── features/
│   │   ├── onboarding/
│   │   │   ├── OnboardingPage.jsx   # First launch: name, exam date, subjects
│   │   │   └── components/
│   │   │       ├── WelcomeSlide.jsx
│   │   │       ├── NameInput.jsx
│   │   │       └── ExamDatePicker.jsx
│   │   │
│   │   ├── home/                         # Morning Garden
│   │   │   ├── HomePage.jsx
│   │   │   └── components/
│   │   │       ├── MoodCheckIn.jsx       # 5 mood options (animated icons)
│   │   │       ├── TodayTaskList.jsx     # Today's checklist
│   │   │       ├── StreakFlower.jsx      # Streak visualized as flower petals
│   │   │       ├── CoachNudge.jsx        # Smart coach message card
│   │   │       ├── MotivationalQuote.jsx # Daily rotating quote
│   │   │       └── ExamCountdown.jsx     # Days to exam banner
│   │   │
│   │   ├── focus/                        # Pomodoro Focus Room
│   │   │   ├── FocusPage.jsx
│   │   │   └── components/
│   │   │       ├── TimerRing.jsx         # Animated circular timer
│   │   │       ├── SessionConfig.jsx     # Subject + duration selector
│   │   │       ├── BreakScreen.jsx       # Break countdown screen
│   │   │       └── SessionComplete.jsx   # Post-session log modal
│   │   │
│   │   ├── schedule/                     # Weekly Schedule
│   │   │   ├── SchedulePage.jsx
│   │   │   └── components/
│   │   │       ├── WeekView.jsx          # 7-day horizontal scroller
│   │   │       ├── DayColumn.jsx         # Time slots for one day
│   │   │       └── SlotCard.jsx          # Individual time block card
│   │   │
│   │   ├── subjects/                     # Subject Garden
│   │   │   ├── SubjectsPage.jsx
│   │   │   └── components/
│   │   │       ├── SubjectCard.jsx       # Plant growth card per subject
│   │   │       ├── PlantGrowth.jsx       # SVG plant at different stages
│   │   │       ├── ChapterList.jsx       # Expandable chapter checklist
│   │   │       └── QuickLogButton.jsx    # +Session button
│   │   │
│   │   ├── badges/                       # Badge Cabinet
│   │   │   ├── BadgesPage.jsx
│   │   │   └── components/
│   │   │       ├── BadgeGrid.jsx         # All badges (locked/unlocked)
│   │   │       ├── BadgeCard.jsx         # Single badge with glow effect
│   │   │       └── BadgeUnlockModal.jsx  # Celebration modal on earn
│   │   │
│   │   ├── diary/                        # Study Diary
│   │   │   ├── DiaryPage.jsx
│   │   │   └── components/
│   │   │       ├── DiaryEntryForm.jsx    # Today's entry (3 prompts)
│   │   │       ├── PastEntries.jsx       # Scrollable past journal pages
│   │   │       └── DiaryCard.jsx        # Single entry display card
│   │   │
│   │   ├── report/                       # Weekly Report
│   │   │   ├── ReportPage.jsx
│   │   │   └── components/
│   │   │       ├── WeekSummary.jsx       # XP earned, hours, sessions
│   │   │       ├── SubjectBreakdown.jsx  # Time per subject bar chart
│   │   │       ├── StreakHistory.jsx     # 30-day streak calendar grid
│   │   │       └── CoachInsight.jsx      # Personalized weekly feedback
│   │   │
│   │   ├── studyplan/                    # The Full Study Plan (from before)
│   │   │   ├── StudyPlanPage.jsx
│   │   │   └── components/
│   │   │       ├── PlanOverview.jsx      # Priority map + hour ramp-up
│   │   │       ├── PhaseTimeline.jsx     # 4-phase visual timeline
│   │   │       ├── SubjectStrategy.jsx   # Per-subject tips (expandable)
│   │   │       └── MethodGuide.jsx       # Active recall + pomodoro tips
│   │   │
│   │   └── settings/
│   │       ├── SettingsPage.jsx
│   │       └── components/
│   │           ├── ProfileSection.jsx    # Name, exam date edit
│   │           ├── NotificationSettings.jsx
│   │           └── DataManagement.jsx    # Export / reset data
│
├── vite.config.js             # Vite + PWA plugin config
├── tailwind.config.js         # Tailwind theme extension
├── index.html                 # Font links, meta tags, theme-color
└── package.json
```

---

## SECTION 3 — Design System

### 3.1 Color Palette (CSS Variables in globals.css)

```css
:root {
  /* Backgrounds */
  --color-bg:           #FFF8F5;   /* warm off-white, main app background */
  --color-surface:      #FFF0EC;   /* slightly deeper, card backgrounds */
  --color-surface-2:    #FFE8E0;   /* deeper still, pressed/active states */

  /* Brand Colors */
  --color-rose:         #E8A0BF;   /* primary — soft rose/mauve */
  --color-rose-deep:    #C17A8B;   /* deeper rose for text on light */
  --color-rose-soft:    #F9D4E4;   /* very light rose for backgrounds */
  --color-sage:         #A8C5A0;   /* secondary — sage green */
  --color-sage-deep:    #6B9E62;   /* deeper sage for accents */
  --color-sage-soft:    #D8EDD5;   /* light sage for tags */
  --color-blush:        #F4C2C2;   /* accent — blush pink */
  --color-lavender:     #D4C1E8;   /* accent — soft lavender */
  --color-cream:        #F9E8CC;   /* warm cream for highlight areas */
  --color-amber:        #F5C069;   /* warning / streak fire */

  /* Text */
  --color-text:         #3D2C2C;   /* warm dark brown, main text */
  --color-text-soft:    #7A5C5C;   /* secondary text */
  --color-text-muted:   #B89090;   /* muted/placeholder text */

  /* Semantic */
  --color-success:      #A8D5A2;
  --color-warning:      #F5C069;
  --color-danger:       #F4A4A4;
  --color-info:         #A4C4F4;

  /* Shadows (warm-tinted) */
  --shadow-sm:  0 2px 8px rgba(193, 122, 139, 0.12);
  --shadow-md:  0 4px 16px rgba(193, 122, 139, 0.18);
  --shadow-lg:  0 8px 32px rgba(193, 122, 139, 0.22);

  /* Border Radius */
  --radius-sm:  8px;
  --radius-md:  14px;
  --radius-lg:  20px;
  --radius-xl:  28px;
  --radius-pill: 9999px;
}
```

### 3.2 Typography

Load via Google Fonts in `index.html`:
```html
<link href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;600;700&family=Nunito:wght@400;500;600;700&family=Caveat:wght@400;600&display=swap" rel="stylesheet">
```

Usage rules:
```
Playfair Display  → Page titles, section headings, badge names, big numbers
Nunito            → Body text, labels, navigation, buttons, descriptions
Caveat            → Diary entries, motivational quotes, handwritten-feel accents
```

Tailwind config extension:
```js
fontFamily: {
  display: ['"Playfair Display"', 'serif'],
  body: ['Nunito', 'sans-serif'],
  handwritten: ['Caveat', 'cursive'],
}
```

### 3.3 Icon System

Use **Lucide React** for all UI icons. Never use emoji. Consistent stroke-width of 1.5.

Key icon mappings:
```
Home / Garden     → Sprout, Flower2
Focus / Timer     → Timer, Brain
Schedule          → CalendarDays
Subjects          → BookOpen, FlaskConical, Atom
Badges            → Award, Star, Trophy
Diary             → BookHeart, PenLine
Report            → BarChart3, TrendingUp
Settings          → Settings2
Streak            → Flame
XP / Points       → Sparkles
Mood              → Sun, Cloud, CloudRain, Wind, Sunset
Subject icons     → Atom (Physics), FlaskConical (Chem), Leaf (Bio), 
                    Calculator (Math), BookOpen (Bangla), Globe (English),
                    Landmark (BGS), Moon (Islam), Monitor (ICT)
```

Animated moments (use Lottie JSON from lottiefiles.com, free license):
```
Badge unlock      → Lottie confetti/stars burst
Streak milestone  → Lottie flame animation
Pomodoro complete → Lottie checkmark bloom
Onboarding        → Lottie flower growing
Break time        → Lottie gentle breathing circle
Weekly report     → Lottie sparkle/celebration
```

### 3.4 Animation Principles (Framer Motion)

```js
// Standard page transition (use in PageWrapper.jsx)
const pageVariants = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.3, ease: [0.22, 1, 0.36, 1] } },
  exit:    { opacity: 0, y: -10, transition: { duration: 0.2 } }
};

// Card entrance (staggered)
const containerVariants = {
  animate: { transition: { staggerChildren: 0.07 } }
};
const cardVariants = {
  initial: { opacity: 0, scale: 0.96, y: 12 },
  animate: { opacity: 1, scale: 1, y: 0, transition: { type: 'spring', stiffness: 300, damping: 24 } }
};

// Bottom sheet modal
const sheetVariants = {
  initial: { y: '100%' },
  animate: { y: 0, transition: { type: 'spring', stiffness: 400, damping: 40 } },
  exit:    { y: '100%', transition: { duration: 0.25 } }
};

// Tap feedback on all interactive elements
whileTap={{ scale: 0.96 }}
whileHover={{ scale: 1.02 }}
```

Rules:
- Every page transition: slide up + fade in
- Every card list: staggered entrance (0.07s between children)
- Pomodoro timer ring: `strokeDashoffset` transition, duration matching remaining time
- All buttons: `whileTap={{ scale: 0.96 }}` always
- No animation should exceed 400ms (mobile performance)
- Use `will-change: transform` sparingly, only on the timer ring

### 3.5 Decorative Flourishes (CSS only)

Add these as pseudo-elements or SVG overlays on header cards:
- Subtle dot grid pattern on the home page hero area
- Thin floral SVG border on diary page header
- Soft radial gradient "glow" behind badge unlock modal
- Scattered tiny circle dots (`bg-rose-100 opacity-40 rounded-full`) as floating decorations

---

## SECTION 4 — Data Architecture (Dexie.js)

All data lives in the browser's IndexedDB via Dexie. No backend, fully offline.

```js
// src/db/index.js

import Dexie from 'dexie';

export const db = new Dexie('StudyBloomDB');

db.version(1).stores({
  // User profile & settings (single record, id = 1)
  settings:        '++id, examDate, name, totalXP, currentStreak, longestStreak',

  // One record per study session (Pomodoro or manual log)
  sessions:        '++id, subjectCode, chapterIndex, date, durationMins, focusRating, pomodoroCount, notes',

  // One record per calendar day for habit tracking
  habitLogs:       '++id, date, habits',   // habits = JSON array [{id, completed}]

  // Daily diary entries
  diaryEntries:    '++id, date, mood, studiedWhat, whatWasHard, proudOf',

  // Per-subject progress state
  subjectProgress: '++id, subjectCode, chaptersCompleted, totalMinutes, lastStudiedDate',

  // Earned badges
  earnedBadges:    '++id, badgeId, earnedDate, seen',

  // Pomodoro session history (for report)
  pomodoroLog:     '++id, subjectCode, startTime, endTime, completed, breaksTaken',
});
```

**Zustand stores (in-memory, synced to localStorage):**

```js
// useTimerStore.js — persists so timer survives tab switching
{
  isRunning: false,
  isPaused: false,
  isBreak: false,
  secondsLeft: 1500,         // 25 * 60
  sessionDuration: 25,       // minutes
  breakDuration: 5,
  currentSubject: null,
  pomodorosCompleted: 0,
  actions: { start, pause, resume, stop, tick, setSubject }
}

// useSettingsStore.js
{
  name: '',
  examDate: null,
  notificationsEnabled: false,
  hasOnboarded: false,
  dailyTargetMins: 180,
}

// useAppStore.js
{
  todayMood: null,
  activeTab: 'home',
  pendingBadge: null,        // badge to show unlock modal for
}
```

---

## SECTION 5 — Screen-by-Screen Specification

### Screen 1: Onboarding (first launch only)

**Trigger:** `hasOnboarded === false` in settings store

3 slides with smooth horizontal transitions:
1. **Welcome slide** — Lottie flower blooming, app name in Playfair Display, tagline in Caveat: *"Your cozy study companion 🌸"*
2. **Name input** — "What should I call you?" → text input, large and soft
3. **Exam date** — "When is your mid-term?" → date picker, then shows: *"That's X days away! Let's get you ready."*

On complete: save to settingsStore + Dexie, mark `hasOnboarded = true`, navigate to Home.

---

### Screen 2: Home — Morning Garden

**Header area:**
- Top: small greeting — *"Good morning, [Name]"* in Nunito 500
- Big card with soft radial gradient background: today's date (Playfair Display), days to exam countdown in a pill badge (`X days left`)
- Below: rotating motivational quote in Caveat font, italic

**Mood Check-In card** (shown once per day, disappears after selection):
- Label: *"How are you feeling today?"*
- 5 Lucide icons in a row: Sun (great), Smile (good), Meh (okay), CloudRain (tired), Frown (stressed)
- Selection animates: selected icon scales up, gets rose background ring
- Stores mood in Dexie diaryEntries for today

**Coach Nudge card** (smart, context-aware):
- Logic (in useCoachNudge hook):
  - If Physics not studied in 2+ days → *"Physics hasn't seen you in 2 days! Let's fix that today."*
  - If streak at risk → *"Study at least one session today to protect your [N]-day streak!"*
  - If exam < 14 days → *"[N] days to exam — every session counts now!"*
  - If last 3 sessions all same subject → *"You've been on [subject] a lot. Balance it with [subject]."*
  - Default (good) → *"You're doing great! Keep your momentum going."*
- Soft sage-green card with Leaf icon, dismiss button

**Today's Task List:**
- Pulled from the weekly schedule (matching today's day)
- Each slot shown as a checklist item with subject icon + subject name + time
- Tap to mark done → strikethrough + soft checkmark animation → XP earned toast
- "+ Add custom task" at bottom

**Streak Flower:**
- A small SVG flower at bottom of home. Each petal = one day of streak.
- 0 days: just a stem and leaves
- 3 days: 3 petals
- 7 days: full bloom (all 7 petals)
- 14 days: second ring of petals appears
- On tap: shows streak count + longest streak

---

### Screen 3: Focus Room — Pomodoro

**Entry screen:**
- Subject selector (horizontal scroll chips with subject icons)
- Session duration: 25 / 45 / 60 min buttons
- Break duration: 5 / 10 / 15 min
- Big soft "Start Focus" button with Framer spring press animation

**Active timer screen (full screen, immersive):**
- Background: very soft gradient (`var(--color-rose-soft)` to `var(--color-lavender)`)
- Center: large animated SVG ring timer
  - Outer ring: `stroke-dashoffset` animated as time counts down
  - Inner: big countdown number in Playfair Display (e.g. `23:45`)
  - Under number: subject name + Lucide subject icon
- Bottom row: Pause button (with Framer spring), Stop button
- Small petal row: each completed Pomodoro = one petal animates in

**Break screen:**
- Different color (sage green tones)
- Lottie gentle breathing animation (in / out)
- Break countdown
- Tip: *"Stand up, stretch, drink water!"*
- "Skip break" button

**Session complete modal (bottom sheet):**
- Lottie checkmark animation at top
- Shows: Subject studied, duration, XP earned (with animated number count-up)
- 3 inputs:
  - Which chapter/topic? (text)
  - Focus rating: 1–5 star tap
  - Quick note (optional)
- "Save Session" → saves to Dexie sessions table → updates subject progress

---

### Screen 4: Schedule — Weekly Planner

**Header:** Week dates (Mon–Sun), horizontal scroll to navigate weeks.

**Day selector:** 7 pill buttons at top. Today highlighted in rose. School days have a small school icon indicator.

**Time slots list for selected day:**
- Pre-loaded from the study plan data (constants.js)
- Each slot card shows: time range, subject icon, subject name, activity description
- Status indicator: upcoming / in-progress / completed / skipped
- Tap → bottom sheet with options: Mark Done (+XP), Reschedule, Skip, Add note

**Add custom slot button** (+ floating action button, bottom right):
- Time picker + subject picker + note → saved as custom slot for that day

**Visual design:** alternate slot cards between `var(--color-surface)` and white for readability. School/break slots are visually muted.

---

### Screen 5: Subject Garden

**Layout:** 2-column grid of SubjectCards

**Each SubjectCard:**
- Top half: `PlantGrowth` SVG component
  - Stage 0 (0% chapters): seed in soil
  - Stage 1 (1–25%): small sprout
  - Stage 2 (26–50%): growing stem with leaves
  - Stage 3 (51–75%): plant with bud
  - Stage 4 (76–99%): full plant with flower
  - Stage 5 (100%): blooming flower (also triggers a badge)
- Subject name (Playfair Display) + subject icon (Lucide)
- Progress bar: chapters done / total chapters
- Small stats row: `X hrs this week`, `Last studied: 2 days ago`
- Quick Log button (+)

**On tap → SubjectDetail bottom sheet:**
- Chapter list (from constants.js, pre-loaded per subject)
- Each chapter: checkbox, tap to mark complete
- Completion triggers XP + potential badge check
- Stats: total time, sessions count, average focus rating
- Study strategy tip card (from the study plan data)

---

### Screen 6: Badge Cabinet

**Header:** Total badges earned / total badges available (`8 / 22 badges`)

**Grid layout:** 3 columns of badge cards

**Badge states:**
- **Earned:** full color, soft glow shadow (`box-shadow: 0 0 12px var(--color-rose)`)
- **Locked:** grayscale, 40% opacity, blurred icon, shows hint text on tap

**Badge definitions (constants.js):**
```js
export const BADGES = [
  // Streak badges
  { id: 'streak_3',    name: '3-Day Spark',        icon: 'Flame',        condition: 'streak >= 3',    hint: 'Study 3 days in a row' },
  { id: 'streak_7',    name: 'Week Warrior',        icon: 'Flame',        condition: 'streak >= 7' },
  { id: 'streak_14',   name: 'Fortnight Focus',     icon: 'Flame',        condition: 'streak >= 14' },
  { id: 'streak_30',   name: 'Unstoppable',         icon: 'Flame',        condition: 'streak >= 30' },

  // Subject chapter completion
  { id: 'phy_ch1',     name: 'Physics Begins',      icon: 'Atom',         condition: 'phy_chapters >= 1' },
  { id: 'phy_master',  name: 'Physics Master',      icon: 'Atom',         condition: 'phy_chapters >= 8' },
  { id: 'math_warrior',name: 'Math Warrior',        icon: 'Calculator',   condition: 'gm_chapters >= 5' },
  { id: 'bio_bloom',   name: 'Bio Bloom',           icon: 'Leaf',         condition: 'bio_chapters >= 8' },
  { id: 'chem_lab',    name: 'Lab Ready',           icon: 'FlaskConical', condition: 'che_chapters >= 4' },
  { id: 'full_garden', name: 'Full Garden',         icon: 'Flower2',      condition: 'all_subjects_50pct' },

  // Pomodoro badges
  { id: 'first_pomo',  name: 'First Focus',         icon: 'Timer',        condition: 'pomodoros >= 1' },
  { id: 'pomo_10',     name: 'Focus Veteran',       icon: 'Timer',        condition: 'pomodoros >= 10' },
  { id: 'pomo_50',     name: 'Deep Worker',         icon: 'Brain',        condition: 'pomodoros >= 50' },

  // Time badges
  { id: 'hrs_10',      name: '10 Hours In',         icon: 'Clock',        condition: 'totalHours >= 10' },
  { id: 'hrs_50',      name: 'Dedicated Scholar',   icon: 'Clock',        condition: 'totalHours >= 50' },

  // Diary badges
  { id: 'first_diary', name: 'Dear Diary',          icon: 'BookHeart',    condition: 'diaryEntries >= 1' },
  { id: 'diary_7',     name: 'Reflective Mind',     icon: 'BookHeart',    condition: 'diaryEntries >= 7' },

  // Behavior badges
  { id: 'early_bird',  name: 'Early Bird',          icon: 'Sunrise',      condition: 'session_before_9am' },
  { id: 'night_owl',   name: 'Night Owl',           icon: 'Moon',         condition: 'session_after_9pm' },
  { id: 'full_week',   name: 'Perfect Week',        icon: 'CalendarCheck',condition: 'all_7_days_studied' },
  { id: 'exam_ready',  name: 'Exam Ready',          icon: 'Trophy',       condition: 'all_subjects_75pct' },
  { id: 'bloom',       name: 'StudyBloom',          icon: 'Sparkles',     condition: 'all_subjects_100pct' },
];
```

**Badge Unlock Modal:**
- Triggered when `pendingBadge` is set in appStore
- Full-screen overlay, dark blurred backdrop
- Center: Lottie confetti/stars burst
- Badge icon large + badge name in Playfair Display
- *"You earned this!"* in Caveat
- "Yay!" close button

---

### Screen 7: Diary

**Layout:** Two sections — Today's Entry + Past Entries

**Today's Entry card** (top, always visible):
- Date in Playfair Display
- Mood icon (from today's home check-in, auto-populated)
- 3 textarea prompts in Caveat font:
  1. *"What did I study today?"*
  2. *"What felt difficult?"*
  3. *"One thing I'm proud of today 🌸"*
- Word count badge (soft encouragement: *"Keep writing!"*)
- Save button → saves to Dexie + awards XP if first entry of day

**Past Entries** (scrollable, below fold):
- Cards styled like torn journal pages — slightly off-white, subtle paper texture via `background-image` CSS noise
- Shows date, mood icon, truncated entries
- Tap to expand full entry in a bottom sheet
- Entries sorted newest first

---

### Screen 8: Weekly Report

**Accessed via:** More tab → Report, or bottom nav if space allows.

**Layout (vertical scroll):**

**1. Week summary hero card:**
- Week label (e.g. *"Week of Apr 28 – May 4"*)
- Big 3-stat row:
  - Total study time (hrs + mins)
  - Sessions completed
  - XP earned this week
- Compared to previous week: small `+12%` or `-5%` delta badge

**2. Subject Breakdown (horizontal bar chart via Recharts):**
- Each subject: color bar showing minutes studied this week
- Rose colors matching subject priority (red = Physics/Math, sage = Bio/Chem, etc.)

**3. 30-Day Streak Calendar:**
- Grid of 30 small circles (5 rows × 6 cols)
- Each circle: filled (studied) or empty (missed) or today ring
- Color intensity varies with hours studied that day (light = < 1hr, medium = 1–3hrs, deep = 3+hrs)

**4. Coach Insight (personalized weekly feedback):**
Logic in `generateWeeklyInsight(weekData)` util:
```js
// Examples:
if (physicsMinutes < 60) → "Physics needs more love — under 1 hour this week."
if (gmProblems === 0)    → "No Math practice logged! That's this week's biggest gap."
if (streak >= 7)         → "7-day streak! You're building real momentum."
if (totalHours > 20)     → "Incredible week — 20+ hours is exam-level preparation!"
```

**5. Exam Countdown card:**
- Days remaining, progress bar showing study plan completion %
- Phase indicator: which phase she's in (1–4)
- *"[X] days left. You're in Phase [N]."*

---

### Screen 9: Study Plan (Reference)

This is a read-only reference screen. Port the content from the original study_plan.jsx. Adapt it to match StudyBloom's design system (cottagecore colors, Playfair Display headings, etc.).

Tabs within this screen:
1. **Priority Map** — subject priorities with color-coded cards
2. **4-Phase Plan** — expandable phase cards with phase tasks
3. **Weekly Schedule** — the same day-by-day schedule
4. **Study Methods** — active recall guide, 30-min block method
5. **Subject Tips** — expandable per-subject strategies

The key difference from the standalone JSX: make it feel like a cozy guidebook, not a dashboard. Use parchment-toned cards, Playfair Display for section names, handwritten Caveat for tips and notes.

---

### Screen 10: Settings

- **Profile:** Name edit, exam date edit
- **Daily Target:** Slider (1–6 hours), shown on home as today's goal
- **Notifications:** Toggle + configure reminder times
  - Morning reminder time picker
  - Afternoon nudge toggle
  - Streak protection toggle
- **Study Plan:** Link back to plan screen
- **Data:** "Export my data" (downloads JSON), "Reset all data" (with confirmation)
- **Install app:** Banner + button to trigger PWA install prompt
- **About:** App version, built with love note

---

## SECTION 6 — Notification System

Use the **Web Notifications API** + **Service Worker** for background notifications. Schedule via `setTimeout` for same-session, or use periodic background sync for cross-session.

```js
// useNotifications.js
async function requestPermission() {
  const result = await Notification.requestPermission();
  return result === 'granted';
}

function scheduleNotification(title, body, delayMs) {
  setTimeout(() => {
    if (Notification.permission === 'granted') {
      new Notification(title, {
        body,
        icon: '/icons/icon-192x192.png',
        badge: '/icons/badge-72x72.png',
        vibrate: [100, 50, 100],
      });
    }
  }, delayMs);
}
```

**Smart notification triggers:**
```js
// Morning (scheduled at app open, fires at 8am if not already studied)
"Good morning, [Name]! 🌸 Your garden is waiting."

// Afternoon nudge (if no session by 4pm)
"Hey [Name] — no study session yet today. Even 25 minutes counts! 🌿"

// Streak protection (9pm if no session logged)
"Your [N]-day streak is at risk! Log a session before midnight 🔥"

// Subject-specific (checked daily)
"Physics hasn't been touched in 3 days — give it some attention today ⚛️"

// Exam proximity
"[N] days to exam! Let's make today count 📖"
```

---

## SECTION 7 — PWA Configuration

### vite.config.js
```js
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { VitePWA } from 'vite-plugin-pwa';

export default defineConfig({
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: ['icons/*.png', 'lottie/*.json'],
      manifest: {
        name: 'StudyBloom',
        short_name: 'StudyBloom',
        description: 'Your cozy study companion',
        theme_color: '#E8A0BF',
        background_color: '#FFF8F5',
        display: 'standalone',
        orientation: 'portrait',
        start_url: '/',
        icons: [
          { src: '/icons/icon-192x192.png', sizes: '192x192', type: 'image/png' },
          { src: '/icons/icon-512x512.png', sizes: '512x512', type: 'image/png' },
          { src: '/icons/icon-512x512-maskable.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
        ],
      },
      workbox: {
        globPatterns: ['**/*.{js,css,html,ico,png,svg,json}'],
        runtimeCaching: [{
          urlPattern: /^https:\/\/fonts\.googleapis\.com\/.*/i,
          handler: 'CacheFirst',
          options: { cacheName: 'google-fonts-cache', expiration: { maxEntries: 10, maxAgeSeconds: 60 * 60 * 24 * 365 } }
        }]
      }
    })
  ]
});
```

---

## SECTION 8 — Constants & Pre-loaded Data

All subjects, chapters, schedule, badges, quotes, and coach messages live in `src/utils/constants.js`. This is the single source of truth. It is pre-loaded with her syllabus. She can add/edit but the defaults are already there.

```js
// Sample structure (full file will be longer)

export const SUBJECTS = [
  {
    code: 'PHY', name: 'Physics', nameBn: 'পদার্থবিজ্ঞান',
    icon: 'Atom', color: '#F4A4A4', colorSoft: '#FDF0F0',
    priority: 'high',
    chapters: [
      { index: 0, name: 'Chapter 1', nameBn: 'অধ্যায় ১', completed: false },
      // ... chapters 1-8
    ]
  },
  {
    code: 'GM', name: 'General Math', nameBn: 'সাধারণ গণিত',
    icon: 'Calculator', color: '#F4A4A4', colorSoft: '#FDF0F0',
    priority: 'high',
    chapters: [
      { index: 0, name: 'Chapter 1' }, { index: 1, name: 'Chapter 2' },
      { index: 2, name: 'Chapter 3' }, { index: 3, name: 'Chapter 5' },
      { index: 4, name: 'Chapter 7' }, { index: 5, name: 'Chapter 9' },
      { index: 6, name: 'Chapter 29' },
    ]
  },
  // ... all 12 subjects
];

export const MOTIVATIONAL_QUOTES = [
  { text: "Every expert was once a beginner.", author: "Helen Hayes" },
  { text: "You don't have to be great to start, but you have to start to be great.", author: "Zig Ziglar" },
  { text: "Bloom where you are planted.", author: "Saint Francis de Sales" },
  // 30+ quotes, rotate daily by day-of-year index
];

export const WEEKLY_SCHEDULE = {
  Saturday:  { type: 'school', slots: [ /* ... from study plan */ ] },
  Sunday:    { type: 'school', slots: [ /* ... */ ] },
  // ...
};
```

---

## SECTION 9 — XP System

```
Complete Pomodoro (25 min)     +20 XP
Complete long session (45 min) +35 XP
Mark chapter complete          +50 XP
Write diary entry              +15 XP
Log mood check-in              +5 XP
Complete all today's tasks      +30 XP bonus
First session of day            +10 XP bonus (early bird bonus if before 9am: +15 XP)
7-day streak milestone          +100 XP
Full subject completed          +200 XP
```

XP has no direct redemption currently (no coin shop needed since badges are the reward). XP is displayed as a lifetime total and weekly total in the report. Optionally, XP thresholds unlock a "Study Level" (Sprout → Seedling → Bloom → Garden → Scholar → Master) shown on the home page.

---

## SECTION 10 — Code Quality Rules

Follow these in every file:

1. **No component over 200 lines** — if longer, split into sub-components in the same feature folder
2. **No inline styles** — Tailwind classes only (except CSS variables and Framer Motion values)
3. **All Dexie queries in custom hooks**, never directly in components (e.g. `useStudySessions.js`)
4. **All date math via date-fns**, never raw JS Date arithmetic
5. **Constants never hardcoded in components** — always imported from `utils/constants.js`
6. **Zustand stores only for ephemeral/session state** — everything persistent goes to Dexie
7. **Error boundaries** — wrap each feature page in an `<ErrorBoundary>` component
8. **Loading states** — every Dexie query shows a soft skeleton loader, never blank screen

---

## SECTION 11 — Navigation Structure

**Bottom Navigation (5 tabs, always visible):**
```
Tab 1: Home       → Sprout icon
Tab 2: Focus      → Timer icon
Tab 3: Schedule   → CalendarDays icon
Tab 4: Garden     → Flower2 icon
Tab 5: More       → Grid2x2 icon (opens a bottom sheet with: Diary, Badges, Report, Plan, Settings)
```

Middle tab (Focus) is slightly elevated — a soft rose pill background to make it the primary CTA.

Bottom nav has soft blur backdrop: `backdrop-filter: blur(12px); background: rgba(255,248,245,0.85);`

**Page transitions:** All navigations slide up/down (no horizontal slide — feels more natural on mobile).

---

## SECTION 12 — Build & Deploy

```bash
# Install
npm create vite@latest studybloom -- --template react
cd studybloom
npm install framer-motion zustand dexie dexie-react-hooks lucide-react lottie-react date-fns recharts
npm install -D tailwindcss postcss autoprefixer vite-plugin-pwa
npx tailwindcss init -p

# Dev
npm run dev

# Build
npm run build

# Deploy (Netlify or Vercel — both free)
# Drag & drop the dist/ folder to Netlify, or connect GitHub repo to Vercel
```

**Vercel is recommended** — zero config, automatic HTTPS, instant deploy.
Once deployed, she opens the URL in Chrome on her Android phone → Chrome shows "Add to Home Screen" banner → installed, works offline.

---

## SUMMARY — What This App Is

StudyBloom is a mobile-first offline PWA — a cozy pocket study OS built for a Class 9 science student in Bangladesh preparing for mid-term exams. It combines:

- A **morning journal / mood check-in** that sets the tone for the day
- A **smart coach** that nudges based on real study data
- An **immersive Pomodoro timer** that makes focused study feel like a ritual
- A **Subject Garden** that makes chapter completion visual and satisfying
- A **badge system** that celebrates consistency and milestones
- A **weekly report** that shows honest progress with personalized feedback
- A **built-in study plan** pre-loaded with her full Class 9 syllabus
- A **diary** for daily reflection that makes studying feel personal

The aesthetic is **Soft Pastel / Cottagecore** — warm off-whites, dusty rose, sage green — with Playfair Display for elegance, Nunito for warmth, and Caveat for the handwritten diary feel. Framer Motion ensures every interaction feels smooth and delightful.

---
*Specification version 1.0 — StudyBloom for Class 9 Science, Bangladesh*
