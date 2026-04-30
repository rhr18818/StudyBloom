import Dexie from 'dexie';

export const db = new Dexie('StudyBloomDB');

db.version(2).stores({
  settings: 'id', // 'settings' with id=1
  sessions: '++id, date, subjectId, duration, rating', // completed pomodoro sessions
  habitLogs: '++id, date, type', // e.g., 'water', 'exercise'
  diaryEntries: 'date, content, mood', // YYYY-MM-DD as primary key
  subjectProgress: 'subjectId, hoursLogged, level', 
  earnedBadges: 'badgeId, dateEarned',
  pomodoroLog: '++id, date, duration',
  tasks: '++id, date, title, priority, duration, completed'
});

export const initDbDefaults = async () => {
  const settings = await db.settings.get('user');
  if (!settings) {
    await db.settings.put({
      id: 'user',
      name: '',
      examDate: null,
      hasOnboarded: false,
      dailyTargetMins: 180
    });
  }
};
