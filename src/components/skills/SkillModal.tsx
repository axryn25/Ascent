import React, { useState, useEffect } from 'react';
import { useApp } from '../../context/AppContext';
import { 
  Skill, 
  LearningStatus, 
  ProficiencyLevel, 
  Priority, 
  Difficulty, 
  PracticalApplication,
  PROFICIENCY_DESCRIPTIONS,
  SkillSubtask
} from '../../types';
import { 
  X, 
  Save, 
  Sparkles, 
  Star, 
  ExternalLink, 
  Plus, 
  Trash2,
  CheckCircle2,
  Circle,
  CheckSquare
} from 'lucide-react';

export const SkillModal: React.FC = () => {
  const { activeSkillModal, closeSkillModal, updateSkill } = useApp();

  const [formData, setFormData] = useState<Skill | null>(null);
  const [newResource, setNewResource] = useState('');
  const [newSubtask, setNewSubtask] = useState('');

  useEffect(() => {
    if (activeSkillModal) {
      setFormData({ ...activeSkillModal });
      setNewResource('');
      setNewSubtask('');
    }
  }, [activeSkillModal]);

  if (!activeSkillModal || !formData) return null;

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    updateSkill(formData.id, formData);
    closeSkillModal();
  };

  const handleAddResource = () => {
    if (!newResource.trim()) return;
    setFormData(prev => prev ? ({
      ...prev,
      resources: [...(prev.resources || []), newResource.trim()]
    }) : null);
    setNewResource('');
  };

  const handleRemoveResource = (index: number) => {
    setFormData(prev => prev ? ({
      ...prev,
      resources: prev.resources.filter((_, i) => i !== index)
    }) : null);
  };

  const handleAddSubtask = () => {
    if (!newSubtask.trim()) return;
    const newStep: SkillSubtask = {
      id: `st-${Date.now()}`,
      title: newSubtask.trim(),
      completed: false
    };
    setFormData(prev => prev ? ({
      ...prev,
      subtasks: [...(prev.subtasks || []), newStep]
    }) : null);
    setNewSubtask('');
  };

  const handleToggleSubtask = (subtaskId: string) => {
    setFormData(prev => prev ? ({
      ...prev,
      subtasks: (prev.subtasks || []).map(st => 
        st.id === subtaskId ? { ...st, completed: !st.completed } : st
      )
    }) : null);
  };

  const handleRemoveSubtask = (subtaskId: string) => {
    setFormData(prev => prev ? ({
      ...prev,
      subtasks: (prev.subtasks || []).filter(st => st.id !== subtaskId)
    }) : null);
  };

  const statusOptions: LearningStatus[] = [
    'Not Started',
    'Learning',
    'Practising',
    'Needs Revision',
    'Completed'
  ];

  const priorityOptions: Priority[] = ['High', 'Medium', 'Low'];
  const difficultyOptions: Difficulty[] = ['Beginner', 'Intermediate', 'Advanced'];
  const practicalOptions: PracticalApplication[] = [
    'Theoretical only',
    'Toy project / Exercises',
    'Applied in Major Project',
    'Production-grade'
  ];

  return (
    <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-bg-card border border-slate-800 rounded-2xl max-w-2xl w-full shadow-2xl overflow-hidden my-8 animate-scale-in">
        {/* Header */}
        <div className="px-6 py-4 border-b border-slate-800 flex items-start justify-between bg-bg-secondary/40">
          <div>
            <div className="flex items-center gap-2">
              <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-accent-muted/15 text-accent-muted border border-accent-muted/20 font-semibold">
                {formData.parent_module}
              </span>
              <span className="text-[11px] font-mono text-text-secondary uppercase">{formData.phase_id}</span>
            </div>
            <h2 className="text-lg font-bold text-text-primary mt-1">{formData.skill_name}</h2>
          </div>
          <button
            onClick={closeSkillModal}
            className="text-text-secondary hover:text-text-primary p-1.5 rounded-lg hover:bg-bg-elevated transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSave} className="p-6 space-y-6 max-h-[75vh] overflow-y-auto">
          {/* Description */}
          <div>
            <label className="block text-xs font-semibold text-text-secondary uppercase tracking-wider mb-1 font-mono">
              Description
            </label>
            <input
              type="text"
              value={formData.description}
              onChange={e => setFormData({ ...formData, description: e.target.value })}
              className="w-full px-3.5 py-2 bg-bg-secondary border border-slate-800 rounded-xl text-xs text-text-primary focus:outline-none focus:border-accent-muted"
              placeholder="What this skill entails..."
            />
          </div>

          {/* Learning Status & Priority & Difficulty Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-semibold text-text-secondary uppercase tracking-wider mb-1.5 font-mono">
                Learning Status
              </label>
              <select
                value={formData.learning_status}
                onChange={e => {
                  const status = e.target.value as LearningStatus;
                  const updates: Partial<Skill> = { learning_status: status };
                  if (status === 'Completed' && !formData.date_completed) {
                    updates.date_completed = new Date().toISOString().split('T')[0];
                  }
                  if (status === 'Learning' && !formData.date_started) {
                    updates.date_started = new Date().toISOString().split('T')[0];
                  }
                  setFormData({ ...formData, ...updates });
                }}
                className="w-full px-3 py-2 bg-bg-secondary border border-slate-800 rounded-xl text-xs text-text-primary focus:outline-none focus:border-accent-muted"
              >
                {statusOptions.map(opt => (
                  <option key={opt} value={opt}>{opt}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-text-secondary uppercase tracking-wider mb-1.5 font-mono">
                Priority
              </label>
              <select
                value={formData.priority}
                onChange={e => setFormData({ ...formData, priority: e.target.value as Priority })}
                className="w-full px-3 py-2 bg-bg-secondary border border-slate-800 rounded-xl text-xs text-text-primary focus:outline-none focus:border-accent-muted"
              >
                {priorityOptions.map(opt => (
                  <option key={opt} value={opt}>{opt}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-text-secondary uppercase tracking-wider mb-1.5 font-mono">
                Difficulty
              </label>
              <select
                value={formData.difficulty}
                onChange={e => setFormData({ ...formData, difficulty: e.target.value as Difficulty })}
                className="w-full px-3 py-2 bg-bg-secondary border border-slate-800 rounded-xl text-xs text-text-primary focus:outline-none focus:border-accent-muted"
              >
                {difficultyOptions.map(opt => (
                  <option key={opt} value={opt}>{opt}</option>
                ))}
              </select>
            </div>
          </div>

          {/* Bite-Sized Steps (Break large topic into bite-sized subtasks) */}
          <div className="p-4 rounded-xl bg-bg-secondary/60 border border-slate-800 space-y-3">
            <div className="flex items-center justify-between">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-text-primary font-mono flex items-center gap-1.5">
                  <CheckSquare className="w-4 h-4 text-accent-success" />
                  Bite-Sized Steps
                </span>
                <p className="text-[11px] text-text-secondary mt-0.5">
                  Break this large topic into small, manageable milestones to prevent intimidation.
                </p>
              </div>
              <span className="text-xs font-mono font-medium text-text-secondary">
                {(formData.subtasks || []).filter(st => st.completed).length} / {(formData.subtasks || []).length} done
              </span>
            </div>

            {/* Subtask list */}
            <div className="space-y-1.5 max-h-40 overflow-y-auto pr-1">
              {(!formData.subtasks || formData.subtasks.length === 0) ? (
                <p className="text-xs text-slate-500 italic py-2">
                  No subtasks added yet. Add bite-sized steps below.
                </p>
              ) : (
                formData.subtasks.map(st => (
                  <div
                    key={st.id}
                    className="flex items-center justify-between gap-2 p-2 rounded-lg bg-bg-secondary hover:bg-bg-elevated border border-slate-800/80 group text-xs transition-colors"
                  >
                    <div 
                      onClick={() => handleToggleSubtask(st.id)}
                      className="flex items-center gap-2 cursor-pointer flex-1 min-w-0"
                    >
                      {st.completed ? (
                        <CheckCircle2 className="w-3.5 h-3.5 text-accent-success flex-shrink-0" />
                      ) : (
                        <Circle className="w-3.5 h-3.5 text-slate-500 flex-shrink-0" />
                      )}
                      <span className={`truncate ${st.completed ? 'line-through text-slate-500' : 'text-text-primary'}`}>
                        {st.title}
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleRemoveSubtask(st.id)}
                      className="text-slate-500 hover:text-rose-400 p-0.5 opacity-0 group-hover:opacity-100 transition-opacity"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ))
              )}
            </div>

            {/* Add subtask input */}
            <div className="flex items-center gap-2 pt-1">
              <input
                type="text"
                value={newSubtask}
                onChange={e => setNewSubtask(e.target.value)}
                onKeyDown={e => { if (e.key === 'Enter') { e.preventDefault(); handleAddSubtask(); } }}
                placeholder="Add next bite-sized step (e.g. Implement toy class, test edge case)..."
                className="flex-1 px-3 py-1.5 bg-bg-secondary border border-slate-800 rounded-lg text-xs text-text-primary placeholder:text-slate-500 focus:outline-none focus:border-accent-muted"
              />
              <button
                type="button"
                onClick={handleAddSubtask}
                className="px-3 py-1.5 rounded-lg bg-bg-elevated hover:bg-slate-700 text-xs font-medium text-text-primary flex items-center gap-1 transition-colors"
              >
                <Plus className="w-3.5 h-3.5" /> Add Step
              </button>
            </div>
          </div>

          {/* Independent Proficiency Rating (1 to 5) */}
          <div className="p-4 rounded-xl bg-bg-secondary/60 border border-slate-800 space-y-3">
            <div className="flex items-center justify-between">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-accent-muted font-mono flex items-center gap-1.5">
                  <Sparkles className="w-4 h-4 text-accent-muted" />
                  Independent Proficiency Rating (1 - 5)
                </span>
                <p className="text-[11px] text-text-secondary mt-0.5">
                  Distinguishes between following a tutorial vs true independent application.
                </p>
              </div>
              <span className="text-xs font-mono font-bold px-2 py-0.5 rounded bg-accent-muted/15 text-accent-muted border border-accent-muted/20">
                Level {formData.proficiency} / 5
              </span>
            </div>

            {/* 5-Level Radio Cards */}
            <div className="grid grid-cols-1 gap-2 pt-1">
              {([1, 2, 3, 4, 5] as ProficiencyLevel[]).map(lvl => {
                const isSelected = formData.proficiency === lvl;
                const { label, desc } = PROFICIENCY_DESCRIPTIONS[lvl];
                return (
                  <div
                    key={lvl}
                    onClick={() => setFormData({ ...formData, proficiency: lvl })}
                    className={`p-3 rounded-xl border cursor-pointer transition-all ${
                      isSelected
                        ? 'border-accent-muted bg-accent-muted/15 text-text-primary shadow-sm'
                        : 'border-slate-800/80 bg-bg-secondary/50 hover:border-slate-700 text-text-secondary'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <span className={`w-5 h-5 rounded-full flex items-center justify-center text-xs font-bold font-mono ${
                          isSelected ? 'bg-accent-muted text-bg-main' : 'bg-bg-elevated text-slate-400'
                        }`}>
                          {lvl}
                        </span>
                        <span className={`text-xs font-semibold ${isSelected ? 'text-text-primary' : 'text-slate-300'}`}>
                          {label}
                        </span>
                      </div>
                      {isSelected && <CheckCircle2 className="w-4 h-4 text-accent-muted" />}
                    </div>
                    <p className="text-[11px] text-text-secondary pl-7 mt-0.5">{desc}</p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Practical Application Status */}
          <div>
            <label className="block text-xs font-semibold text-text-secondary uppercase tracking-wider mb-1.5 font-mono">
              Practical Application Status
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {practicalOptions.map(opt => (
                <button
                  key={opt}
                  type="button"
                  onClick={() => setFormData({ ...formData, practical_application_status: opt })}
                  className={`px-3 py-2.5 rounded-xl text-xs font-medium text-left border transition-all ${
                    formData.practical_application_status === opt
                      ? 'border-accent-muted bg-accent-muted/15 text-accent-muted font-semibold'
                      : 'border-slate-800 bg-bg-secondary text-text-secondary hover:border-slate-700'
                  }`}
                >
                  {opt}
                </button>
              ))}
            </div>
          </div>

          {/* Dates & Confidence Level */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-semibold text-text-secondary uppercase tracking-wider mb-1 font-mono">
                Date Started
              </label>
              <input
                type="date"
                value={formData.date_started || ''}
                onChange={e => setFormData({ ...formData, date_started: e.target.value })}
                className="w-full px-3 py-2 bg-bg-secondary border border-slate-800 rounded-xl text-xs text-text-primary focus:outline-none focus:border-accent-muted font-mono"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-text-secondary uppercase tracking-wider mb-1 font-mono">
                Date Completed
              </label>
              <input
                type="date"
                value={formData.date_completed || ''}
                onChange={e => setFormData({ ...formData, date_completed: e.target.value })}
                className="w-full px-3 py-2 bg-bg-secondary border border-slate-800 rounded-xl text-xs text-text-primary focus:outline-none focus:border-accent-muted font-mono"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-text-secondary uppercase tracking-wider mb-1 font-mono">
                Last Practised
              </label>
              <input
                type="date"
                value={formData.last_practised_date || ''}
                onChange={e => setFormData({ ...formData, last_practised_date: e.target.value })}
                className="w-full px-3 py-2 bg-bg-secondary border border-slate-800 rounded-xl text-xs text-text-primary focus:outline-none focus:border-accent-muted font-mono"
              />
            </div>
          </div>

          {/* Confidence Stars */}
          <div>
            <label className="block text-xs font-semibold text-text-secondary uppercase tracking-wider mb-1 font-mono">
              Self Confidence Rating (1-5)
            </label>
            <div className="flex items-center gap-2">
              {[1, 2, 3, 4, 5].map(star => (
                <button
                  key={star}
                  type="button"
                  onClick={() => setFormData({ ...formData, confidence_level: star })}
                  className="p-1 rounded-lg hover:bg-bg-elevated text-slate-500 hover:text-accent-warm transition-colors"
                >
                  <Star 
                    className={`w-6 h-6 ${star <= formData.confidence_level ? 'text-accent-warm fill-accent-warm' : 'text-slate-700'}`} 
                  />
                </button>
              ))}
            </div>
          </div>

          {/* Resources */}
          <div>
            <label className="block text-xs font-semibold text-text-secondary uppercase tracking-wider mb-1.5 font-mono">
              Learning Resources & References
            </label>
            <div className="space-y-2 mb-2">
              {formData.resources?.map((res, idx) => (
                <div key={idx} className="flex items-center justify-between px-3 py-2 bg-bg-secondary rounded-xl border border-slate-800 text-xs">
                  <span className="truncate text-text-primary max-w-md">{res}</span>
                  <div className="flex items-center gap-2">
                    {res.startsWith('http') && (
                      <a href={res} target="_blank" rel="noreferrer" className="text-accent-muted hover:underline">
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    )}
                    <button
                      type="button"
                      onClick={() => handleRemoveResource(idx)}
                      className="text-slate-500 hover:text-rose-400"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
            <div className="flex items-center gap-2">
              <input
                type="text"
                value={newResource}
                onChange={e => setNewResource(e.target.value)}
                onKeyDown={e => { if (e.key === 'Enter') { e.preventDefault(); handleAddResource(); } }}
                placeholder="Paste URL or resource title..."
                className="flex-1 px-3 py-1.5 bg-bg-secondary border border-slate-800 rounded-xl text-xs text-text-primary focus:outline-none focus:border-accent-muted"
              />
              <button
                type="button"
                onClick={handleAddResource}
                className="px-3 py-1.5 rounded-xl bg-bg-elevated hover:bg-slate-700 text-xs font-medium text-text-primary flex items-center gap-1 transition-colors"
              >
                <Plus className="w-3.5 h-3.5" /> Add
              </button>
            </div>
          </div>

          {/* Notes */}
          <div>
            <label className="block text-xs font-semibold text-text-secondary uppercase tracking-wider mb-1 font-mono">
              Personal Engineering Notes & Pitfalls
            </label>
            <textarea
              value={formData.notes}
              onChange={e => setFormData({ ...formData, notes: e.target.value })}
              rows={4}
              placeholder="What edge cases did you encounter? Internal mechanics, trade-offs, benchmarks..."
              className="w-full px-3.5 py-2.5 bg-bg-secondary border border-slate-800 rounded-xl text-xs text-text-primary placeholder:text-slate-500 focus:outline-none focus:border-accent-muted"
            />
          </div>

          {/* Actions */}
          <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-800">
            <button
              type="button"
              onClick={closeSkillModal}
              className="px-4 py-2 rounded-xl text-xs font-medium text-text-secondary hover:text-text-primary hover:bg-bg-elevated transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2 rounded-xl text-xs font-semibold bg-accent-muted text-bg-main hover:opacity-90 flex items-center gap-1.5 shadow-sm transition-opacity"
            >
              <Save className="w-3.5 h-3.5" /> Save Changes
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
