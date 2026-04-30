import { PageWrapper } from '../../components/PageWrapper';
import { Card } from '../../components/Card';
import { useSettingsStore } from '../../store/useSettingsStore';
import { useAppStore } from '../../store/useAppStore';
import { Flame, Star, Trophy, Quote, Play, Flower2, Circle, CheckCircle2 } from 'lucide-react';
import { useLiveQuery } from 'dexie-react-hooks';
import { db } from '../../db';
import { format } from 'date-fns';
import { calculateStreak } from '../../utils/streak';

export const Home = () => {
  const { name } = useSettingsStore();
  const { setActiveTab } = useAppStore();

  const todayStr = format(new Date(), 'yyyy-MM-dd');
  const todayTasks = useLiveQuery(() => db.tasks.where('date').equals(todayStr).toArray(), []) || [];
  const sessions = useLiveQuery(() => db.sessions.toArray()) || [];
  
  const { currentStreak } = calculateStreak(sessions);

  const toggleTaskComplete = async (task) => {
    await db.tasks.update(task.id, { completed: !task.completed });
  };

  return (
    <PageWrapper className="pt-12 px-6">
      <header className="mb-8">
        <h1 className="text-4xl font-heading text-text flex items-center gap-3">
          Good morning, <span className="text-rose-deep">{name || 'Ratul'}</span>
          <Flower2 className="text-rose-soft" fill="currentColor" size={32} />
        </h1>
        <p className="text-text-soft font-body text-lg mt-2">Your garden is waiting for its water.</p>
      </header>

      {/* Stats Grid */}
      <div className="grid grid-cols-3 gap-3 mb-10">
        <Card 
          onClick={() => setActiveTab('stats')}
          className="flex flex-col items-center justify-center p-4 !rounded-3xl cursor-pointer hover:bg-white transition-all active:scale-95"
        >
          <Flame className="text-rose-deep mb-2" size={24} strokeWidth={2.5} />
          <span className="text-[10px] font-bold text-text-muted tracking-widest uppercase mb-1">Streak</span>
          <span className="font-heading font-bold text-text">{currentStreak} days</span>
        </Card>
        <Card className="flex flex-col items-center justify-center p-4 !rounded-3xl">
          <Star className="text-text-soft mb-2" size={24} strokeWidth={2} />
          <span className="text-[10px] font-bold text-text-muted tracking-widest uppercase mb-1">Points</span>
          <span className="font-heading font-bold text-text">120</span>
        </Card>
        <Card className="flex flex-col items-center justify-center p-4 !rounded-3xl">
          <Trophy className="text-text-soft mb-2" size={24} strokeWidth={2} />
          <span className="text-[10px] font-bold text-text-muted tracking-widest uppercase mb-1">Rank</span>
          <span className="font-heading font-bold text-text">Sprout</span>
        </Card>
      </div>

      {/* Inspiration */}
      <div className="mb-10">
        <h2 className="text-xs font-bold text-text-muted tracking-widest uppercase mb-4 pl-1">Inspiration</h2>
        <Card className="relative overflow-hidden p-6 !rounded-[2rem] border border-rose-soft/30 bg-surface/50">
          <Quote className="absolute -right-4 -top-2 text-rose-soft opacity-20" size={120} />
          <p className="font-body italic text-lg text-text-soft relative z-10 text-center pr-6">
            "Don't stop until you're proud." 
            <Flower2 className="inline-block ml-2 text-rose-deep" size={20} fill="currentColor" />
          </p>
        </Card>
      </div>

      {/* Quick Start */}
      <div className="mb-10">
        <h2 className="text-xs font-bold text-text-muted tracking-widest uppercase mb-4 pl-1">Quick Start</h2>
        <button 
          onClick={() => setActiveTab('focus')}
          className="w-full bg-rose hover:bg-rose-deep transition-colors rounded-[2.5rem] p-4 flex items-center justify-between text-white shadow-sm"
        >
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-white/30 flex items-center justify-center">
              <Play fill="currentColor" size={20} className="ml-1" />
            </div>
            <span className="font-heading text-xl font-bold">Focus session</span>
          </div>
          <Play fill="currentColor" size={16} className="opacity-50 mr-2" />
        </button>
      </div>

      {/* Today's Tasks */}
      <div className="mb-8">
        <h2 className="text-xs font-bold text-text-muted tracking-widest uppercase mb-4 pl-1">Today's Tasks</h2>
        {todayTasks.length > 0 ? (
          <div className="space-y-3">
            {todayTasks.map((task) => (
              <Card 
                key={task.id} 
                onClick={() => toggleTaskComplete(task)}
                className={`p-4 flex items-center gap-4 cursor-pointer transition-colors !rounded-3xl border border-surface-2 ${task.completed ? 'bg-surface-2/50 opacity-60' : 'bg-white hover:bg-surface-2/30'}`}
              >
                {task.completed ? (
                  <CheckCircle2 className="text-sage-deep shrink-0" size={24} strokeWidth={2} />
                ) : (
                  <Circle className="text-text-muted shrink-0" size={24} strokeWidth={1.5} />
                )}
                <div className="flex justify-between items-start w-full">
                  <div>
                    <p className={`font-heading font-bold text-lg text-text ${task.completed ? 'line-through' : ''}`}>
                      {task.title}
                    </p>
                    <p className="font-body text-xs text-text-muted font-bold tracking-wide">
                      {task.duration}
                    </p>
                  </div>
                  <span className={`text-[10px] font-bold px-2 py-1 rounded-md ${
                    task.priority === 'High' ? 'bg-rose text-white' : 'bg-surface-2 text-text-soft'
                  }`}>
                    {task.priority}
                  </span>
                </div>
              </Card>
            ))}
          </div>
        ) : (
          <Card className="p-6 text-center !rounded-3xl border border-surface-2 border-dashed bg-transparent">
            <p className="text-text-muted font-body italic mb-3">No tasks added for today.</p>
            <button 
              onClick={() => setActiveTab('schedule')}
              className="text-xs font-bold text-rose-deep uppercase tracking-widest hover:underline"
            >
              + Add to planner
            </button>
          </Card>
        )}
      </div>
    </PageWrapper>
  );
};
