import { useState } from 'react';
import { PageWrapper } from '../../components/PageWrapper';
import { Card } from '../../components/Card';
import { BADGES, STUDY_METHODS, SUBJECTS } from '../../utils/constants';
import * as LucideIcons from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export const More = () => {
  const [activeSection, setActiveSection] = useState('badges');

  const sections = [
    { id: 'badges', label: 'Badges' },
    { id: 'diary', label: 'Diary' },
    { id: 'plan', label: 'Plan' }
  ];

  return (
    <PageWrapper className="pt-12 px-6">
      <header className="mb-8">
        <h1 className="text-3xl font-heading text-text font-bold">More</h1>
        
        {/* Aesthetic Segmented Control */}
        <div className="flex bg-white/50 p-1.5 rounded-[1.8rem] mt-6 relative border border-surface-2 shadow-sm">
          {sections.map(section => (
            <button
              key={section.id}
              onClick={() => setActiveSection(section.id)}
              className={`flex-1 relative z-10 py-3 rounded-2xl font-body font-bold text-sm transition-colors duration-300 ${
                activeSection === section.id ? 'text-white' : 'text-text-muted hover:text-text-soft'
              }`}
            >
              {activeSection === section.id && (
                <motion.div
                  layoutId="active-pill"
                  className="absolute inset-0 bg-rose rounded-[1.4rem] -z-10 shadow-md"
                  transition={{ type: 'spring', bounce: 0.2, duration: 0.6 }}
                />
              )}
              {section.label}
            </button>
          ))}
        </div>
      </header>

      <AnimatePresence mode="wait">
        <motion.div
          key={activeSection}
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -15 }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
        >
          {activeSection === 'badges' && (
            <div className="grid grid-cols-2 gap-4">
              {BADGES.map(badge => {
                const Icon = LucideIcons[badge.icon];
                const isUnlocked = badge.id === 'first_pomodoro';
                return (
                  <Card key={badge.id} className={`flex flex-col items-center text-center p-5 !rounded-[2rem] transition-all hover:scale-[1.02] ${isUnlocked ? 'border-rose-soft bg-white' : 'opacity-50 grayscale bg-surface/50'}`}>
                    <div className={`w-16 h-16 rounded-full flex items-center justify-center mb-4 ${isUnlocked ? 'bg-rose-soft/30' : 'bg-surface-2'}`}>
                      <Icon size={32} strokeWidth={1.5} className={isUnlocked ? 'text-rose' : 'text-text-muted'} />
                    </div>
                    <h3 className="font-heading font-bold text-sm text-text mb-1">{badge.name}</h3>
                    <p className="text-[10px] text-text-muted font-body leading-tight px-2">{badge.description}</p>
                  </Card>
                );
              })}
            </div>
          )}

          {activeSection === 'diary' && (
            <div className="space-y-4">
              <Card className="bg-[#FCF8E8] border-none shadow-md !rounded-[2.5rem] relative overflow-hidden p-8">
                <div className="absolute top-0 left-0 w-full h-8 bg-gradient-to-b from-[#E8DEC0]/20 to-transparent" />
                <h3 className="font-handwriting text-3xl text-text mb-6 leading-relaxed opacity-80 underline decoration-rose-soft decoration-4 underline-offset-8">Dear Diary...</h3>
                <textarea 
                  className="w-full bg-transparent border-none outline-none resize-none font-handwriting text-2xl text-text-soft leading-loose min-h-[300px] placeholder:text-text-muted/40"
                  placeholder="What did you bloom today? Any garden weeds (challenges)?"
                />
                <div className="mt-4 flex justify-end">
                  <motion.button
                    whileTap={{ scale: 0.95 }}
                    className="bg-rose text-white px-6 py-2 rounded-full font-body font-bold shadow-sm"
                  >
                    Save Entry
                  </motion.button>
                </div>
              </Card>
            </div>
          )}

          {activeSection === 'plan' && (
            <div className="space-y-8">
              <section>
                <h3 className="text-xs font-bold text-text-muted tracking-widest uppercase mb-4 pl-1">Priority Map</h3>
                <div className="space-y-3">
                  {SUBJECTS.map(sub => (
                    <Card key={sub.id} className="p-5 !rounded-[1.8rem] hover:bg-white transition-all hover:shadow-md border border-surface-2 group">
                      <div className="flex justify-between items-center mb-3">
                        <span className="font-heading font-bold text-lg text-text group-hover:text-rose transition-colors">{sub.name}</span>
                        <span className={`text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-wider ${
                          sub.priority === 'High' ? 'bg-rose text-white' : 'bg-surface-2 text-text-soft'
                        }`}>{sub.priority}</span>
                      </div>
                      <p className="text-sm font-body text-text-soft leading-relaxed">{sub.strategy}</p>
                    </Card>
                  ))}
                </div>
              </section>

              <section>
                <h3 className="text-xs font-bold text-text-muted tracking-widest uppercase mb-4 pl-1">Methods</h3>
                <div className="space-y-4">
                  {STUDY_METHODS.map(method => {
                    const RightIcon = LucideIcons[method.rightIcon];
                    const WrongIcon = LucideIcons[method.wrongIcon];
                    return (
                      <Card key={method.id} className="p-6 !rounded-[2rem] border border-surface-2 bg-white/40">
                        <h4 className="font-heading font-bold text-xl text-text mb-4">{method.title}</h4>
                        <div className="flex items-start gap-3 mb-4 text-sage-deep bg-sage-soft/30 p-3 rounded-2xl">
                          <RightIcon size={20} className="shrink-0 mt-0.5" strokeWidth={2.5} />
                          <span className="font-body font-medium leading-relaxed">{method.right}</span>
                        </div>
                        <div className="flex items-start gap-3 text-rose opacity-60 p-3 rounded-2xl border border-rose-soft/20">
                          <WrongIcon size={20} className="shrink-0 mt-0.5" strokeWidth={2.5} />
                          <span className="line-through font-body leading-relaxed">{method.wrong}</span>
                        </div>
                      </Card>
                    );
                  })}
                </div>
              </section>
            </div>
          )}
        </motion.div>
      </AnimatePresence>
    </PageWrapper>
  );
};
