import React, { useState, useEffect } from 'react';
import { useApp } from '../../context/AppContext';
import { StudySubject } from '../../types';
import { Play, Pause, Square, Trash2, Clock, X, Sparkles, CheckCircle2 } from 'lucide-react';

interface StudyTimerModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const StudyTimerModal: React.FC<StudyTimerModalProps> = ({ isOpen, onClose }) => {
  const { 
    timerRunning, 
    timerSeconds, 
    timerSubject, 
    startLiveTimer, 
    pauseLiveTimer, 
    resumeLiveTimer, 
    stopAndSaveTimer, 
    discardTimer 
  } = useApp();

  const [notes, setNotes] = useState('');
  const [selectedSubject, setSelectedSubject] = useState<StudySubject>(timerSubject || 'DSA');
  const [targetMinutes, setTargetMinutes] = useState<number | null>(null);

  // Sync selected subject when modal opens or timerSubject changes
  useEffect(() => {
    if (isOpen) {
      if (timerSubject) {
        setSelectedSubject(timerSubject);
      }
    }
  }, [isOpen, timerSubject]);

  // Handle ESC key to close modal
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const formatTime = (totalSeconds: number) => {
    const hours = Math.floor(totalSeconds / 3600);
    const mins = Math.floor((totalSeconds % 3600) / 60);
    const secs = totalSeconds % 60;
    if (hours > 0) {
      return `${hours.toString().padStart(2, '0')}:${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
    }
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const subjects: StudySubject[] = [
    'DSA', 
    'Java', 
    'SQL/DBMS', 
    'Projects & Revision', 
    'Backend Engineering', 
    'Cloud & DevOps', 
    'Applied AI', 
    'FDE & Systems',
    'Rest & Mindful Reflection',
    'Creative & Hobbies'
  ];

  const handleStartOrToggle = () => {
    if (timerSeconds === 0) {
      startLiveTimer(selectedSubject);
    } else if (timerRunning) {
      pauseLiveTimer();
    } else {
      resumeLiveTimer();
    }
  };

  const handleStopAndSave = () => {
    stopAndSaveTimer(notes);
    setNotes('');
    setTargetMinutes(null);
    onClose();
  };

  const handleDiscard = () => {
    discardTimer();
    setNotes('');
    setTargetMinutes(null);
    onClose();
  };

  const activeSubject = timerRunning || timerSeconds > 0 ? timerSubject : selectedSubject;
  const elapsedMins = Math.max(1, Math.round(timerSeconds / 60));

  return (
    <div 
      className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4 animate-fadeIn"
      onClick={onClose}
    >
      <div 
        className="bg-bg-card border border-slate-800 rounded-2xl max-w-md w-full shadow-2xl overflow-hidden animate-scale-in"
        onClick={e => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="px-6 py-4 border-b border-slate-800/80 flex items-center justify-between bg-bg-secondary/40">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-xl bg-accent-muted/15 text-accent-muted border border-accent-muted/20">
              <Clock className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-sm font-bold text-text-primary">Focus Session Timer</h3>
                {timerRunning && (
                  <span className="flex h-2 w-2 relative">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent-success opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-accent-success"></span>
                  </span>
                )}
              </div>
              <p className="text-[11px] text-text-secondary">Deliberate focus, recorded without pressure</p>
            </div>
          </div>
          <button 
            onClick={onClose}
            className="text-text-secondary hover:text-text-primary p-1.5 rounded-lg hover:bg-bg-elevated transition-colors"
            title="Close (Timer continues in background)"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 space-y-5">
          {/* Timer Display */}
          <div className="text-center py-5 bg-bg-secondary/70 rounded-2xl border border-slate-800/80 shadow-inner">
            <span className="text-5xl font-mono font-bold tracking-tight text-text-primary block">
              {formatTime(timerSeconds)}
            </span>
            <div className="flex items-center justify-center gap-2 mt-2">
              <span className="text-xs font-mono text-text-secondary">
                Subject: <span className="text-accent-muted font-semibold">{activeSubject}</span>
              </span>
              {timerRunning && (
                <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-accent-success/15 text-accent-success border border-accent-success/30 font-medium">
                  Active
                </span>
              )}
              {!timerRunning && timerSeconds > 0 && (
                <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-accent-warm/15 text-accent-warm border border-accent-warm/30 font-medium">
                  Paused
                </span>
              )}
            </div>

            {targetMinutes && (
              <div className="mt-2 text-[11px] font-mono text-text-secondary">
                Target: {targetMinutes}m • {Math.min(100, Math.round((timerSeconds / (targetMinutes * 60)) * 100))}% reached
              </div>
            )}
          </div>

          {/* Quick Target Presets (When timer is 0) */}
          {timerSeconds === 0 && (
            <div className="space-y-1.5">
              <label className="block text-[10px] font-semibold text-text-secondary uppercase tracking-wider font-mono">
                Session Target (Optional)
              </label>
              <div className="grid grid-cols-4 gap-1.5">
                {[
                  { label: 'Open', mins: null },
                  { label: '25m', mins: 25 },
                  { label: '45m', mins: 45 },
                  { label: '60m', mins: 60 }
                ].map(preset => (
                  <button
                    key={preset.label}
                    type="button"
                    onClick={() => setTargetMinutes(preset.mins)}
                    className={`py-1.5 px-2 rounded-lg text-xs font-mono font-medium border transition-colors ${
                      targetMinutes === preset.mins
                        ? 'bg-accent-muted/15 border-accent-muted text-accent-muted'
                        : 'bg-bg-secondary border-slate-800 text-text-secondary hover:border-slate-700'
                    }`}
                  >
                    {preset.label}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Subject Selection (enabled when timer is 0) */}
          {timerSeconds === 0 && (
            <div>
              <label className="block text-[10px] font-semibold text-text-secondary uppercase tracking-wider mb-2 font-mono">
                Select Subject
              </label>
              <div className="grid grid-cols-2 gap-1.5 max-h-40 overflow-y-auto pr-1">
                {subjects.map(sub => (
                  <button
                    key={sub}
                    type="button"
                    onClick={() => setSelectedSubject(sub)}
                    className={`px-3 py-2 rounded-xl text-xs font-medium text-left border transition-all truncate ${
                      selectedSubject === sub 
                        ? 'border-accent-muted bg-accent-muted/15 text-text-primary font-semibold shadow-sm'
                        : 'border-slate-800 bg-bg-secondary text-text-secondary hover:border-slate-700 hover:text-text-primary'
                    }`}
                  >
                    {sub}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Session Notes */}
          <div>
            <label className="block text-[10px] font-semibold text-text-secondary uppercase tracking-wider mb-1.5 font-mono">
              Session Focus & Reflection Notes
            </label>
            <textarea
              value={notes}
              onChange={e => setNotes(e.target.value)}
              placeholder="What are you working through or what clicked during this block?"
              rows={2}
              className="w-full px-3.5 py-2 bg-bg-secondary border border-slate-800 rounded-xl text-xs text-text-primary placeholder:text-slate-500 focus:outline-none focus:border-accent-muted resize-none"
            />
          </div>

          {/* Controls */}
          <div className="flex items-center gap-2 pt-1">
            <button
              onClick={handleStartOrToggle}
              className={`flex-1 py-2.5 px-4 rounded-xl text-xs font-semibold flex items-center justify-center gap-2 shadow-sm transition-all ${
                timerRunning 
                  ? 'bg-accent-warm text-bg-main hover:opacity-90' 
                  : 'bg-accent-muted text-bg-main hover:opacity-90'
              }`}
            >
              {timerRunning ? (
                <>
                  <Pause className="w-4 h-4 fill-current" /> Pause Session
                </>
              ) : (
                <>
                  <Play className="w-4 h-4 fill-current" /> {timerSeconds === 0 ? 'Start Focus Session' : 'Resume Session'}
                </>
              )}
            </button>

            {timerSeconds > 0 && (
              <>
                <button
                  onClick={handleStopAndSave}
                  className="py-2.5 px-4 rounded-xl text-xs font-semibold bg-accent-success text-bg-main hover:opacity-90 flex items-center gap-1.5 transition-opacity"
                  title={`Save and record ${elapsedMins}m study session`}
                >
                  <Square className="w-3.5 h-3.5 fill-current" /> Save ({elapsedMins}m)
                </button>
                <button
                  onClick={handleDiscard}
                  className="p-2.5 rounded-xl text-xs font-semibold bg-bg-secondary hover:bg-rose-950/40 text-text-secondary hover:text-rose-400 border border-slate-800 hover:border-rose-900/40 transition-colors"
                  title="Discard timer"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
