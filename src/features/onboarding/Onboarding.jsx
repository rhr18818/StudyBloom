import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useSettingsStore } from '../../store/useSettingsStore';
import { Button } from '../../components/Button';
import { Sprout, ChevronRight } from 'lucide-react';

export const Onboarding = () => {
  const [step, setStep] = useState(0);
  const { name, setName, examDate, setExamDate, completeOnboarding } = useSettingsStore();

  const handleNext = () => {
    if (step < 2) setStep(step + 1);
    else completeOnboarding();
  };

  return (
    <div className="min-h-screen bg-bg flex flex-col items-center justify-center p-6 relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(ellipse_at_top_right,_var(--color-rose-soft),_transparent_50%)] opacity-50 pointer-events-none" />
      
      <AnimatePresence mode="wait">
        {step === 0 && (
          <motion.div
            key="step0"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="flex flex-col items-center text-center max-w-sm"
          >
            <div className="w-24 h-24 bg-surface rounded-full flex items-center justify-center shadow-sm mb-6 text-sage-deep border border-surface-2">
              <Sprout size={48} strokeWidth={1.5} />
            </div>
            <h1 className="text-3xl font-heading text-text mb-4">Welcome to StudyBloom</h1>
            <p className="text-text-soft font-body mb-8">Your offline cottagecore companion for deep focus and consistent growth.</p>
            <Button onClick={handleNext} className="w-full">Get Started</Button>
          </motion.div>
        )}
        
        {step === 1 && (
          <motion.div
            key="step1"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="flex flex-col w-full max-w-sm"
          >
            <h2 className="text-2xl font-heading text-text mb-2">What should I call you?</h2>
            <p className="text-text-muted font-body mb-6">Let's make this space yours.</p>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Your name..."
              className="w-full p-4 rounded-2xl bg-surface border border-surface-2 focus:border-rose focus:ring-2 focus:ring-rose-soft outline-none font-body text-text mb-8 transition-all shadow-sm"
            />
            <Button onClick={handleNext} disabled={!name.trim()} className="w-full">
              Continue <ChevronRight size={20} />
            </Button>
          </motion.div>
        )}

        {step === 2 && (
          <motion.div
            key="step2"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="flex flex-col w-full max-w-sm"
          >
            <h2 className="text-2xl font-heading text-text mb-2">When is your final exam?</h2>
            <p className="text-text-muted font-body mb-6">We'll help you plan your schedule.</p>
            <input
              type="date"
              value={examDate || ''}
              onChange={(e) => setExamDate(e.target.value)}
              className="w-full p-4 rounded-2xl bg-surface border border-surface-2 focus:border-rose focus:ring-2 focus:ring-rose-soft outline-none font-body text-text mb-8 transition-all shadow-sm"
            />
            <Button onClick={handleNext} disabled={!examDate} className="w-full">
              Let's Bloom <Sprout size={20} />
            </Button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
