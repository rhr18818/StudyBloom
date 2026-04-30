import { PageWrapper } from '../../components/PageWrapper';
import { Card } from '../../components/Card';
import { SUBJECTS } from '../../utils/constants';
import * as LucideIcons from 'lucide-react';
import { useState } from 'react';

const PlantSVG = ({ progress }) => {
  return (
    <svg viewBox="0 0 100 100" className="w-16 h-16 text-sage-deep">
      <path d="M 20 90 L 80 90 Q 90 90 90 100 L 10 100 Q 10 90 20 90" className="fill-surface-2" />
      {progress > 10 && (
        <path d="M 50 90 Q 50 70 50 50" className="stroke-current fill-none transition-all duration-1000" strokeWidth="4" strokeLinecap="round" />
      )}
      {progress > 40 && (
        <path d="M 50 70 Q 30 60 40 40" className="stroke-current fill-none transition-all duration-1000" strokeWidth="3" strokeLinecap="round" />
      )}
      {progress > 70 && (
        <path d="M 50 60 Q 70 50 60 30" className="stroke-current fill-none transition-all duration-1000" strokeWidth="3" strokeLinecap="round" />
      )}
      {progress >= 100 && (
        <circle cx="50" cy="45" r="8" className="fill-rose transition-all duration-1000" />
      )}
    </svg>
  );
};

export const Garden = () => {
  const getMockProgress = (id) => {
    if (id === 'phy') return 100;
    if (id === 'hm') return 50;
    if (id === 'che') return 20;
    return 5;
  };

  return (
    <PageWrapper>
      <header className="mb-6">
        <h1 className="text-3xl font-heading text-text">Your Garden</h1>
        <p className="text-text-muted font-body">Watch your knowledge grow.</p>
      </header>

      <div className="grid grid-cols-2 gap-4">
        {SUBJECTS.map((subject) => {
          const progress = getMockProgress(subject.id);
          const Icon = LucideIcons[subject.icon] || LucideIcons.Book;
          return (
            <Card key={subject.id} className="flex flex-col items-center p-4 text-center border-t-4 border-t-transparent hover:border-t-sage transition-all">
              <div className="mb-4">
                <PlantSVG progress={progress} />
              </div>
              <Icon size={16} className={`mb-2 ${subject.color}`} />
              <h3 className="font-heading text-text text-sm mb-1 line-clamp-1">{subject.name}</h3>
              <div className="w-full bg-surface-2 rounded-full h-1.5 mt-2 overflow-hidden">
                <div 
                  className="bg-sage-deep h-1.5 rounded-full transition-all duration-1000" 
                  style={{ width: `${progress}%` }}
                />
              </div>
            </Card>
          );
        })}
      </div>
    </PageWrapper>
  );
};
