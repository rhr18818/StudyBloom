export const SUBJECTS = [
  { id: 'phy', name: 'Physics (PHY)', priority: 'HIGH', icon: 'CircleAlert', color: 'text-rose-deep', ch: '1-8', hrs: 6, strategy: 'Formula -> Concept -> Solve. Never just re-read.' },
  { id: 'gm', name: 'General Math (GM)', priority: 'HIGH', icon: 'CircleAlert', color: 'text-rose-deep', ch: '1,2,3,5,7,9,29', hrs: 6, strategy: 'Math is ONLY learned by doing. 0 re-reading.' },
  { id: 'hm', name: 'Higher Math (HM)', priority: 'HIGH', icon: 'CircleAlert', color: 'text-rose-deep', ch: '1,2,3,4,22,24', hrs: 5, strategy: '15 mins of HM every single day.' },
  { id: 'che', name: 'Chemistry (CHE)', priority: 'MEDIUM-HIGH', icon: 'Flame', color: 'text-rose', ch: '1-8', hrs: 5, strategy: 'Definitions + reactions + equations. Flashcard method.' },
  { id: 'bio', name: 'Biology (BIO)', priority: 'MEDIUM-HIGH', icon: 'Dna', color: 'text-sage-deep', ch: '1-8', hrs: 4, strategy: 'Biology is visual. Draw every diagram.' },
  { id: 'ban1', name: 'Bangla 1st (BAN1)', priority: 'MEDIUM', icon: 'BookOpen', color: 'text-text-soft', hrs: 4, strategy: 'Focus on literature and comprehension.' },
  { id: 'ban2', name: 'Bangla 2nd (BAN2)', priority: 'MEDIUM', icon: 'BookType', color: 'text-text-soft', hrs: 3, strategy: 'Grammar and writing practice.' },
  { id: 'eng1', name: 'English 1st (ENG1)', priority: 'MEDIUM', icon: 'Languages', color: 'text-text-soft', hrs: 3, strategy: 'Reading and writing skills.' },
  { id: 'eng2', name: 'English 2nd (ENG2)', priority: 'MEDIUM', icon: 'PenTool', color: 'text-text-soft', hrs: 3, strategy: 'Grammar rules and application.' },
  { id: 'bgs', name: 'BGS', priority: 'LIGHTER', icon: 'Globe', color: 'text-sage', hrs: 2, strategy: 'Read like a story. Map concepts.' },
  { id: 'islam', name: 'Islam', priority: 'LIGHTER', icon: 'MoonStar', color: 'text-sage', hrs: 2, strategy: 'Key verses and moral lessons.' },
  { id: 'ict', name: 'ICT', priority: 'LIGHTER', icon: 'MonitorSmartphone', color: 'text-sage', hrs: 1, strategy: 'Practical application and basic concepts.' }
];

export const PHASES = [
  { id: 1, name: 'Phase 1: Foundation Week (Week 1-2)', goal: 'Build basics. Understand every concept.', hours: '3 hours/day' },
  { id: 2, name: 'Phase 2: Coverage Sprint (Week 3-4)', goal: 'Cover ALL remaining syllabus.', hours: '4 hours/day' },
  { id: 3, name: 'Phase 3: Practice & Writing (Week 5-6)', goal: 'Write answers under timed conditions.', hours: '5 hours/day' },
  { id: 4, name: 'Phase 4: Final Revision (Week 7-8)', goal: 'Rapid revision.', hours: '5-6 hours/day' }
];

export const STUDY_METHODS = [
  { id: 1, title: 'Active Recall', wrong: 'Re-reading 3 times.', right: 'Read once -> close book -> write from memory.', wrongIcon: 'XCircle', rightIcon: 'CheckCircle2' },
  { id: 2, title: 'Problem First', wrong: 'Reading solved examples.', right: 'Try yourself first, then check.', wrongIcon: 'XCircle', rightIcon: 'CheckCircle2' },
  { id: 3, title: 'Pomodoro', wrong: 'Studying 3 hours straight.', right: '45 min study -> 10 min break.', wrongIcon: 'XCircle', rightIcon: 'CheckCircle2' },
  { id: 4, title: 'Draw to Learn', wrong: 'Leaving Biology diagrams to imagination.', right: 'Draw by hand.', wrongIcon: 'XCircle', rightIcon: 'CheckCircle2' },
  { id: 5, title: 'Bullet Recall', wrong: 'Memorizing word by word.', right: '5 key points per topic.', wrongIcon: 'XCircle', rightIcon: 'CheckCircle2' }
];

export const WEEKLY_SCHEDULE = {
  schoolDays: {
    days: ['Saturday', 'Sunday', 'Monday', 'Tuesday', 'Wednesday'],
    blocks: [
      { time: '3:00 PM - 5:00 PM', label: 'Subject 1' },
      { time: '5:30 PM - 7:00 PM', label: 'Subject 2' },
      { time: '8:00 PM - 9:30 PM', label: 'Subject 3' }
    ]
  },
  freeDays: {
    days: ['Thursday', 'Friday'],
    blocks: [
      { time: '7:00 AM - 9:00 AM', label: 'Morning Block 1' },
      { time: '9:30 AM - 11:30 AM', label: 'Morning Block 2' },
      { time: '3:00 PM - 5:00 PM', label: 'Afternoon Block' },
      { time: '6:00 PM - 8:00 PM', label: 'Evening Block' }
    ]
  }
};

export const BADGES = [
  { id: 'first_pomodoro', name: 'Seed Planter', description: 'Completed first focus session', icon: 'Sprout', color: 'text-sage' },
  { id: 'streak_3', name: 'Growing Bud', description: '3 day study streak', icon: 'Leaf', color: 'text-sage-deep' },
  { id: 'streak_7', name: 'First Bloom', description: '7 day study streak', icon: 'Flower2', color: 'text-rose' },
  { id: 'master_phy', name: 'Physics Master', description: 'Completed Physics goals', icon: 'Zap', color: 'text-rose-deep' },
  { id: 'master_math', name: 'Math Wizard', description: 'Completed Math goals', icon: 'Calculator', color: 'text-text-soft' }
];
