import React from 'react';
import { useApp } from '../../context/AppContext';
import { PlayCircle, ArrowRight, BookOpen, Layers, CheckCircle2, Play } from 'lucide-react';
import { PROFICIENCY_DESCRIPTIONS } from '../../types';

export const ContinueLearning: React.FC = () => {
  const { nextIncompleteTask, openFocusMode, openSkillModal, setActiveSection } = useApp();

  if (!nextIncompleteTask) {
    return (
      <div className="p-5 rounded-2xl bg-bg-card border border-slate-800 flex items-center justify-between">
        <div>
          <span className="text-xs font-mono font-semibold text-accent-success flex items-center gap-1.5 uppercase">
            <CheckCircle2 className="w-4 h-4" /> All Active Phase Milestones Complete!
          </span>
          <p className="text-xs text-text-secondary mt-1">
            Excellent execution. Advance to the next roadmap phase or deepen project work.
          </p>
        </div>
        <button
          onClick={() => setActiveSection('roadmap')}
          className="px-3.5 py-1.5 rounded-lg bg-bg-secondary hover:bg-bg-elevated text-xs font-medium text-text-primary flex items-center gap-1.5 border border-slate-800 transition-colors"
        >
          View Roadmap <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>
    );
  }

  const { label: profLabel } = PROFICIENCY_DESCRIPTIONS[nextIncompleteTask.proficiency];

  return (
    <div className="p-5 rounded-2xl bg-gradient-to-r from-bg-card via-bg-card to-bg-secondary border border-slate-800/80 shadow-sm">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="text-[10px] font-mono uppercase tracking-wider font-bold px-2 py-0.5 rounded bg-accent-muted/15 text-accent-muted border border-accent-muted/20">
              Continue Where You Left Off
            </span>
            <span className="text-xs font-mono text-text-secondary">
              {nextIncompleteTask.parent_module}
            </span>
          </div>

          <h3 className="text-base font-bold text-text-primary flex items-center gap-2">
            {nextIncompleteTask.skill_name}
          </h3>

          <p className="text-xs text-text-secondary line-clamp-1 max-w-xl">
            {nextIncompleteTask.description || 'Deepening understanding through deliberate practice and application.'}
          </p>

          <div className="flex items-center gap-3 pt-1 text-[11px] font-mono">
            <span className="text-accent-warm font-medium">Status: {nextIncompleteTask.learning_status}</span>
            <span className="text-slate-600">•</span>
            <span className="text-accent-muted font-medium">L{nextIncompleteTask.proficiency} ({profLabel})</span>
            <span className="text-slate-600">•</span>
            <span className="text-text-secondary">Priority: {nextIncompleteTask.priority}</span>
          </div>
        </div>

        <div className="flex items-center gap-2.5 flex-shrink-0">
          <button
            onClick={() => openSkillModal(nextIncompleteTask)}
            className="px-3.5 py-2 rounded-xl bg-bg-secondary hover:bg-bg-elevated border border-slate-800 text-text-primary text-xs font-medium transition-colors"
          >
            Details
          </button>
          <button
            onClick={() => openFocusMode(nextIncompleteTask)}
            className="px-4 py-2 rounded-xl bg-accent-muted text-bg-main hover:opacity-90 text-xs font-semibold flex items-center gap-2 shadow-sm transition-opacity"
          >
            <Play className="w-3.5 h-3.5 fill-current" /> Focus Mode
          </button>
        </div>
      </div>
    </div>
  );
};
