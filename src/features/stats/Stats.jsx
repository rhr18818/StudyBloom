import { PageWrapper } from '../../components/PageWrapper';
import { Card } from '../../components/Card';
import { useLiveQuery } from 'dexie-react-hooks';
import { db } from '../../db';
import { calculateStreak } from '../../utils/streak';
import { format, startOfMonth, endOfMonth, eachDayOfInterval, isSameMonth, subMonths, addMonths, startOfWeek, endOfWeek } from 'date-fns';
import { ChevronLeft, ChevronRight, Flame } from 'lucide-react';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export const Stats = ({ onBack }) => {
  const [viewDate, setViewDate] = useState(new Date());
  
  const sessions = useLiveQuery(() => db.sessions.toArray()) || [];
  const { currentStreak, heatmap } = calculateStreak(sessions);

  const monthStart = startOfMonth(viewDate);
  const monthEnd = endOfMonth(viewDate);
  const calendarStart = startOfWeek(monthStart, { weekStartsOn: 1 });
  const calendarEnd = endOfWeek(monthEnd, { weekStartsOn: 1 });
  
  const days = eachDayOfInterval({ start: calendarStart, end: calendarEnd });

  return (
    <PageWrapper className="pt-12 px-6">
      <header className="mb-8 flex items-center gap-4">
        <button onClick={onBack} className="w-10 h-10 rounded-full bg-white border border-surface-2 flex items-center justify-center text-text-soft hover:text-rose transition-colors shadow-sm">
          <ChevronLeft size={24} />
        </button>
        <h1 className="text-3xl font-heading text-text font-bold">Your Growth</h1>
      </header>

      {/* Streak Hero */}
      <Card className="mb-10 p-8 flex flex-col items-center justify-center !rounded-[2.5rem] bg-gradient-to-br from-rose to-rose-deep text-white shadow-lg relative overflow-hidden">
        <Flame size={120} className="absolute -right-8 -top-8 opacity-20 rotate-12" />
        <span className="text-xs font-bold uppercase tracking-[0.2em] mb-2 opacity-80">Current Streak</span>
        <span className="text-7xl font-heading font-bold mb-2">{currentStreak}</span>
        <span className="text-lg font-body font-bold opacity-90">Days of Blooming</span>
      </Card>

      {/* Heatmap Section */}
      <section className="mb-10">
        <Card className="p-6 !rounded-[2.5rem] bg-white border border-surface-2 shadow-sm">
          <div className="flex justify-between items-center mb-6">
            <div className="flex flex-col">
              <span className="text-xl font-heading font-bold text-text">{format(viewDate, 'MMMM')}</span>
              <span className="text-[10px] font-bold text-text-muted uppercase tracking-widest">{format(viewDate, 'yyyy')}</span>
            </div>
            <div className="flex gap-2">
              <button onClick={() => setViewDate(subMonths(viewDate, 1))} className="w-8 h-8 flex items-center justify-center bg-surface rounded-full text-text-soft hover:bg-surface-2 transition-colors">
                <ChevronLeft size={16} />
              </button>
              <button onClick={() => setViewDate(addMonths(viewDate, 1))} className="w-8 h-8 flex items-center justify-center bg-surface rounded-full text-text-soft hover:bg-surface-2 transition-colors">
                <ChevronRight size={16} />
              </button>
            </div>
          </div>

          <div className="grid grid-cols-7 gap-1.5 mb-6">
            {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((d) => (
              <div key={d} className="text-[8px] font-bold text-text-muted/40 text-center uppercase tracking-tighter">{d}</div>
            ))}
            {days.map((day) => {
              const dateStr = format(day, 'yyyy-MM-dd');
              const count = heatmap[dateStr] || 0;
              const isCurrentMonth = isSameMonth(day, viewDate);
              
              // Intensity-based colors
              let colorClass = 'bg-surface-2/50';
              if (count === 1) colorClass = 'bg-rose-soft';
              else if (count === 2) colorClass = 'bg-rose';
              else if (count >= 3) colorClass = 'bg-rose-deep';

              return (
                <div
                  key={dateStr}
                  className={`aspect-square rounded-[4px] transition-all duration-500 ${
                    !isCurrentMonth ? 'opacity-0' : ''
                  } ${colorClass} ${count > 0 ? 'shadow-[0_2px_4px_rgba(255,107,139,0.3)] scale-[1.05]' : 'border border-surface-2/20'}`}
                  title={`${dateStr}: ${count} sessions`}
                />
              );
            })}
          </div>

          <div className="flex items-center justify-end gap-2 text-[8px] font-bold text-text-muted uppercase tracking-widest">
            <span>Less</span>
            <div className="flex gap-1">
              <div className="w-3 h-3 rounded-[3px] bg-surface-2/50" />
              <div className="w-3 h-3 rounded-[3px] bg-rose-soft" />
              <div className="w-3 h-3 rounded-[3px] bg-rose" />
              <div className="w-3 h-3 rounded-[3px] bg-rose-deep" />
            </div>
            <span>More</span>
          </div>
        </Card>
      </section>
    </PageWrapper>
  );
};
