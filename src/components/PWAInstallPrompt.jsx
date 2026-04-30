import { useState, useEffect } from 'react';
import { Button } from './Button';
import { Download, X } from 'lucide-react';
import { useRegisterSW } from 'virtual:pwa-register/react';

export const PWAInstallPrompt = () => {
  const [installPrompt, setInstallPrompt] = useState(null);
  const [showPrompt, setShowPrompt] = useState(false);

  const {
    needRefresh: [needRefresh, setNeedRefresh],
    updateServiceWorker,
  } = useRegisterSW({
    onRegistered(r) {
      console.log('SW Registered: ' + r);
    },
    onRegisterError(error) {
      console.log('SW registration error', error);
    },
  });

  useEffect(() => {
    const handleBeforeInstallPrompt = (e) => {
      e.preventDefault();
      setInstallPrompt(e);
      setShowPrompt(true);
    };

    window.addEventListener('beforeinstallprompt', handleBeforeInstallPrompt);

    return () => window.removeEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
  }, []);

  const handleInstall = async () => {
    if (!installPrompt) return;
    installPrompt.prompt();
    const { outcome } = await installPrompt.userChoice;
    if (outcome === 'accepted') {
      setShowPrompt(false);
    }
    setInstallPrompt(null);
  };

  if (!showPrompt && !needRefresh) return null;

  return (
    <div className="fixed top-4 left-4 right-4 z-[100] bg-surface rounded-2xl p-4 shadow-md border border-surface-2 flex flex-col gap-3">
      <div className="flex justify-between items-start">
        <div>
          <h3 className="font-heading text-lg text-text">
            {needRefresh ? 'Update Available' : 'Install StudyBloom'}
          </h3>
          <p className="font-body text-sm text-text-soft">
            {needRefresh ? 'A new version is ready. Update now?' : 'Install this app on your device for the best offline experience.'}
          </p>
        </div>
        <button onClick={() => { setShowPrompt(false); setNeedRefresh(false); }} className="text-text-muted hover:text-text">
          <X size={20} />
        </button>
      </div>
      
      <Button 
        onClick={needRefresh ? () => updateServiceWorker(true) : handleInstall} 
        className="w-full py-2"
      >
        <Download size={18} />
        {needRefresh ? 'Update App' : 'Install App'}
      </Button>
    </div>
  );
};
