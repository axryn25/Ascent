import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { 
  X, 
  Sparkles, 
  ExternalLink, 
  CheckCircle2, 
  Save, 
  Circle,
  Plus,
  Clock,
  Play,
  Pause,
  Square
} from 'lucide-react';
import { PROFICIENCY_DESCRIPTIONS, ProficiencyLevel, StudySubject } from '../../types';

export const FocusModeModal: React.FC = () => {
  const { 
    focusModeSkill, 
    closeFocusMode, 
    updateSkill, 
    toggleSkillSubtask, 
    addSkillSubtask,
    showToast,
    timerRunning,
    timerSeconds,
    timerSubject,
    startLiveTimer,
    pauseLiveTimer,
    resumeLiveTimer,
    stopAndSaveTimer
  } = useApp();

  const [reflectionText, setReflectionText] = useState('');
  const [newSubtaskTitle, setNewSubtaskTitle] = useState('');

  if (!focusModeSkill) return null;

  const getSubjectForSkill = (): StudySubject => {
    const mod = focusModeSkill.parent_module.toLowerCase();
    if (mod.includes('java')) return 'Java';
    if (mod.includes('dsa') || mod.includes('data structures') || mod.includes('algorithm')) return 'DSA';
    if (mod.includes('sql') || mod.includes('dbms') || mod.includes('database')) return 'SQL/DBMS';
    if (mod.includes('backend') || mod.includes('spring')) return 'Backend Engineering';
    if (mod.includes('cloud') || mod.includes('docker') || mod.includes('infra') || mod.includes('linux')) return 'Cloud & DevOps';
    if (mod.includes('ai') || mod.includes('llm') || mod.includes('rag') || mod.includes('python')) return 'Applied AI';
    if (mod.includes('fde') || mod.includes('system') || mod.includes('enterprise')) return 'FDE & Systems';
    return 'DSA';
  };

  const formatTimer = (seconds: number) => {
    const hours = Math.floor(seconds / 3600);
    const mins = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    if (hours > 0) {
      return `${hours.toString().padStart(2, '0')}:${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
    }
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const skillSubject = getSubjectForSkill();

  const handleSaveReflection = () => {
    if (!reflectionText.trim()) return;
    const currentNotes = focusModeSkill.notes ? `${focusModeSkill.notes}\n\n` : '';
    const dateStr = new Date().toISOString().split('T')[0];
    const updatedNotes = `${currentNotes}[Focus Reflection - ${dateStr}]: ${reflectionText.trim()}`;
    
    updateSkill(focusModeSkill.id, { 
      notes: updatedNotes,
      last_practised_date: dateStr 
    });
    setReflectionText('');
    showToast('Reflection saved to topic notes');
  };

  const handleMarkProgress = () => {
    const nextStatus = focusModeSkill.learning_status === 'Not Started' 
      ? 'Learning' 
      : focusModeSkill.learning_status === 'Learning' 
        ? 'Practising' 
        : 'Completed';

    updateSkill(focusModeSkill.id, { 
      learning_status: nextStatus,
      last_practised_date: new Date().toISOString().split('T')[0]
    });
    showToast(`Progress acknowledged: ${nextStatus}`);
  };

  const handleAddSubtask = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newSubtaskTitle.trim()) return;
    addSkillSubtask(focusModeSkill.id, newSubtaskTitle.trim());
    setNewSubtaskTitle('');
  };

  return (
    <div className="fixed inset-0 z-50 bg-bg-main/95 backdrop-blur-md flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
      <div className="max-w-2xl w-full bg-bg-card border border-white/5 rounded-2xl shadow-soft overflow-hidden my-6 animate-scale-in">
        {/* Calm Header */}
        <div className="px-6 py-4 border-b border-white/5 flex flex-wrap items-center justify-between gap-3 bg-bg-secondary/40">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-accent-muted animate-pulse" />
            <span className="text-xs font-mono uppercase tracking-wider text-text-muted font-medium">
              Peaceful Focus Mode
            </span>
          </div>

          {/* Integrated Focus Timer controls inside Focus Mode */}
          <div className="flex items-center gap-2">
            {timerSeconds > 0 || timerRunning ? (
              <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-xl bg-bg-elevated border border-white/10 text-xs font-mono">
                <Clock className={`w-3.5 h-3.5 ${timerRunning ? 'text-accent-warm animate-pulse' : 'text-text-muted'}`} />
                <span className="text-text-primary font-semibold">{formatTimer(timerSeconds)}</span>
                <span className="text-[10px] text-text-muted hidden sm:inline">({timerSubject})</span>
                
                <button
                  type="button"
                  onClick={timerRunning ? pauseLiveTimer : resumeLiveTimer}
                  className="p-1 rounded hover:bg-white/10 text-text-secondary hover:text-white transition-colors"
                  title={timerRunning ? "Pause timer" : "Resume timer"}
                >
                  {timerRunning ? <Pause className="w-3 h-3 fill-current" /> : <Play className="w-3 h-3 fill-current" />}
                </button>
                
                <button
                  type="button"
                  onClick={() => {
                    stopAndSaveTimer(`Focus Mode: ${focusModeSkill.skill_name}`);
                  }}
                  className="px-2 py-0.5 rounded text-[10px] bg-accent-success/20 text-accent-success hover:bg-accent-success/30 font-semibold transition-colors"
                  title="Save study session"
                >
                  Save
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => startLiveTimer(skillSubject)}
                className="px-2.5 py-1 rounded-xl bg-accent-muted/15 hover:bg-accent-muted/25 border border-accent-muted/30 text-accent-muted text-xs font-mono flex items-center gap-1.5 transition-colors"
                title={`Start timing focus on ${skillSubject}`}
              >
                <Clock className="w-3.5 h-3.5" />
                <span>Start Timer ({skillSubject})</span>
              </button>
            )}

            <button
              onClick={closeFocusMode}
              className="p-1.5 rounded-lg text-text-muted hover:text-text-primary hover:bg-bg-elevated transition-colors text-xs flex items-center gap-1 font-medium ml-1"
            >
              <span>Exit</span>
              <X className="w-4 h-4 ml-0.5" />
            </button>
          </div>
        </div>

        {/* Content Area */}
        <div className="p-6 sm:p-8 space-y-6 max-h-[80vh] overflow-y-auto">
          {/* 1. Current Learning Subject & One Active Topic */}
          <div className="space-y-1.5 border-b border-white/5 pb-5">
            <span className="text-xs font-mono text-accent-muted font-semibold uppercase tracking-wider">
              {focusModeSkill.parent_module}
            </span>
            <h1 className="text-2xl sm:text-3xl font-bold text-text-primary tracking-tight">
              {focusModeSkill.skill_name}
            </h1>
            <p className="text-sm text-text-secondary leading-relaxed pt-1">
              {focusModeSkill.description || 'Focus on understanding the underlying mechanism quietly.'}
            </p>
          </div>

          {/* 2. One Next Action (Bite-sized Steps) */}
          <div className="p-5 rounded-xl bg-bg-secondary border border-white/5 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-mono font-semibold uppercase tracking-wider text-text-muted flex items-center gap-1.5">
                <Sparkles className="w-4 h-4 text-accent-warm" />
                Next Bite-Sized Actions
              </span>
              <span className="text-xs text-text-muted font-mono">
                Small steps prevent overwhelm
              </span>
            </div>

            {/* Subtasks checklist */}
            <div className="space-y-2 pt-1">
              {(focusModeSkill.subtasks && focusModeSkill.subtasks.length > 0) ? (
                focusModeSkill.subtasks.map(st => (
                  <div
                    key={st.id}
                    onClick={() => toggleSkillSubtask(focusModeSkill.id, st.id)}
                    className={`p-2.5 rounded-lg border flex items-center gap-3 cursor-pointer transition-all ${
                      st.completed 
                        ? 'bg-bg-elevated/30 border-white/5 text-text-muted' 
                        : 'bg-bg-elevated border-white/5 hover:border-accent-muted/30 text-text-primary'
                    }`}
                  >
                    {st.completed ? (
                      <CheckCircle2 className="w-4 h-4 text-accent-success flex-shrink-0" />
                    ) : (
                      <Circle className="w-4 h-4 text-text-muted flex-shrink-0" />
                    )}
                    <span className={`text-xs ${st.completed ? 'line-through text-text-muted' : 'text-text-primary font-medium'}`}>
                      {st.title}
                    </span>
                  </div>
                ))
              ) : (
                <div className="p-3 rounded-lg bg-bg-elevated text-xs text-text-secondary border border-white/5">
                  <p>Spend 15-20 minutes understanding the core idiom. Write a toy test or draw the state on paper.</p>
                </div>
              )}
            </div>

            {/* Quick add subtask */}
            <form onSubmit={handleAddSubtask} className="flex items-center gap-2 pt-1">
              <input
                type="text"
                value={newSubtaskTitle}
                onChange={e => setNewSubtaskTitle(e.target.value)}
                placeholder="Break into a smaller step..."
                className="flex-1 px-3 py-1.5 bg-bg-elevated border border-white/5 rounded-lg text-xs text-text-primary placeholder:text-text-muted focus:outline-none focus:border-accent-muted"
              />
              <button
                type="submit"
                className="px-3 py-1.5 rounded-lg bg-bg-elevated hover:bg-bg-elevated/80 border border-white/10 text-xs text-text-secondary hover:text-text-primary flex items-center gap-1 transition-colors"
              >
                <Plus className="w-3.5 h-3.5" /> Add Step
              </button>
            </form>
          </div>

          {/* 3. Relevant Resources */}
          {focusModeSkill.resources && focusModeSkill.resources.length > 0 && (
            <div className="space-y-2">
              <span className="text-xs font-mono uppercase tracking-wider text-text-muted font-semibold block">
                Relevant References & Docs
              </span>
              <div className="space-y-1.5">
                {focusModeSkill.resources.map((res, i) => (
                  <div key={i} className="flex items-center justify-between p-2.5 rounded-lg bg-bg-secondary border border-white/5 text-xs text-text-secondary">
                    <span className="truncate pr-2">{res}</span>
                    {res.startsWith('http') && (
                      <a
                        href={res}
                        target="_blank"
                        rel="noreferrer"
                        className="text-accent-muted hover:text-accent-muted-hover flex items-center gap-1 font-mono flex-shrink-0"
                      >
                        Open <ExternalLink className="w-3 h-3" />
                      </a>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* 4. Simple Reflection Option & Completion */}
          <div className="p-5 rounded-xl bg-bg-secondary border border-white/5 space-y-3">
            <span className="text-xs font-mono font-semibold uppercase tracking-wider text-text-muted block">
              Mindful Reflection & Takeaway
            </span>
            <textarea
              rows={3}
              value={reflectionText}
              onChange={e => setReflectionText(e.target.value)}
              placeholder="What made sense today? What was confusing initially? (Rest is part of the process)"
              className="w-full px-3.5 py-2.5 bg-bg-elevated border border-white/5 rounded-lg text-xs text-text-primary placeholder:text-text-muted focus:outline-none focus:border-accent-muted resize-none"
            />
            <div className="flex items-center justify-between pt-1">
              <button
                type="button"
                onClick={handleSaveReflection}
                disabled={!reflectionText.trim()}
                className="px-3.5 py-1.5 rounded-lg bg-bg-elevated hover:bg-bg-elevated/80 disabled:opacity-40 border border-white/10 text-xs text-text-secondary hover:text-text-primary flex items-center gap-1.5 transition-colors"
              >
                <Save className="w-3.5 h-3.5" /> Save Reflection
              </button>

              <button
                type="button"
                onClick={handleMarkProgress}
                className="px-4 py-1.5 rounded-lg bg-accent-success/15 hover:bg-accent-success/25 border border-accent-success/30 text-accent-success text-xs font-semibold flex items-center gap-1.5 transition-colors"
              >
                <CheckCircle2 className="w-3.5 h-3.5" />
                Advance Progress: {focusModeSkill.learning_status}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
