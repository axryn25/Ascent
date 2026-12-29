import React, { useState, useEffect } from 'react';
import { useApp } from '../../context/AppContext';
import { DSAProblem, PlatformType, DSADifficulty } from '../../types';
import { X, Save, Code2, AlertTriangle, CheckCircle2, Clock } from 'lucide-react';

interface ProblemModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialProblem?: DSAProblem | null;
}

export const ProblemModal: React.FC<ProblemModalProps> = ({ isOpen, onClose, initialProblem }) => {
  const { addDSAProblem, updateDSAProblem } = useApp();

  const [formData, setFormData] = useState<Omit<DSAProblem, 'id'>>({
    problem_name: '',
    platform: 'LeetCode',
    problem_url: '',
    topic: 'Arrays and strings',
    difficulty: 'Medium',
    date_attempted: new Date().toISOString().split('T')[0],
    solved_independently: true,
    needed_hints: false,
    needed_solution: false,
    time_taken: 25,
    time_complexity: 'O(N)',
    space_complexity: 'O(1)',
    personal_notes: '',
    revision_date: '',
    needs_revision: false
  });

  useEffect(() => {
    if (initialProblem) {
      setFormData({
        problem_name: initialProblem.problem_name,
        platform: initialProblem.platform,
        problem_url: initialProblem.problem_url,
        topic: initialProblem.topic,
        difficulty: initialProblem.difficulty,
        date_attempted: initialProblem.date_attempted,
        solved_independently: initialProblem.solved_independently,
        needed_hints: initialProblem.needed_hints,
        needed_solution: initialProblem.needed_solution,
        time_taken: initialProblem.time_taken,
        time_complexity: initialProblem.time_complexity,
        space_complexity: initialProblem.space_complexity,
        personal_notes: initialProblem.personal_notes,
        revision_date: initialProblem.revision_date || '',
        needs_revision: initialProblem.needs_revision
      });
    } else {
      setFormData({
        problem_name: '',
        platform: 'LeetCode',
        problem_url: '',
        topic: 'Arrays and strings',
        difficulty: 'Medium',
        date_attempted: new Date().toISOString().split('T')[0],
        solved_independently: true,
        needed_hints: false,
        needed_solution: false,
        time_taken: 25,
        time_complexity: 'O(N)',
        space_complexity: 'O(1)',
        personal_notes: '',
        revision_date: '',
        needs_revision: false
      });
    }
  }, [initialProblem, isOpen]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.problem_name.trim()) return;

    if (initialProblem) {
      updateDSAProblem(initialProblem.id, formData);
    } else {
      addDSAProblem(formData);
    }
    onClose();
  };

  const platforms: PlatformType[] = ['LeetCode', 'Codeforces', 'HackerRank', 'GeeksforGeeks', 'NeetCode', 'Custom'];
  const difficulties: DSADifficulty[] = ['Easy', 'Medium', 'Hard'];
  const topics = [
    'Arrays and strings',
    'Two pointers',
    'Sliding window',
    'Stacks and queues',
    'Linked lists',
    'Hash tables',
    'Trees and BSTs',
    'Heaps and priority queues',
    'Graphs',
    'Recursion and backtracking',
    'Greedy algorithms',
    'Dynamic programming',
    'Disjoint Set Union',
    'Shortest path algorithms',
    'Bit manipulation'
  ];

  return (
    <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-surface-900 border border-slate-800 rounded-xl max-w-xl w-full shadow-2xl overflow-hidden my-8 animate-scale-in">
        {/* Header */}
        <div className="px-6 py-4 border-b border-slate-800 flex items-center justify-between bg-surface-950/40">
          <div className="flex items-center gap-2">
            <Code2 className="w-5 h-5 text-brand-400" />
            <h3 className="text-base font-bold text-white">
              {initialProblem ? 'Edit DSA Problem Record' : 'Log Solved DSA Problem'}
            </h3>
          </div>
          <button 
            onClick={onClose}
            className="text-slate-400 hover:text-white p-1 rounded-md hover:bg-slate-800"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="p-6 space-y-4 max-h-[75vh] overflow-y-auto">
          {/* Name & URL */}
          <div className="space-y-3">
            <div>
              <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1 font-mono">
                Problem Name *
              </label>
              <input
                type="text"
                required
                value={formData.problem_name}
                onChange={e => setFormData({ ...formData, problem_name: e.target.value })}
                placeholder="e.g. Trapping Rain Water"
                className="w-full px-3.5 py-2 bg-surface-950 border border-slate-800 rounded-lg text-xs text-slate-100 focus:outline-none focus:border-brand-500"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1 font-mono">
                Problem URL
              </label>
              <input
                type="url"
                value={formData.problem_url}
                onChange={e => setFormData({ ...formData, problem_url: e.target.value })}
                placeholder="https://leetcode.com/problems/..."
                className="w-full px-3.5 py-2 bg-surface-950 border border-slate-800 rounded-lg text-xs text-slate-100 focus:outline-none focus:border-brand-500 font-mono"
              />
            </div>
          </div>

          {/* Platform, Topic & Difficulty */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div>
              <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1 font-mono">
                Platform
              </label>
              <select
                value={formData.platform}
                onChange={e => setFormData({ ...formData, platform: e.target.value as PlatformType })}
                className="w-full px-3 py-2 bg-surface-950 border border-slate-800 rounded-lg text-xs text-slate-100 focus:outline-none focus:border-brand-500"
              >
                {platforms.map(p => (
                  <option key={p} value={p}>{p}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1 font-mono">
                Topic
              </label>
              <select
                value={formData.topic}
                onChange={e => setFormData({ ...formData, topic: e.target.value })}
                className="w-full px-3 py-2 bg-surface-950 border border-slate-800 rounded-lg text-xs text-slate-100 focus:outline-none focus:border-brand-500"
              >
                {topics.map(t => (
                  <option key={t} value={t}>{t}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1 font-mono">
                Difficulty
              </label>
              <select
                value={formData.difficulty}
                onChange={e => setFormData({ ...formData, difficulty: e.target.value as DSADifficulty })}
                className="w-full px-3 py-2 bg-surface-950 border border-slate-800 rounded-lg text-xs text-slate-100 focus:outline-none focus:border-brand-500"
              >
                {difficulties.map(d => (
                  <option key={d} value={d}>{d}</option>
                ))}
              </select>
            </div>
          </div>

          {/* CRITICAL: Independence vs Hint vs Solution Integrity Check */}
          <div className="p-4 rounded-xl bg-surface-950 border border-slate-800 space-y-3">
            <span className="text-xs font-bold uppercase tracking-wider text-brand-300 font-mono block">
              Derivation Honesty & Solved Status
            </span>
            <p className="text-[11px] text-slate-400">
              Crucial: Viewing a solution does NOT count as independently solving a problem.
            </p>

            <div className="space-y-2 pt-1">
              {/* Solved Independently */}
              <label className="flex items-center gap-2.5 cursor-pointer">
                <input
                  type="checkbox"
                  checked={formData.solved_independently}
                  onChange={e => {
                    const checked = e.target.checked;
                    setFormData({
                      ...formData,
                      solved_independently: checked,
                      needed_solution: checked ? false : formData.needed_solution,
                      needed_hints: checked ? false : formData.needed_hints
                    });
                  }}
                  className="rounded border-slate-700 text-brand-600 focus:ring-brand-500 bg-surface-900 w-4 h-4"
                />
                <span className="text-xs font-medium text-slate-200">
                  Solved 100% independently (No hints, no solution viewed)
                </span>
              </label>

              {/* Needed Hints */}
              <label className="flex items-center gap-2.5 cursor-pointer">
                <input
                  type="checkbox"
                  checked={formData.needed_hints}
                  onChange={e => {
                    const checked = e.target.checked;
                    setFormData({
                      ...formData,
                      needed_hints: checked,
                      solved_independently: checked ? false : formData.solved_independently
                    });
                  }}
                  className="rounded border-slate-700 text-amber-500 focus:ring-amber-500 bg-surface-900 w-4 h-4"
                />
                <span className="text-xs font-medium text-slate-300">
                  Needed algorithmic hint or discussion conceptual nudge
                </span>
              </label>

              {/* Needed Solution */}
              <label className="flex items-center gap-2.5 cursor-pointer">
                <input
                  type="checkbox"
                  checked={formData.needed_solution}
                  onChange={e => {
                    const checked = e.target.checked;
                    setFormData({
                      ...formData,
                      needed_solution: checked,
                      solved_independently: checked ? false : formData.solved_independently,
                      needs_revision: checked ? true : formData.needs_revision
                    });
                  }}
                  className="rounded border-slate-700 text-rose-500 focus:ring-rose-500 bg-surface-900 w-4 h-4"
                />
                <span className="text-xs font-medium text-rose-300">
                  Needed to read full editorial / code solution (Auto-queues for revision)
                </span>
              </label>
            </div>
          </div>

          {/* Time Taken & Complexities */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div>
              <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1 font-mono">
                Time Taken (mins)
              </label>
              <input
                type="number"
                min="1"
                value={formData.time_taken}
                onChange={e => setFormData({ ...formData, time_taken: parseInt(e.target.value) || 0 })}
                className="w-full px-3 py-2 bg-surface-950 border border-slate-800 rounded-lg text-xs text-slate-100 focus:outline-none focus:border-brand-500 font-mono"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1 font-mono">
                Time Complexity
              </label>
              <input
                type="text"
                value={formData.time_complexity}
                onChange={e => setFormData({ ...formData, time_complexity: e.target.value })}
                placeholder="O(N log N)"
                className="w-full px-3 py-2 bg-surface-950 border border-slate-800 rounded-lg text-xs text-slate-100 focus:outline-none focus:border-brand-500 font-mono"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1 font-mono">
                Space Complexity
              </label>
              <input
                type="text"
                value={formData.space_complexity}
                onChange={e => setFormData({ ...formData, space_complexity: e.target.value })}
                placeholder="O(N)"
                className="w-full px-3 py-2 bg-surface-950 border border-slate-800 rounded-lg text-xs text-slate-100 focus:outline-none focus:border-brand-500 font-mono"
              />
            </div>
          </div>

          {/* Revision Queue Toggle & Date */}
          <div className="p-3.5 rounded-lg bg-surface-950 border border-slate-800/80 flex items-center justify-between gap-4">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={formData.needs_revision}
                onChange={e => setFormData({ ...formData, needs_revision: e.target.checked })}
                className="rounded border-slate-700 text-cyan-500 focus:ring-cyan-500 bg-surface-900 w-4 h-4"
              />
              <div>
                <span className="text-xs font-semibold text-slate-200 block">Needs Revision Queue</span>
                <span className="text-[10px] text-slate-400">Flag to revisit without looking at previous notes</span>
              </div>
            </label>

            {formData.needs_revision && (
              <input
                type="date"
                value={formData.revision_date || ''}
                onChange={e => setFormData({ ...formData, revision_date: e.target.value })}
                className="px-2.5 py-1 bg-surface-900 border border-slate-700 rounded text-xs text-slate-200 font-mono"
                title="Target revision date"
              />
            )}
          </div>

          {/* Personal Notes */}
          <div>
            <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1 font-mono">
              Personal Takeaways & Algorithmic Invariants
            </label>
            <textarea
              rows={3}
              value={formData.personal_notes}
              onChange={e => setFormData({ ...formData, personal_notes: e.target.value })}
              placeholder="What invariant did you maintain? What edge case broke your first attempt (e.g., negative numbers, empty arrays, duplicate values)?"
              className="w-full px-3.5 py-2.5 bg-surface-950 border border-slate-800 rounded-lg text-xs text-slate-100 placeholder:text-slate-500 focus:outline-none focus:border-brand-500"
            />
          </div>

          {/* Actions */}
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
              <Save className="w-3.5 h-3.5" /> Save Problem
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
