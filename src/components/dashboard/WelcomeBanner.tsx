import React from 'react';
import { useApp } from '../../context/AppContext';
import { Sparkles, Compass, Moon, Sun, Sunrise, Play, Heart } from 'lucide-react';

export const WelcomeBanner: React.FC = () => {
  const { settings, openFocusMode, nextIncompleteTask, skills, activeDaysThisWeek, hoursThisWeek } = useApp();

  const getTimeOfDayGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return { text: 'Good morning', icon: Sunrise };
    if (hour < 18) return { text: 'Good afternoon', icon: Sun };
    return { text: 'Good evening', icon: Moon };
  };

  const { text: greetingText, icon: GreetingIcon } = getTimeOfDayGreeting();

  const activeFocusSkill = skills.find(s => s.id === settings.primary_focus_skill_id) || nextIncompleteTask || skills[0];

  return (
    <div className="p-6 rounded-2xl bg-gradient-to-r from-bg-card via-bg-card to-bg-secondary border border-slate-800/80 shadow-sm relative overflow-hidden">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5">
        <div className="space-y-2 max-w-2xl">
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-0.5 rounded-md text-[11px] font-mono font-semibold bg-accent-muted/15 text-accent-muted border border-accent-muted/25 flex items-center gap-1.5">
              <GreetingIcon className="w-3.5 h-3.5 text-accent-muted" />
              {greetingText}, {settings.user_name}
            </span>
            <span className="text-xs text-text-secondary font-mono flex items-center gap-1">
              <Heart className="w-3 h-3 text-rose-400/80" />
              Progress Without Punishment
            </span>
          </div>

          <h1 className="text-2xl lg:text-3xl font-bold text-text-primary tracking-tight">
            Welcome back to your growth space.
          </h1>

          <p className="text-sm text-text-secondary leading-relaxed">
            Consistency matters far more than intensity, and rest is essential for mastery. 
            Focus on one meaningful step today — small accomplishments compound into great engineers.
          </p>

          <div className="pt-2 flex flex-wrap items-center gap-4 text-xs text-text-secondary font-mono">
            <div className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-accent-success" />
              <span><strong>{hoursThisWeek}h</strong> invested this week</span>
            </div>
            <span className="text-slate-600">•</span>
            <div className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-accent-muted" />
              <span><strong>{activeDaysThisWeek}</strong> active days • Rest honored</span>
            </div>
          </div>
        </div>

        {/* Quick Launch Focus Mode Button */}
        {activeFocusSkill && (
          <div className="flex-shrink-0 flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5">
            <button
              onClick={() => openFocusMode(activeFocusSkill)}
              className="px-5 py-3 rounded-xl bg-accent-muted text-bg-main font-semibold text-xs flex items-center justify-center gap-2 shadow-md hover:opacity-95 transition-all"
            >
              <Play className="w-4 h-4 fill-current" />
              Open Focus Mode
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
