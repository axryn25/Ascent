import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { 
  Target, 
  Play, 
  CheckCircle2, 
  Circle, 
  Plus, 
  ChevronRight, 
  BookOpen, 
  Layers, 
  Sparkles,
  ArrowRight
} from 'lucide-react';
import { PROFICIENCY_DESCRIPTIONS, Skill } from '../../types';

export const PrimaryFocusCard: React.FC = () => {
  const { 
    skills, 
    settings, 
    updateSettings, 
    openFocusMode, 
    openSkillModal, 
    toggleSkillSubtask, 
    addSkillSubtask,
    nextIncompleteTask
  } = useApp();

  const [isChangingFocus, setIsChangingFocus] = useState(false);
  const [newSubtaskTitle, setNewSubtaskTitle] = useState('');

  // Find active primary focus skill or fallback to next incomplete
  const currentSkill: Skill | undefined = 
    skills.find(s => s.id === settings.primary_focus_skill_id) || 
    nextIncompleteTask || 
    skills[0];

  if (!currentSkill) return null;

  const prof = PROFICIENCY_DESCRIPTIONS[currentSkill.proficiency];
  const subtasks = currentSkill.subtasks || [];
  const completedSteps = subtasks.filter(s => s.completed).length;

  const handleAddSubtask = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newSubtaskTitle.trim()) return;
    addSkillSubtask(currentSkill.id, newSubtaskTitle.trim());
    setNewSubtaskTitle('');
  };

  return (
    <div className="p-6 rounded-2xl bg-bg-card border border-slate-800/80 shadow-sm flex flex-col justify-between space-y-5">
      <div>
        {/* Header with Title & Change Focus button */}
        <div className="flex items-start justify-between gap-3 mb-3">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span className="px-2.5 py-0.5 rounded-md text-[10px] font-mono font-bold uppercase tracking-wider bg-accent-muted/15 text-accent-muted border border-accent-muted/20 flex items-center gap-1">
                <Target className="w-3 h-3" />
                Today's Primary Focus
              </span>
              <span className="text-xs font-mono text-text-secondary">
                {currentSkill.parent_module}
              </span>
            </div>
            <h2 className="text-xl font-bold text-text-primary mt-1">
              {currentSkill.skill_name}
            </h2>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setIsChangingFocus(!isChangingFocus)}
              className="text-xs text-text-secondary hover:text-text-primary px-2.5 py-1 rounded-lg bg-bg-secondary border border-slate-800 transition-colors"
            >
              {isChangingFocus ? 'Done' : 'Change Focus'}
            </button>
          </div>
        </div>

        {/* Change Focus Dropdown if toggled */}
        {isChangingFocus && (
          <div className="p-3 mb-4 rounded-xl bg-bg-secondary border border-slate-700/80 space-y-2 animate-fadeIn">
            <label className="text-[11px] font-mono text-text-secondary block">
              Select any skill from your roadmap as today's focal point:
            </label>
            <select
              value={currentSkill.id}
              onChange={(e) => {
                updateSettings({ primary_focus_skill_id: e.target.value });
                setIsChangingFocus(false);
              }}
              className="w-full bg-bg-card border border-slate-700 rounded-lg p-2 text-xs text-text-primary focus:outline-none focus:border-accent-muted"
            >
              {skills.map(s => (
                <option key={s.id} value={s.id}>
                  {s.parent_module} — {s.skill_name} ({s.learning_status})
                </option>
              ))}
            </select>
          </div>
        )}

        {/* Description & Proficiency */}
        <p className="text-xs text-text-secondary leading-relaxed mb-4">
          {currentSkill.description || 'Deepening understanding through independent practice and implementation.'}
        </p>

        {/* Proficiency pill & Status */}
        <div className="flex flex-wrap items-center gap-2 mb-4 text-xs font-mono">
          <span className="px-2 py-0.5 rounded-md bg-bg-secondary text-accent-warm border border-slate-800">
            Level {currentSkill.proficiency}: {prof.label}
          </span>
          <span className="px-2 py-0.5 rounded-md bg-bg-secondary text-accent-success border border-slate-800">
            Status: {currentSkill.learning_status}
          </span>
          <span className="px-2 py-0.5 rounded-md bg-bg-secondary text-text-secondary border border-slate-800">
            Priority: {currentSkill.priority}
          </span>
        </div>

        {/* Bite-Sized Steps (Subtasks) */}
        <div className="space-y-2.5 pt-2 border-t border-slate-800/60">
          <div className="flex items-center justify-between text-xs">
            <span className="font-semibold text-text-primary text-[11px] uppercase tracking-wider font-mono">
              Bite-Sized Steps ({completedSteps}/{subtasks.length})
            </span>
            <span className="text-[10px] text-text-secondary font-mono">
              Small steps prevent overwhelm
            </span>
          </div>

          <div className="space-y-1.5 max-h-36 overflow-y-auto pr-1">
            {subtasks.length === 0 ? (
              <p className="text-xs text-slate-500 italic py-1">
                No bite-sized steps added yet. Add one below to make this topic effortless to start.
              </p>
            ) : (
              subtasks.map(step => (
                <div
                  key={step.id}
                  onClick={() => toggleSkillSubtask(currentSkill.id, step.id)}
                  className="flex items-center gap-2.5 p-2 rounded-lg bg-bg-secondary/60 hover:bg-bg-secondary border border-slate-800/60 cursor-pointer text-xs transition-colors"
                >
                  {step.completed ? (
                    <CheckCircle2 className="w-4 h-4 text-accent-success flex-shrink-0" />
                  ) : (
                    <Circle className="w-4 h-4 text-slate-500 hover:text-slate-300 flex-shrink-0" />
                  )}
                  <span className={`truncate ${step.completed ? 'line-through text-slate-500' : 'text-text-primary'}`}>
                    {step.title}
                  </span>
                </div>
              ))
            )}
          </div>

          {/* Add quick subtask form */}
          <form onSubmit={handleAddSubtask} className="flex items-center gap-2 pt-1">
            <input
              type="text"
              value={newSubtaskTitle}
              onChange={(e) => setNewSubtaskTitle(e.target.value)}
              placeholder="Add next small step (e.g., Implement sample class)..."
              className="flex-1 bg-bg-secondary border border-slate-800 rounded-lg px-2.5 py-1.5 text-xs text-text-primary placeholder-slate-500 focus:outline-none focus:border-accent-muted"
            />
            <button
              type="submit"
              disabled={!newSubtaskTitle.trim()}
              className="p-1.5 rounded-lg bg-bg-elevated hover:bg-slate-700 text-slate-300 disabled:opacity-40 transition-colors"
              title="Add Step"
            >
              <Plus className="w-3.5 h-3.5" />
            </button>
          </form>
        </div>
      </div>

      {/* Action Footer */}
      <div className="pt-4 border-t border-slate-800/80 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
        <button
          onClick={() => openSkillModal(currentSkill)}
          className="text-xs text-text-secondary hover:text-text-primary flex items-center justify-center gap-1 font-medium transition-colors py-1"
        >
          View Full Skill Record <ChevronRight className="w-3.5 h-3.5" />
        </button>

        <button
          onClick={() => openFocusMode(currentSkill)}
          className="px-4 py-2.5 rounded-xl bg-accent-muted text-bg-main text-xs font-semibold flex items-center justify-center gap-2 hover:opacity-90 shadow-sm transition-all"
        >
          <Play className="w-3.5 h-3.5 fill-current" />
          Enter Focus Mode
        </button>
      </div>
    </div>
  );
};
