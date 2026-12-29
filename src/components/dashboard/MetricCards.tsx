import React from 'react';
import { useApp } from '../../context/AppContext';
import { 
  Compass, 
  Clock, 
  CheckCircle2, 
  Target, 
  Calendar,
  Sparkles
} from 'lucide-react';

export const MetricCards: React.FC = () => {
  const { 
    overallCompletion, 
    totalHoursStudied, 
    hoursThisWeek, 
    activeDaysThisWeek, 
    settings, 
    skills 
  } = useApp();

  const activeSkillsCount = skills.filter(
    s => s.learning_status === 'Learning' || s.learning_status === 'Practising'
  ).length;

  const currentPhaseTitle = () => {
    switch (settings.current_phase) {
      case 'phase-1': return 'Phase 1: Core SWE';
      case 'phase-2': return 'Phase 2: Backend Eng';
      case 'phase-3': return 'Phase 3: Cloud & Infra';
      case 'phase-4': return 'Phase 4: Applied AI';
      case 'phase-5': return 'Phase 5: FDE';
    }
  };

  const weeklyPercent = Math.min(100, Math.round((hoursThisWeek / settings.weekly_target_hours) * 100));

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-3.5">
      {/* 1. Roadmap Completion */}
      <div className="p-4 rounded-xl bg-bg-card border border-slate-800/80 hover:border-slate-700/80 transition-all">
        <div className="flex items-center justify-between text-text-secondary mb-2">
          <span className="text-[11px] font-mono uppercase tracking-wider font-semibold">Roadmap Progress</span>
          <Target className="w-4 h-4 text-accent-muted" />
        </div>
        <div className="flex items-baseline gap-2">
          <span className="text-2xl font-bold font-mono text-text-primary">{overallCompletion}%</span>
          <span className="text-[11px] text-text-secondary font-mono">
            {skills.filter(s => s.learning_status === 'Completed').length} / {skills.length} skills
          </span>
        </div>
        <div className="w-full bg-slate-800 rounded-full h-1.5 mt-2.5 overflow-hidden">
          <div 
            className="bg-accent-muted h-full rounded-full transition-all duration-500" 
            style={{ width: `${overallCompletion}%` }}
          />
        </div>
      </div>

      {/* 2. Current Phase */}
      <div className="p-4 rounded-xl bg-bg-card border border-slate-800/80 hover:border-slate-700/80 transition-all">
        <div className="flex items-center justify-between text-text-secondary mb-2">
          <span className="text-[11px] font-mono uppercase tracking-wider font-semibold">Current Phase</span>
          <Compass className="w-4 h-4 text-accent-warm" />
        </div>
        <div className="flex items-baseline gap-2">
          <span className="text-base font-bold text-text-primary truncate">{currentPhaseTitle()}</span>
        </div>
        <div className="flex items-center gap-1.5 mt-2 text-[11px] text-accent-warm font-mono">
          <span className="w-2 h-2 rounded-full bg-accent-warm inline-block" />
          <span>{activeSkillsCount} topics active</span>
        </div>
      </div>

      {/* 3. Weekly Investment */}
      <div className="p-4 rounded-xl bg-bg-card border border-slate-800/80 hover:border-slate-700/80 transition-all">
        <div className="flex items-center justify-between text-text-secondary mb-2">
          <span className="text-[11px] font-mono uppercase tracking-wider font-semibold">Weekly Cadence</span>
          <Clock className="w-4 h-4 text-accent-success" />
        </div>
        <div className="flex items-baseline gap-2">
          <span className="text-2xl font-bold font-mono text-accent-success">{hoursThisWeek}h</span>
          <span className="text-[11px] text-text-secondary font-mono">/ {settings.weekly_target_hours}h goal</span>
        </div>
        <div className="w-full bg-slate-800 rounded-full h-1.5 mt-2.5 overflow-hidden">
          <div 
            className="bg-accent-success h-full rounded-full transition-all duration-500" 
            style={{ width: `${weeklyPercent}%` }}
          />
        </div>
      </div>

      {/* 4. Total Hours & Consistency */}
      <div className="p-4 rounded-xl bg-bg-card border border-slate-800/80 hover:border-slate-700/80 transition-all">
        <div className="flex items-center justify-between text-text-secondary mb-2">
          <span className="text-[11px] font-mono uppercase tracking-wider font-semibold">Learning Cadence</span>
          <Sparkles className="w-4 h-4 text-accent-muted" />
        </div>
        <div className="flex items-baseline justify-between">
          <div>
            <span className="text-2xl font-bold font-mono text-text-primary">{totalHoursStudied}h</span>
            <span className="text-[10px] text-text-secondary block font-mono">invested total</span>
          </div>
          <div className="text-right">
            <span className="text-base font-bold font-mono text-accent-muted">{activeDaysThisWeek}d</span>
            <span className="text-[10px] text-text-secondary block font-mono">active this week</span>
          </div>
        </div>
      </div>
    </div>
  );
};
