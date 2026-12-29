import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { StudySession, StudySubject } from '../../types';
import { X, Save, Clock, Calendar } from 'lucide-react';

interface SessionModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const SessionModal: React.FC<SessionModalProps> = ({ isOpen, onClose }) => {
  const { addStudySession } = useApp();

  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [subject, setSubject] = useState<StudySubject>('DSA');
  const [durationMinutes, setDurationMinutes] = useState(60);
  const [notes, setNotes] = useState('');

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    addStudySession({
      date,
      subject,
      duration_minutes: Number(durationMinutes),
      notes: notes.trim()
    });
    setNotes('');
    onClose();
  };

  const subjects: StudySubject[] = [
    'DSA', 
    'Java', 
    'SQL/DBMS', 
    'Projects & Revision', 
    'Backend Engineering', 
    'Cloud & DevOps', 
    'Applied AI', 
    'FDE & Systems'
  ];

  return (
    <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-surface-900 border border-slate-800 rounded-xl max-w-md w-full shadow-2xl overflow-hidden animate-scale-in">
        <div className="px-6 py-4 border-b border-slate-800 flex items-center justify-between bg-surface-950/40">
          <div className="flex items-center gap-2">
            <Clock className="w-5 h-5 text-brand-400" />
            <h3 className="text-base font-bold text-white">Log Study Session</h3>
          </div>
          <button 
            onClick={onClose}
            className="text-slate-400 hover:text-white p-1 rounded-md hover:bg-slate-800"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div>
            <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1 font-mono">
              Date
            </label>
            <input
              type="date"
              required
              value={date}
              onChange={e => setDate(e.target.value)}
              className="w-full px-3.5 py-2 bg-surface-950 border border-slate-800 rounded-lg text-xs text-slate-100 focus:outline-none focus:border-brand-500 font-mono"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1 font-mono">
              Subject
            </label>
            <select
              value={subject}
              onChange={e => setSubject(e.target.value as StudySubject)}
              className="w-full px-3 py-2 bg-surface-950 border border-slate-800 rounded-lg text-xs text-slate-100 focus:outline-none focus:border-brand-500"
            >
              {subjects.map(s => (
                <option key={s} value={s}>{s}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1 font-mono">
              Duration (minutes)
            </label>
            <div className="flex items-center gap-2">
              <input
                type="number"
                min="5"
                step="5"
                required
                value={durationMinutes}
                onChange={e => setDurationMinutes(parseInt(e.target.value) || 0)}
                className="w-full px-3.5 py-2 bg-surface-950 border border-slate-800 rounded-lg text-xs text-slate-100 focus:outline-none focus:border-brand-500 font-mono"
              />
              <span className="text-xs text-slate-400 font-mono whitespace-nowrap">
                ({(durationMinutes / 60).toFixed(1)} hrs)
              </span>
            </div>
            {/* Quick Presets */}
            <div className="flex items-center gap-2 mt-2">
              {[30, 45, 60, 90, 120].map(mins => (
                <button
                  key={mins}
                  type="button"
                  onClick={() => setDurationMinutes(mins)}
                  className="px-2 py-0.5 rounded bg-surface-950 border border-slate-800 text-[11px] font-mono text-slate-400 hover:text-white hover:border-slate-700"
                >
                  {mins}m
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1 font-mono">
              Session Focus & Key Learnings
            </label>
            <textarea
              rows={3}
              value={notes}
              onChange={e => setNotes(e.target.value)}
              placeholder="Topics covered, problems attempted, key obstacles..."
              className="w-full px-3.5 py-2.5 bg-surface-950 border border-slate-800 rounded-lg text-xs text-slate-100 placeholder:text-slate-500 focus:outline-none focus:border-brand-500"
            />
          </div>

          <div className="flex items-center justify-end gap-3 pt-3 border-t border-slate-800">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-lg text-xs font-medium text-slate-400 hover:text-white hover:bg-slate-800"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2 rounded-lg text-xs font-semibold bg-brand-600 hover:bg-brand-500 text-white flex items-center gap-1.5 shadow-md shadow-brand-500/20"
            >
              <Save className="w-3.5 h-3.5" /> Save Session
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
