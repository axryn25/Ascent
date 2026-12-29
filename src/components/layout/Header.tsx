import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { 
  Menu, 
  Clock, 
  Flame, 
  Plus, 
  User, 
  Compass,
  CheckCircle2
} from 'lucide-react';
import { StudyTimerModal } from './StudyTimerModal';

interface HeaderProps {
  onOpenMobileMenu: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onOpenMobileMenu }) => {
  const { 
    activeSection, 
    settings, 
    currentStreakDays, 
    timerRunning, 
    timerSeconds, 
    timerSubject,
    hoursThisWeek,
    setActiveSection
  } = useApp();

  const [timerModalOpen, setTimerModalOpen] = useState(false);

  const formatTimerPreview = (seconds: number) => {
    const hours = Math.floor(seconds / 3600);
    const mins = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    if (hours > 0) {
      return `${hours.toString().padStart(2, '0')}:${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
    }
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const getSectionTitle = () => {
    switch (activeSection) {
      case 'dashboard': return 'Command Dashboard';
      case 'why': return 'My Why — North Star & Breakthroughs';
      case 'tracks': return 'Life Tracks — Multidimensional Ambitions';
      case 'roadmap': return 'Structured Learning Roadmap';
      case 'skills': return 'Master Skill Inventory';
      case 'dsa': return 'DSA Practice & Spaced Revision';
      case 'projects': return 'Project Portfolio Management';
      case 'planner': return 'Weekly Study Planner';
      case 'resources': return 'Curated Resource Library';
      case 'readiness': return 'Career Readiness Matrix';
      case 'reviews': return 'Weekly Reflection Log';
      case 'settings': return 'System Settings & Database Sync';
      default: return 'ASCEND';
    }
  };

  const currentPhaseTitle = () => {
    switch (settings.current_phase) {
      case 'phase-1': return 'Phase 1: Core SWE';
      case 'phase-2': return 'Phase 2: Backend Eng';
      case 'phase-3': return 'Phase 3: Cloud & Infra';
      case 'phase-4': return 'Phase 4: Applied AI';
      case 'phase-5': return 'Phase 5: FDE';
    }
  };

  return (
    <>
      <header className="sticky top-0 z-30 bg-bg-main/80 backdrop-blur-md border-b border-slate-800/80 px-4 lg:px-8 py-3.5 flex items-center justify-between">
        {/* Left: Mobile Toggle & Page Title */}
        <div className="flex items-center gap-3">
          <button 
            onClick={onOpenMobileMenu}
            className="p-2 -ml-2 rounded-lg text-text-secondary hover:text-text-primary hover:bg-bg-elevated lg:hidden"
            aria-label="Open menu"
          >
            <Menu className="w-5 h-5" />
          </button>

          <div>
            <div className="flex items-center gap-2.5">
              <h1 className="text-base font-bold text-text-primary tracking-tight">{getSectionTitle()}</h1>
              <span className="hidden sm:inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-medium bg-accent-muted/10 text-accent-muted border border-accent-muted/20">
                <Compass className="w-3 h-3 text-accent-muted" />
                {currentPhaseTitle()}
              </span>
            </div>
            <p className="text-[11px] text-text-secondary hidden sm:block">
              Welcome back, <span className="text-text-primary font-medium">{settings.user_name}</span>. Consistent progress without punishment.
            </p>
          </div>
        </div>

        {/* Right: Quick actions, Live Timer pill, streak, user */}
        <div className="flex items-center gap-2.5 sm:gap-4">
          {/* Live Timer Pill */}
          <button
            onClick={() => setTimerModalOpen(true)}
            className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-mono border transition-all ${
              timerRunning 
                ? 'bg-accent-warm/15 border-accent-warm/40 text-accent-warm shadow-sm shadow-accent-warm/10 animate-pulse'
                : timerSeconds > 0
                  ? 'bg-accent-muted/10 border-accent-muted/30 text-accent-muted'
                  : 'bg-bg-secondary border-slate-800 text-text-secondary hover:border-slate-700 hover:text-text-primary'
            }`}
          >
            <Clock className={`w-3.5 h-3.5 ${timerRunning ? 'text-accent-warm' : 'text-slate-400'}`} />
            {timerSeconds > 0 ? (
              <span>{formatTimerPreview(timerSeconds)} <span className="hidden sm:inline">({timerSubject})</span></span>
            ) : (
              <span>Focus Timer</span>
            )}
          </button>

          {/* Weekly progress pill */}
          <div 
            onClick={() => setActiveSection('planner')}
            className="hidden md:flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-bg-secondary border border-slate-800 text-xs font-mono text-text-secondary cursor-pointer hover:border-slate-700"
            title="Click to view weekly planner"
          >
            <CheckCircle2 className="w-3.5 h-3.5 text-accent-success" />
            <span>{hoursThisWeek}h / {settings.weekly_target_hours}h</span>
          </div>

          {/* Streak pill */}
          <div className="flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-bg-secondary border border-slate-800 text-xs font-mono text-accent-warm">
            <Flame className="w-3.5 h-3.5" />
            <span className="font-semibold">{currentStreakDays}d</span>
          </div>

          {/* Profile Shortcut */}
          <button
            onClick={() => setActiveSection('settings')}
            className="w-8 h-8 rounded-lg bg-bg-secondary hover:bg-bg-elevated border border-slate-800 flex items-center justify-center text-text-secondary hover:text-text-primary transition-colors"
            title="Settings & Profile"
          >
            <User className="w-4 h-4" />
          </button>
        </div>
      </header>

      {/* Timer Modal */}
      <StudyTimerModal 
        isOpen={timerModalOpen} 
        onClose={() => setTimerModalOpen(false)} 
      />
    </>
  );
};
