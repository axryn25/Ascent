import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { WeeklyReview } from '../../types';
import { X, Save, FileText, Plus, Trash2 } from 'lucide-react';

interface ReviewModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ReviewModal: React.FC<ReviewModalProps> = ({ isOpen, onClose }) => {
  const { addWeeklyReview, hoursThisWeek, dsaStats, projects } = useApp();

  const [weekStart, setWeekStart] = useState(() => {
    const d = new Date();
    const day = d.getDay();
    const diff = d.getDate() - day + (day === 0 ? -6 : 1);
    const monday = new Date(d.setDate(diff));
    return monday.toISOString().split('T')[0];
  });

  const [hoursStudied, setHoursStudied] = useState<number>(hoursThisWeek || 8);
  const [problemsSolved, setProblemsSolved] = useState<number>(dsaStats.total || 5);
  const [skillImprovedInput, setSkillImprovedInput] = useState('');
  const [skillsImproved, setSkillsImproved] = useState<string[]>(['Collections Framework', 'Spring Boot REST API']);
  const [projectProgressInput, setProjectProgressInput] = useState('');
  const [projectsProgressed, setProjectsProgressed] = useState<string[]>([projects[0]?.title || 'Sentinel']);
  const [difficulties, setDifficulties] = useState('');
  const [revisionTopicInput, setRevisionTopicInput] = useState('');
  const [topicsNeedingRevision, setTopicsNeedingRevision] = useState<string[]>(['Sliding Window minimum substring']);
  const [goalNextWeekInput, setGoalNextWeekInput] = useState('');
  const [goalsNextWeek, setGoalsNextWeek] = useState<string[]>(['Complete 6 medium LeetCode problems', 'Hit 8 hours study target']);
  const [reflections, setReflections] = useState('');

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    addWeeklyReview({
      week_start: weekStart,
      hours_studied: Number(hoursStudied),
      skills_improved: skillsImproved,
      problems_solved: Number(problemsSolved),
      projects_progressed: projectsProgressed,
      difficulties_encountered: difficulties.trim(),
      topics_needing_revision: topicsNeedingRevision,
      goals_next_week: goalsNextWeek,
      reflections: reflections.trim()
    });
    onClose();
  };

  const addTag = (val: string, setter: React.Dispatch<React.SetStateAction<string[]>>, clearInput: () => void) => {
    if (!val.trim()) return;
    setter(prev => [...prev, val.trim()]);
    clearInput();
  };

  const removeTag = (index: number, setter: React.Dispatch<React.SetStateAction<string[]>>) => {
    setter(prev => prev.filter((_, i) => i !== index));
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-surface-900 border border-slate-800 rounded-xl max-w-2xl w-full shadow-2xl overflow-hidden my-8 animate-scale-in">
        <div className="px-6 py-4 border-b border-slate-800 flex items-center justify-between bg-surface-950/40">
          <div className="flex items-center gap-2">
            <FileText className="w-5 h-5 text-brand-400" />
            <h3 className="text-base font-bold text-white">Log Weekly Retrospective Review</h3>
          </div>
          <button 
            onClick={onClose}
            className="text-slate-400 hover:text-white p-1 rounded-md hover:bg-slate-800"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-5 max-h-[75vh] overflow-y-auto">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div>
              <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1 font-mono">
                Week Start Date
              </label>
              <input
                type="date"
                required
                value={weekStart}
                onChange={e => setWeekStart(e.target.value)}
                className="w-full px-3 py-2 bg-surface-950 border border-slate-800 rounded-lg text-xs text-slate-100 focus:outline-none focus:border-brand-500 font-mono"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1 font-mono">
                Hours Studied
              </label>
              <input
                type="number"
                step="0.5"
                min="0"
                value={hoursStudied}
                onChange={e => setHoursStudied(parseFloat(e.target.value) || 0)}
                className="w-full px-3 py-2 bg-surface-950 border border-slate-800 rounded-lg text-xs text-slate-100 focus:outline-none focus:border-brand-500 font-mono"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1 font-mono">
                Problems Solved
              </label>
              <input
                type="number"
                min="0"
                value={problemsSolved}
                onChange={e => setProblemsSolved(parseInt(e.target.value) || 0)}
                className="w-full px-3 py-2 bg-surface-950 border border-slate-800 rounded-lg text-xs text-slate-100 focus:outline-none focus:border-brand-500 font-mono"
              />
            </div>
          </div>

          {/* Skills Improved */}
          <div>
            <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1 font-mono">
              Skills Improved This Week
            </label>
            <div className="flex flex-wrap gap-1.5 mb-2">
              {skillsImproved.map((s, idx) => (
                <span key={idx} className="px-2.5 py-0.5 rounded bg-emerald-500/10 text-emerald-300 border border-emerald-500/20 text-xs font-mono flex items-center gap-1.5">
                  {s}
                  <button type="button" onClick={() => removeTag(idx, setSkillsImproved)} className="hover:text-rose-400">×</button>
                </span>
              ))}
            </div>
            <div className="flex items-center gap-2">
              <input
                type="text"
                value={skillImprovedInput}
                onChange={e => setSkillImprovedInput(e.target.value)}
                onKeyDown={e => { if (e.key === 'Enter') { e.preventDefault(); addTag(skillImprovedInput, setSkillsImproved, () => setSkillImprovedInput('')); } }}
                placeholder="Add improved skill..."
                className="flex-1 px-3 py-1.5 bg-surface-950 border border-slate-800 rounded text-xs text-slate-100 focus:outline-none focus:border-brand-500"
              />
              <button
                type="button"
                onClick={() => addTag(skillImprovedInput, setSkillsImproved, () => setSkillImprovedInput(''))}
                className="px-3 py-1.5 rounded bg-slate-800 hover:bg-slate-700 text-xs font-medium text-slate-200"
              >
                Add
              </button>
            </div>
          </div>

          {/* Difficulties Encountered */}
          <div>
            <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1 font-mono">
              Difficulties & Friction Points Encountered
            </label>
            <textarea
              rows={2}
              value={difficulties}
              onChange={e => setDifficulties(e.target.value)}
              placeholder="What concepts felt unintuitive? Where did debugging take longer than anticipated?"
              className="w-full px-3.5 py-2.5 bg-surface-950 border border-slate-800 rounded-lg text-xs text-slate-100 placeholder:text-slate-500 focus:outline-none focus:border-brand-500"
            />
          </div>

          {/* Topics Needing Revision */}
          <div>
            <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1 font-mono">
              Topics Needing Deliberate Revision
            </label>
            <div className="flex flex-wrap gap-1.5 mb-2">
              {topicsNeedingRevision.map((t, idx) => (
                <span key={idx} className="px-2.5 py-0.5 rounded bg-amber-500/10 text-amber-300 border border-amber-500/20 text-xs font-mono flex items-center gap-1.5">
                  {t}
                  <button type="button" onClick={() => removeTag(idx, setTopicsNeedingRevision)} className="hover:text-rose-400">×</button>
                </span>
              ))}
            </div>
            <div className="flex items-center gap-2">
              <input
                type="text"
                value={revisionTopicInput}
                onChange={e => setRevisionTopicInput(e.target.value)}
                onKeyDown={e => { if (e.key === 'Enter') { e.preventDefault(); addTag(revisionTopicInput, setTopicsNeedingRevision, () => setRevisionTopicInput('')); } }}
                placeholder="Add topic for spaced repetition..."
                className="flex-1 px-3 py-1.5 bg-surface-950 border border-slate-800 rounded text-xs text-slate-100 focus:outline-none focus:border-brand-500"
              />
              <button
                type="button"
                onClick={() => addTag(revisionTopicInput, setTopicsNeedingRevision, () => setRevisionTopicInput(''))}
                className="px-3 py-1.5 rounded bg-slate-800 hover:bg-slate-700 text-xs font-medium text-slate-200"
              >
                Add
              </button>
            </div>
          </div>

          {/* Goals for Next Week */}
          <div>
            <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1 font-mono">
              Target Goals For Next Week
            </label>
            <div className="flex flex-wrap gap-1.5 mb-2">
              {goalsNextWeek.map((g, idx) => (
                <span key={idx} className="px-2.5 py-0.5 rounded bg-brand-500/10 text-brand-300 border border-brand-500/20 text-xs font-mono flex items-center gap-1.5">
                  {g}
                  <button type="button" onClick={() => removeTag(idx, setGoalsNextWeek)} className="hover:text-rose-400">×</button>
                </span>
              ))}
            </div>
            <div className="flex items-center gap-2">
              <input
                type="text"
                value={goalNextWeekInput}
                onChange={e => setGoalNextWeekInput(e.target.value)}
                onKeyDown={e => { if (e.key === 'Enter') { e.preventDefault(); addTag(goalNextWeekInput, setGoalsNextWeek, () => setGoalNextWeekInput('')); } }}
                placeholder="Next week commitment..."
                className="flex-1 px-3 py-1.5 bg-surface-950 border border-slate-800 rounded text-xs text-slate-100 focus:outline-none focus:border-brand-500"
              />
              <button
                type="button"
                onClick={() => addTag(goalNextWeekInput, setGoalsNextWeek, () => setGoalNextWeekInput(''))}
                className="px-3 py-1.5 rounded bg-slate-800 hover:bg-slate-700 text-xs font-medium text-slate-200"
              >
                Add
              </button>
            </div>
          </div>

          {/* Reflections */}
          <div>
            <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1 font-mono">
              Weekly Engineering Reflections
            </label>
            <textarea
              rows={3}
              value={reflections}
              onChange={e => setReflections(e.target.value)}
              placeholder="What went well? How was your focus cadence? What adjustments will improve your velocity?"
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
              <Save className="w-3.5 h-3.5" /> Save Review
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
