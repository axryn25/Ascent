import React from 'react';
import { useApp } from '../../context/AppContext';
import { 
  Heart, 
  ArrowRight, 
  Briefcase, 
  GraduationCap, 
  Gamepad2, 
  Music, 
  Dumbbell
} from 'lucide-react';
import { LifeTrackCategory } from '../../types';

const CATEGORY_ICONS: Partial<Record<LifeTrackCategory, React.ElementType>> = {
  'Career Development': Briefcase,
  'University': GraduationCap,
  'Game Development': Gamepad2,
  'Music and Creativity': Music,
  'Fitness': Dumbbell,
  'Personal Interests': Heart,
};

export const LifeBalanceSummary: React.FC = () => {
  const { lifeTracks, setActiveSection } = useApp();

  const activeTracks = lifeTracks.filter(t => t.status === 'Active');
  const pausedTracks = lifeTracks.filter(t => t.status === 'Paused');

  return (
    <div className="p-6 rounded-2xl bg-bg-card border border-slate-800/80 shadow-sm space-y-4">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-xl bg-accent-muted/15 text-accent-muted flex items-center justify-center">
            <Heart className="w-4 h-4" />
          </div>
          <div>
            <h3 className="text-sm font-bold text-text-primary">Life Balance & Other Ambitions</h3>
            <p className="text-xs text-text-secondary">Making intentional space for everything that matters</p>
          </div>
        </div>

        <button
          onClick={() => setActiveSection('tracks')}
          className="text-xs text-accent-muted hover:underline flex items-center gap-1 font-medium"
        >
          Manage All Tracks <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>

      <p className="text-xs text-text-secondary leading-relaxed">
        Engineering excellence is sustained by a full life. You do not need to split your time 50/50 across every area every day. 
        Active areas receive presence now; paused areas wait peacefully without guilt.
      </p>

      {/* Grid of Tracks */}
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
        {lifeTracks.map(track => {
          const Icon = CATEGORY_ICONS[track.category] || Heart;
          const isPaused = track.status === 'Paused';
          const completedGoals = track.goals.filter(g => g.completed).length;
          const color = track.accent_color || '#8B9CCB';

          return (
            <div
              key={track.id}
              onClick={() => setActiveSection('tracks')}
              className={`p-3 rounded-xl border cursor-pointer transition-all ${
                isPaused 
                  ? 'bg-bg-secondary/40 border-slate-800/50 opacity-80 hover:opacity-100'
                  : 'bg-bg-secondary/70 border-slate-800/80 hover:border-slate-700'
              }`}
            >
              <div className="flex items-center justify-between mb-1.5">
                <div 
                  className="w-6 h-6 rounded-lg flex items-center justify-center text-xs"
                  style={{ backgroundColor: `${color}20`, color }}
                >
                  <Icon className="w-3.5 h-3.5" />
                </div>
                {isPaused ? (
                  <span className="text-[9px] font-mono px-1.5 py-0.5 rounded bg-slate-800 text-slate-400">
                    Paused
                  </span>
                ) : (
                  <span className="text-[9px] font-mono px-1.5 py-0.5 rounded bg-accent-success/15 text-accent-success border border-accent-success/20">
                    Active
                  </span>
                )}
              </div>

              <h4 className="text-xs font-bold text-text-primary truncate">{track.name}</h4>
              <p className="text-[10px] text-text-secondary truncate mt-0.5">
                {isPaused ? 'Resting peacefully' : `${completedGoals}/${track.goals.length} intentions`}
              </p>
            </div>
          );
        })}
      </div>

      <div className="p-3 rounded-xl bg-bg-secondary/50 border border-slate-800/60 flex items-center justify-between text-xs text-text-secondary">
        <span className="italic">
          {activeTracks.length} active focuses, {pausedTracks.length} paused peacefully.
        </span>
        <button
          onClick={() => setActiveSection('tracks')}
          className="text-accent-muted hover:text-white font-medium text-[11px]"
        >
          Adjust Balance
        </button>
      </div>
    </div>
  );
};
