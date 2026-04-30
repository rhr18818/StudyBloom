import { useAppStore } from '../store/useAppStore';
import { Sprout, Timer, CalendarDays, Flower2, Grid2x2 } from 'lucide-react';

export const BottomNav = () => {
  const { activeTab, setActiveTab } = useAppStore();

  const navItems = [
    { id: 'home', icon: Sprout, label: 'Home' },
    { id: 'schedule', icon: CalendarDays, label: 'Schedule' },
    { id: 'focus', icon: Timer, label: 'Focus' }, // center
    { id: 'garden', icon: Flower2, label: 'Garden' },
    { id: 'more', icon: Grid2x2, label: 'More' },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-[#F4F7FE]/90 backdrop-blur-md pb-safe-bottom z-50">
      <div className="flex justify-between items-end max-w-md mx-auto h-20 px-6 pb-4 relative">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          const isCenter = item.id === 'focus';
          
          if (isCenter) {
            return (
              <div key={item.id} className="relative flex flex-col items-center justify-end h-full">
                <button
                  onClick={() => setActiveTab(item.id)}
                  className="absolute -top-6 flex items-center justify-center w-16 h-16 rounded-full bg-rose text-white shadow-lg transition-transform active:scale-95"
                >
                  <Icon size={28} strokeWidth={2} />
                </button>
                <span className="text-[10px] font-body font-bold text-text-soft mt-10">
                  {item.label}
                </span>
              </div>
            );
          }

          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`flex flex-col items-center justify-end h-full w-12 transition-colors relative ${
                isActive ? 'text-rose' : 'text-text-muted hover:text-text-soft'
              }`}
            >
              <Icon size={24} strokeWidth={isActive ? 2 : 1.5} className="mb-1" />
              <span className="text-[10px] font-body font-bold">
                {item.label}
              </span>
              {isActive && (
                <div className="absolute -bottom-2 w-1 h-1 rounded-full bg-rose" />
              )}
            </button>
          );
        })}
      </div>
    </nav>
  );
};
