import { format, differenceInDays, parseISO, subDays, isToday, isYesterday } from 'date-fns';

/**
 * Calculates current streak and heatmap data from a list of logs
 * @param {Array} logs - Array of objects with a 'date' property (YYYY-MM-DD)
 */
export const calculateStreak = (logs) => {
  if (!logs || logs.length === 0) return { currentStreak: 0, heatmap: {} };

  // Get unique dates and sort them descending
  const dates = [...new Set(logs.map(log => log.date))].sort((a, b) => b.localeCompare(a));
  
  let streak = 0;
  const today = format(new Date(), 'yyyy-MM-dd');
  const yesterday = format(subDays(new Date(), 1), 'yyyy-MM-dd');

  // If latest log is not today or yesterday, streak is broken (0)
  if (dates[0] !== today && dates[0] !== yesterday) {
    return { currentStreak: 0, heatmap: generateHeatmap(dates) };
  }

  // Calculate consecutive days
  let expectedDate = parseISO(dates[0]);
  streak = 1;

  for (let i = 1; i < dates.length; i++) {
    const currentDate = parseISO(dates[i]);
    const diff = differenceInDays(expectedDate, currentDate);
    
    if (diff === 1) {
      streak++;
      expectedDate = currentDate;
    } else if (diff === 0) {
      continue; // Multiple logs on same day
    } else {
      break; // Gap found
    }
  }

  return { 
    currentStreak: streak, 
    heatmap: generateHeatmap(dates) 
  };
};

const generateHeatmap = (dates) => {
  const map = {};
  dates.forEach(date => {
    map[date] = (map[date] || 0) + 1;
  });
  return map;
};
