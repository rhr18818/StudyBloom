import { useState, useEffect, useRef } from 'react';
import { PageWrapper } from '../../components/PageWrapper';
import { Button } from '../../components/Button';
import { Card } from '../../components/Card';
import { useTimerStore } from '../../store/useTimerStore';
import { Play, Pause, Square, Coffee, Settings2, X, Trophy } from 'lucide-react';
import { db } from '../../db';
import { format } from 'date-fns';
import { motion, AnimatePresence } from 'framer-motion';

const SFX = {
  START: 'https://assets.mixkit.co/active_storage/sfx/2568/2568-preview.mp3',
  COMPLETE: 'https://assets.mixkit.co/active_storage/sfx/2020/2020-preview.mp3',
  BREAK: 'https://assets.mixkit.co/active_storage/sfx/2571/2571-preview.mp3'
};

export const FocusRoom = () => {
  const { 
    isRunning, secondsLeft, sessionDuration, breakDuration,
    setIsRunning, setSecondsLeft, setSessionDuration, setBreakDuration, 
    resetTimer, incrementPomodoros 
  } = useTimerStore();
  
  const [showCompleteModal, setShowCompleteModal] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [isBreak, setIsBreak] = useState(false);
  
  const audioRef = useRef(null);

  const playSound = (url) => {
    if (audioRef.current) {
      audioRef.current.src = url;
      audioRef.current.play().catch(e => console.log("Audio blocked", e));
    }
  };

  useEffect(() => {
    let interval = null;
    if (isRunning && secondsLeft > 0) {
      interval = setInterval(() => {
        setSecondsLeft(secondsLeft - 1);
      }, 1000);
    } else if (isRunning && secondsLeft === 0) {
      setIsRunning(false);
      if (!isBreak) {
        playSound(SFX.COMPLETE);
        setShowCompleteModal(true);
        incrementPomodoros();
        db.sessions.add({
          date: format(new Date(), 'yyyy-MM-dd'),
          duration: sessionDuration,
          subjectId: 'general',
          rating: 3
        }).catch(err => console.error("Failed to save session:", err));
      } else {
        playSound(SFX.START);
        setIsBreak(false);
        resetTimer();
      }
    }
    return () => clearInterval(interval);
  }, [isRunning, secondsLeft, isBreak, setIsRunning, setSecondsLeft, incrementPomodoros, resetTimer, sessionDuration]);

  const toggleTimer = () => {
    if (!isRunning) playSound(isBreak ? SFX.BREAK : SFX.START);
    setIsRunning(!isRunning);
  };

  const handleStop = () => {
    setIsRunning(false);
    resetTimer();
  };

  const startBreak = () => {
    setShowCompleteModal(false);
    setIsBreak(true);
    setSecondsLeft(breakDuration);
    setIsRunning(true);
    playSound(SFX.BREAK);
  };

  const formatTime = (secs) => {
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  const radius = 120;
  const circumference = 2 * Math.PI * radius;
  const totalDuration = isBreak ? breakDuration : sessionDuration;
  const progress = secondsLeft / totalDuration;
  const strokeDashoffset = circumference * (1 - progress);

  return (
    <PageWrapper className="flex flex-col items-center justify-center pt-8">
      <audio ref={audioRef} />
      
      <header className="w-full flex justify-between items-center mb-8 px-6">
        <h2 className="text-2xl font-heading text-text">{isBreak ? 'Rest & Recover' : 'Deep Focus'}</h2>
        <button 
          onClick={() => setShowSettings(true)}
          className="w-10 h-10 rounded-full bg-white border border-surface-2 flex items-center justify-center text-text-soft hover:text-rose transition-colors shadow-sm"
        >
          <Settings2 size={20} />
        </button>
      </header>

      <div className="relative flex items-center justify-center w-72 h-72 mb-12">
        <svg className="absolute w-full h-full transform -rotate-90">
          <circle
            cx="144" cy="144" r={radius}
            className="stroke-surface-2 fill-none"
            strokeWidth="10"
          />
          <motion.circle
            cx="144" cy="144" r={radius}
            className={`${isBreak ? 'stroke-sage' : 'stroke-rose'} fill-none`}
            strokeWidth="10"
            strokeLinecap="round"
            initial={false}
            animate={{ strokeDashoffset }}
            transition={{ duration: 1, ease: 'linear' }}
            style={{ strokeDasharray: circumference }}
          />
        </svg>
        <div className="absolute flex flex-col items-center">
          <span className="text-6xl font-heading text-text tracking-tighter">
            {formatTime(secondsLeft)}
          </span>
          <div className={`mt-2 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest ${isBreak ? 'bg-sage-soft text-sage-deep' : 'bg-rose-soft text-rose-deep'}`}>
            {isBreak ? 'Break Mode' : 'Work Mode'}
          </div>
        </div>
      </div>

      <div className="flex gap-6 mb-8">
        <button 
          onClick={toggleTimer}
          className={`w-20 h-20 rounded-full flex items-center justify-center shadow-lg text-white transition-all active:scale-90 ${isBreak ? 'bg-sage-deep' : 'bg-rose'}`}
        >
          {isRunning ? <Pause size={36} /> : <Play size={36} className="ml-1" />}
        </button>
        <button 
          onClick={handleStop}
          className="w-20 h-20 rounded-full flex items-center justify-center shadow-md bg-white border border-surface-2 text-text-muted hover:text-text-soft transition-all active:scale-90"
        >
          <Square size={28} />
        </button>
      </div>

      {!isRunning && !showCompleteModal && (
        <div className="flex gap-2">
          <button 
            onClick={() => { setIsBreak(!isBreak); setSecondsLeft(isBreak ? sessionDuration : breakDuration); }}
            className="text-xs font-bold text-text-muted hover:text-rose transition-colors flex items-center gap-2 px-4 py-2 rounded-full bg-surface-2/30"
          >
            <Coffee size={14} />
            Switch to {isBreak ? 'Work' : 'Break'}
          </button>
        </div>
      )}

      {/* Settings Modal */}
      <AnimatePresence>
        {showSettings && (
          <div className="fixed inset-0 z-[60] flex items-center justify-center p-6">
            <motion.div 
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              onClick={() => setShowSettings(false)}
              className="absolute inset-0 bg-text/40 backdrop-blur-md"
            />
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="relative w-full max-w-sm bg-bg p-8 rounded-[2.5rem] shadow-2xl border border-surface-2"
            >
              <button onClick={() => setShowSettings(false)} className="absolute top-6 right-6 text-text-muted hover:text-text">
                <X size={24} />
              </button>
              <h3 className="text-2xl font-heading text-text mb-6">Timer Settings</h3>
              
              <div className="space-y-6">
                <div>
                  <label className="text-xs font-bold text-text-muted uppercase tracking-widest block mb-3">Work Duration</label>
                  <div className="grid grid-cols-3 gap-2">
                    {[25, 45, 60].map(mins => (
                      <button
                        key={mins}
                        onClick={() => { setSessionDuration(mins * 60); if(!isBreak) setSecondsLeft(mins * 60); }}
                        className={`py-2 rounded-xl font-bold text-sm transition-all ${sessionDuration === mins * 60 ? 'bg-rose text-white' : 'bg-surface-2/50 text-text-soft'}`}
                      >
                        {mins}m
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="text-xs font-bold text-text-muted uppercase tracking-widest block mb-3">Break Duration</label>
                  <div className="grid grid-cols-3 gap-2">
                    {[5, 10, 15].map(mins => (
                      <button
                        key={mins}
                        onClick={() => { setBreakDuration(mins * 60); if(isBreak) setSecondsLeft(mins * 60); }}
                        className={`py-2 rounded-xl font-bold text-sm transition-all ${breakDuration === mins * 60 ? 'bg-sage-deep text-white' : 'bg-surface-2/50 text-text-soft'}`}
                      >
                        {mins}m
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <Button className="w-full mt-8" onClick={() => setShowSettings(false)}>Save & Close</Button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Session Complete Modal */}
      <AnimatePresence>
        {showCompleteModal && (
          <div className="fixed inset-0 z-50 flex items-end justify-center p-4 pb-24">
            <motion.div 
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              className="absolute inset-0 bg-text/20 backdrop-blur-sm"
            />
            <Card className="w-full max-w-md relative z-10 !rounded-[2.5rem] shadow-2xl p-8">
              <div className="w-16 h-16 rounded-full bg-rose-soft/30 flex items-center justify-center mb-6">
                <Trophy size={32} className="text-rose" />
              </div>
              <h3 className="text-3xl font-heading text-text mb-2">Session Complete!</h3>
              <p className="text-text-soft mb-8 leading-relaxed">Your garden is blooming beautifully. Ready for a well-deserved rest?</p>
              
              <div className="flex flex-col gap-3">
                <Button className="w-full py-4 rounded-2xl" onClick={startBreak}>
                  <Coffee size={20} className="mr-2" /> Start {breakDuration / 60} min Break
                </Button>
                <button 
                  className="w-full py-4 text-text-muted font-bold hover:text-text transition-colors"
                  onClick={() => { setShowCompleteModal(false); resetTimer(); }}
                >
                  Skip break
                </button>
              </div>
            </Card>
          </div>
        )}
      </AnimatePresence>
    </PageWrapper>
  );
};
