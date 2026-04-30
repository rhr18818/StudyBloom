import { useState } from 'react';
import { PageWrapper } from '../../components/PageWrapper';
import { Card } from '../../components/Card';
import { Button } from '../../components/Button';
import { WEEKLY_SCHEDULE } from '../../utils/constants';
import { ChevronLeft, ChevronRight, Plus, Calendar as CalendarIcon, X } from 'lucide-react';
import { format, addDays, startOfWeek, isSameDay } from 'date-fns';
import { useLiveQuery } from 'dexie-react-hooks';
import { db } from '../../db';

export const Schedule = () => {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [showAddModal, setShowAddModal] = useState(false);
  const [newTask, setNewTask] = useState({ title: '', duration: '45 mins', priority: 'High' });
  
  const weekStart = startOfWeek(currentDate, { weekStartsOn: 1 });
  const weekDays = Array.from({ length: 7 }).map((_, i) => addDays(weekStart, i));

  const getBlocksForDay = (dayStr) => {
    if (WEEKLY_SCHEDULE.schoolDays.days.includes(dayStr)) {
      return WEEKLY_SCHEDULE.schoolDays.blocks;
    }
    if (WEEKLY_SCHEDULE.freeDays.days.includes(dayStr)) {
      return WEEKLY_SCHEDULE.freeDays.blocks;
    }
    return [];
  };

  const dayName = format(currentDate, 'EEEE');
  const dateStr = format(currentDate, 'yyyy-MM-dd');
  
  const blocks = getBlocksForDay(dayName);
  const customTasks = useLiveQuery(() => db.tasks.where('date').equals(dateStr).toArray(), [dateStr]) || [];

  const handleAddTask = async () => {
    if (!newTask.title.trim()) return;
    await db.tasks.put({
      date: dateStr,
      title: newTask.title,
      priority: newTask.priority,
      duration: newTask.duration,
      completed: false
    });
    setShowAddModal(false);
    setNewTask({ title: '', duration: '45 mins', priority: 'High' });
  };

  const hasAnyTasks = blocks.length > 0 || customTasks.length > 0;

  return (
    <PageWrapper className="pt-12 px-6">
      <header className="mb-8 flex justify-between items-start">
        <div>
          <h1 className="text-3xl font-heading text-text font-bold">Flow Planner</h1>
          <p className="text-text-soft font-body text-base mt-1">{format(currentDate, 'MMMM yyyy')}</p>
        </div>
        <div className="flex gap-2">
          <button 
            onClick={() => setCurrentDate(addDays(currentDate, -7))}
            className="w-10 h-10 rounded-full bg-white flex items-center justify-center shadow-sm text-text-soft hover:text-text transition-colors"
          >
            <ChevronLeft size={20} strokeWidth={1.5} />
          </button>
          <button 
            onClick={() => setCurrentDate(addDays(currentDate, 7))}
            className="w-10 h-10 rounded-full bg-white flex items-center justify-center shadow-sm text-text-soft hover:text-text transition-colors"
          >
            <ChevronRight size={20} strokeWidth={1.5} />
          </button>
        </div>
      </header>

      {/* Date Strip */}
      <div className="flex justify-between gap-2 mb-10 overflow-x-auto no-scrollbar pb-2">
        {weekDays.map((date) => {
          const isSelected = isSameDay(date, currentDate);
          return (
            <button
              key={date.toISOString()}
              onClick={() => setCurrentDate(date)}
              className={`flex flex-col items-center justify-center w-[52px] py-3 rounded-2xl transition-all shrink-0 ${
                isSelected 
                  ? 'bg-white shadow-sm scale-105 border border-rose-soft/20' 
                  : 'bg-white/40 text-text-soft hover:bg-white/80'
              }`}
            >
              <span className={`text-[10px] font-bold tracking-wider mb-1 ${isSelected ? 'text-text-muted' : 'text-text-muted/60'}`}>
                {format(date, 'EEE').toUpperCase()}
              </span>
              <span className={`text-xl font-heading font-bold ${isSelected ? 'text-text' : 'text-text-soft/60'}`}>
                {format(date, 'd')}
              </span>
            </button>
          );
        })}
      </div>

      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xs font-bold text-text-muted tracking-widest uppercase pl-1">Today's Tasks</h2>
        <button 
          onClick={() => setShowAddModal(true)}
          className="w-10 h-10 rounded-full bg-rose flex items-center justify-center text-white shadow-sm hover:bg-rose-deep transition-colors"
        >
          <Plus size={20} strokeWidth={2} />
        </button>
      </div>

      <div className="space-y-4">
        {hasAnyTasks ? (
          <>
            {/* Custom Tasks from DB */}
            {customTasks.map((task) => (
              <Card key={task.id} className="flex flex-col gap-2 !rounded-3xl border border-surface-2 bg-white/60 p-5">
                <div className="flex justify-between items-start">
                  <h3 className="font-heading font-bold text-lg text-text">{task.title}</h3>
                  <span className={`text-[10px] font-bold px-2 py-1 rounded-md ${
                    task.priority === 'High' ? 'bg-rose text-white' : 'bg-surface-2 text-text-soft'
                  }`}>
                    {task.priority}
                  </span>
                </div>
                <p className="text-xs font-body font-bold text-text-muted">{task.duration}</p>
              </Card>
            ))}
            
            {/* Hardcoded Study Plan Blocks */}
            {blocks.map((block, index) => (
              <Card key={`block-${index}`} className="flex items-center gap-4 !rounded-3xl border border-surface-2 bg-white/60">
                <div className="w-24 shrink-0 text-right pr-4 border-r border-surface-2">
                  <span className="text-xs font-bold text-text-muted block">
                    {block.time.split(' - ')[0]}
                  </span>
                  <span className="text-xs font-bold text-text-muted block mt-1">
                    {block.time.split(' - ')[1]}
                  </span>
                </div>
                <div>
                  <p className="font-heading font-bold text-lg text-text">{block.label}</p>
                </div>
              </Card>
            ))}
          </>
        ) : (
          <div className="flex flex-col items-center justify-center py-16 text-center">
            <CalendarIcon size={64} strokeWidth={1.5} className="text-[#A89F9F]/40 mb-4" />
            <p className="font-body italic text-[#A89F9F]/80">No tasks bloomed for this day yet...</p>
          </div>
        )}
      </div>

      {/* Add Task Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-[100] flex items-end justify-center bg-text/20 backdrop-blur-sm p-4 pb-24">
          <Card className="w-full max-w-md animate-in slide-in-from-bottom-10 fade-in duration-300 shadow-xl !rounded-3xl p-6">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-2xl font-heading text-text font-bold">New Task</h3>
              <button onClick={() => setShowAddModal(false)} className="text-text-muted hover:text-text">
                <X size={24} />
              </button>
            </div>
            
            <input
              type="text"
              placeholder="What do you want to learn?"
              value={newTask.title}
              onChange={(e) => setNewTask({ ...newTask, title: e.target.value })}
              className="w-full p-4 rounded-2xl bg-surface border border-surface-2 focus:border-rose focus:ring-2 focus:ring-rose-soft outline-none font-body text-text mb-4 transition-all"
            />
            
            <div className="grid grid-cols-2 gap-4 mb-8">
              <select 
                value={newTask.duration} 
                onChange={(e) => setNewTask({ ...newTask, duration: e.target.value })}
                className="p-4 rounded-2xl bg-surface border border-surface-2 outline-none font-body text-text"
              >
                <option>25 mins</option>
                <option>45 mins</option>
                <option>60 mins</option>
                <option>90 mins</option>
              </select>
              <select 
                value={newTask.priority} 
                onChange={(e) => setNewTask({ ...newTask, priority: e.target.value })}
                className="p-4 rounded-2xl bg-surface border border-surface-2 outline-none font-body text-text"
              >
                <option>High</option>
                <option>Medium</option>
                <option>Low</option>
              </select>
            </div>

            <Button onClick={handleAddTask} disabled={!newTask.title.trim()} className="w-full py-4 text-lg">
              Plant Task
            </Button>
          </Card>
        </div>
      )}
    </PageWrapper>
  );
};
