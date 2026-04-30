import { useEffect, useState } from 'react';
import { useSettingsStore } from './store/useSettingsStore';
import { useAppStore } from './store/useAppStore';
import { Onboarding } from './features/onboarding/Onboarding';
import { Home } from './features/home/Home';
import { FocusRoom } from './features/focus/FocusRoom';
import { Schedule } from './features/schedule/Schedule';
import { Garden } from './features/garden/Garden';
import { More } from './features/more/More';
import { Stats } from './features/stats/Stats';
import { BottomNav } from './components/BottomNav';
import { PWAInstallPrompt } from './components/PWAInstallPrompt';
import { initDbDefaults } from './db';

function App() {
  const { hasOnboarded } = useSettingsStore();
  const { activeTab, setActiveTab } = useAppStore();
  const [isDbReady, setIsDbReady] = useState(false);

  useEffect(() => {
    initDbDefaults().then(() => setIsDbReady(true));
  }, []);

  if (!isDbReady) {
    return <div className="min-h-screen bg-bg flex items-center justify-center text-rose font-heading text-2xl">Loading...</div>;
  }

  if (!hasOnboarded) {
    return <Onboarding />;
  }

  const renderTab = () => {
    switch (activeTab) {
      case 'home': return <Home />;
      case 'focus': return <FocusRoom />;
      case 'schedule': return <Schedule />;
      case 'garden': return <Garden />;
      case 'more': return <More />;
      case 'stats': return <Stats onBack={() => setActiveTab('home')} />;
      default: return <Home />;
    }
  };

  return (
    <div className="min-h-screen bg-bg relative">
      <PWAInstallPrompt />
      <main className="h-full">
        {renderTab()}
      </main>
      <BottomNav />
    </div>
  );
}

export default App;
