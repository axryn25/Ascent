import React from 'react';
import { useApp } from '../../context/AppContext';
import { 
  Trophy, 
  Sparkles, 
  CheckCircle2, 
  Lightbulb, 
  Clock, 
  Flame, 
  ArrowRight, 
  Layers, 
  Calendar,
  Hammer
} from 'lucide-react';

export const AccomplishmentsSection: React.FC = () => {
  const { 
    myWhy, 
    skills, 
    studySessions, 
    hoursThisWeek, 
    activeDaysThisWeek, 
    settings, 
    setActiveSection,
    dsaStats
  } = useApp();

  const completedSkills = skills.filter(s => s.learning_status === 'Completed');
  const recentBreakthroughs = (myWhy.breakthroughs || []).slice(0, 2);
  const recentCreations = (myWhy.creations || []).slice(0, 2);

  const weeklyPercent = Math.min(100, Math.round((hoursThisWeek / settings.weekly_target_hours) * 100));

  return (
    <div className="p-6 rounded-2xl bg-bg-card border border-slate-800/80 shadow-sm space-y-5">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-xl bg-accent-warm/15 text-accent-warm flex items-center justify-center">
            <Trophy className="w-4 h-4" />
          </div>
          <div>
            <h3 className="text-sm font-bold text-text-primary">What I Have Accomplished</h3>
            <p className="text-xs text-text-secondary">Progress realized, understanding earned</p>
          </div>
        </div>

        <button
          onClick={() => setActiveSection('why')}
          className="text-xs text-accent-warm hover:underline flex items-center gap-1 font-medium"
        >
          My Why & Wall <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* Gentle Weekly Cadence Highlight Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <div className="p-3 rounded-xl bg-bg-secondary/70 border border-slate-800/70">
          <span className="text-[10px] font-mono uppercase text-text-secondary block">
            Weekly Investment
          </span>
          <div className="flex items-baseline gap-1 mt-1">
            <span className="text-lg font-bold font-mono text-accent-success">{hoursThisWeek}h</span>
            <span className="text-[11px] text-text-secondary font-mono">/ {settings.weekly_target_hours}h goal</span>
          </div>
          <div className="w-full bg-slate-800 rounded-full h-1 mt-2 overflow-hidden">
            <div 
              className="bg-accent-success h-full rounded-full transition-all duration-500"
              style={{ width: `${weeklyPercent}%` }}
            />
          </div>
        </div>

        <div className="p-3 rounded-xl bg-bg-secondary/70 border border-slate-800/70">
          <span className="text-[10px] font-mono uppercase text-text-secondary block">
            Active Cadence
          </span>
          <div className="flex items-baseline gap-1 mt-1">
            <span className="text-lg font-bold font-mono text-accent-muted">{activeDaysThisWeek} days</span>
          </div>
          <p className="text-[10px] text-text-secondary font-mono mt-1">
            Sustainable rhythm
          </p>
        </div>

        <div className="p-3 rounded-xl bg-bg-secondary/70 border border-slate-800/70">
          <span className="text-[10px] font-mono uppercase text-text-secondary block">
            Mastered Topics
          </span>
          <div className="flex items-baseline gap-1 mt-1">
            <span className="text-lg font-bold font-mono text-text-primary">{completedSkills.length}</span>
            <span className="text-[11px] text-text-secondary font-mono">/ {skills.length}</span>
          </div>
          <p className="text-[10px] text-text-secondary font-mono mt-1">
            Core fundamentals
          </p>
        </div>

        <div className="p-3 rounded-xl bg-bg-secondary/70 border border-slate-800/70">
          <span className="text-[10px] font-mono uppercase text-text-secondary block">
            Independent DSA
          </span>
          <div className="flex items-baseline gap-1 mt-1">
            <span className="text-lg font-bold font-mono text-accent-warm">{dsaStats.independent}</span>
            <span className="text-[11px] text-text-secondary font-mono">solved solo</span>
          </div>
          <p className="text-[10px] text-text-secondary font-mono mt-1">
            Derived without hints
          </p>
        </div>
      </div>

      {/* Breakthrough Wall Spotlight */}
      <div className="space-y-3 pt-2">
        <div className="flex items-center justify-between">
          <span className="text-xs font-semibold text-text-primary font-mono uppercase tracking-wider flex items-center gap-1.5">
            <Lightbulb className="w-3.5 h-3.5 text-accent-warm" />
            Recent Breakthrough Moments
          </span>
          <span className="text-[11px] text-text-secondary font-mono">
            {myWhy.breakthroughs?.length || 0} recorded
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {recentBreakthroughs.length === 0 ? (
            <div className="col-span-2 p-4 rounded-xl bg-bg-secondary/50 border border-slate-800/60 text-xs text-text-secondary text-center italic">
              When something difficult clicks, record it on your Breakthrough Wall to remember your capability.
            </div>
          ) : (
            recentBreakthroughs.map(bt => (
              <div 
                key={bt.id}
                className="p-3.5 rounded-xl bg-bg-secondary/60 border border-slate-800/70 hover:border-slate-700 transition-colors space-y-1.5"
              >
                <div className="flex items-center justify-between text-[10px] font-mono">
                  <span className="text-accent-warm font-semibold">{bt.topic}</span>
                  <span className="text-slate-500">{bt.date}</span>
                </div>
                <h4 className="text-xs font-bold text-text-primary">
                  {bt.title}
                </h4>
                <p className="text-[11px] text-text-secondary line-clamp-2 leading-relaxed">
                  {bt.story}
                </p>
              </div>
            ))
          )}
        </div>
      </div>

      {/* Recent Creations Spotlight */}
      {recentCreations.length > 0 && (
        <div className="space-y-3 pt-2 border-t border-slate-800/60">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-text-primary font-mono uppercase tracking-wider flex items-center gap-1.5">
              <Hammer className="w-3.5 h-3.5 text-accent-muted" />
              Tangible Proof of Work
            </span>
            <span className="text-[11px] text-text-secondary font-mono">
              Creation Log
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {recentCreations.map(creation => (
              <div
                key={creation.id}
                className="p-3.5 rounded-xl bg-bg-secondary/60 border border-slate-800/70 flex items-start justify-between gap-3"
              >
                <div className="space-y-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold text-text-primary truncate">
                      {creation.title}
                    </span>
                    <span className="text-[9px] font-mono px-1.5 py-0.5 rounded bg-bg-elevated text-accent-muted border border-slate-700">
                      {creation.category}
                    </span>
                  </div>
                  <p className="text-[11px] text-text-secondary line-clamp-1">
                    {creation.description}
                  </p>
                </div>
                {creation.link && (
                  <a
                    href={creation.link}
                    target="_blank"
                    rel="noreferrer"
                    className="text-accent-muted hover:underline text-[10px] font-mono flex-shrink-0"
                  >
                    View
                  </a>
                )}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
