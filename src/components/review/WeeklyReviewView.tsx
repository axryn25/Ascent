import React, { useState, useMemo } from 'react';
import { useApp } from '../../context/AppContext';
import { 
  FileText, 
  Plus, 
  TrendingUp, 
  Calendar, 
  CheckCircle2, 
  AlertCircle, 
  Clock, 
  Code2, 
  ArrowUpRight, 
  ArrowDownRight,
  Sparkles
} from 'lucide-react';
import { ReviewModal } from './ReviewModal';

export const WeeklyReviewView: React.FC = () => {
  const { weeklyReviews, hoursThisWeek, dsaStats } = useApp();
  const [modalOpen, setModalOpen] = useState(false);

  // Compare latest two reviews
  const comparison = useMemo(() => {
    if (weeklyReviews.length === 0) return null;
    const latest = weeklyReviews[0];
    const prev = weeklyReviews.length > 1 ? weeklyReviews[1] : null;

    const hoursDelta = prev ? Number((latest.hours_studied - prev.hours_studied).toFixed(1)) : 0;
    const problemsDelta = prev ? latest.problems_solved - prev.problems_solved : 0;

    return {
      latest,
      prev,
      hoursDelta,
      problemsDelta
    };
  }, [weeklyReviews]);

  return (
    <div className="space-y-6 max-w-7xl mx-auto pb-12">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-6 rounded-xl bg-surface-900 border border-slate-800">
        <div>
          <div className="flex items-center gap-2">
            <h2 className="text-lg font-bold text-white flex items-center gap-2">
              <FileText className="w-5 h-5 text-brand-400" />
              Weekly Retrospective Reviews & Trajectory
            </h2>
            <span className="text-xs font-mono px-2 py-0.5 rounded bg-brand-500/10 text-brand-300 border border-brand-500/20">
              {weeklyReviews.length} reviews logged
            </span>
          </div>
          <p className="text-xs text-slate-400 mt-1 max-w-2xl leading-relaxed">
            Deliberate weekly retrospectives track velocity over time, document blockers honestly, and set disciplined targets for the upcoming sprint.
          </p>
        </div>

        <button
          onClick={() => setModalOpen(true)}
          className="px-4 py-2.5 rounded-lg bg-brand-600 hover:bg-brand-500 text-white text-xs font-semibold flex items-center gap-1.5 shadow-md shadow-brand-500/20 transition-all flex-shrink-0"
        >
          <Plus className="w-4 h-4" /> Log Weekly Review
        </button>
      </div>

      {/* Week-over-Week Trajectory Delta Cards */}
      {comparison && comparison.prev && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="p-4 rounded-xl bg-surface-900 border border-slate-800 flex items-center justify-between">
            <div className="space-y-1">
              <span className="text-[10px] font-mono uppercase text-slate-400 font-semibold block">
                Study Hours Delta vs Previous Week
              </span>
              <div className="flex items-baseline gap-2">
                <span className="text-2xl font-bold font-mono text-white">{comparison.latest.hours_studied}h</span>
                <span className="text-xs font-mono text-slate-400">vs {comparison.prev.hours_studied}h prev</span>
              </div>
            </div>
            <div className={`p-2 rounded-lg flex items-center gap-1 font-mono text-xs font-bold ${
              comparison.hoursDelta >= 0 ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' : 'bg-rose-500/10 text-rose-400 border border-rose-500/20'
            }`}>
              {comparison.hoursDelta >= 0 ? <ArrowUpRight className="w-4 h-4" /> : <ArrowDownRight className="w-4 h-4" />}
              {comparison.hoursDelta >= 0 ? `+${comparison.hoursDelta}h` : `${comparison.hoursDelta}h`}
            </div>
          </div>

          <div className="p-4 rounded-xl bg-surface-900 border border-slate-800 flex items-center justify-between">
            <div className="space-y-1">
              <span className="text-[10px] font-mono uppercase text-slate-400 font-semibold block">
                Problems Solved Delta vs Previous Week
              </span>
              <div className="flex items-baseline gap-2">
                <span className="text-2xl font-bold font-mono text-white">{comparison.latest.problems_solved}</span>
                <span className="text-xs font-mono text-slate-400">vs {comparison.prev.problems_solved} prev</span>
              </div>
            </div>
            <div className={`p-2 rounded-lg flex items-center gap-1 font-mono text-xs font-bold ${
              comparison.problemsDelta >= 0 ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' : 'bg-rose-500/10 text-rose-400 border border-rose-500/20'
            }`}>
              {comparison.problemsDelta >= 0 ? <ArrowUpRight className="w-4 h-4" /> : <ArrowDownRight className="w-4 h-4" />}
              {comparison.problemsDelta >= 0 ? `+${comparison.problemsDelta}` : `${comparison.problemsDelta}`}
            </div>
          </div>
        </div>
      )}

      {/* Reviews Timeline List */}
      <div className="space-y-4">
        {weeklyReviews.map(review => (
          <div
            key={review.id}
            className="p-6 rounded-xl bg-surface-900 border border-slate-800 shadow-xl space-y-4"
          >
            {/* Review Header */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-800/80 pb-3">
              <div className="flex items-center gap-2.5">
                <Calendar className="w-4 h-4 text-brand-400" />
                <h3 className="text-sm font-bold text-white font-mono">Week of {review.week_start}</h3>
              </div>

              <div className="flex items-center gap-3 text-xs font-mono">
                <span className="px-2.5 py-1 rounded bg-brand-500/10 text-brand-300 border border-brand-500/20 font-semibold">
                  {review.hours_studied} hours studied
                </span>
                <span className="px-2.5 py-1 rounded bg-surface-950 text-slate-300 border border-slate-800 font-semibold">
                  {review.problems_solved} problems solved
                </span>
              </div>
            </div>

            {/* Skills & Projects Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <span className="text-[11px] font-mono uppercase text-slate-400 block mb-1.5 font-semibold">
                  Skills Improved
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {review.skills_improved.map((s, idx) => (
                    <span key={idx} className="px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-300 border border-emerald-500/20 text-xs font-mono">
                      {s}
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <span className="text-[11px] font-mono uppercase text-slate-400 block mb-1.5 font-semibold">
                  Projects Progressed
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {review.projects_progressed.map((p, idx) => (
                    <span key={idx} className="px-2 py-0.5 rounded bg-indigo-500/10 text-indigo-300 border border-indigo-500/20 text-xs font-mono">
                      {p}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Difficulties & Topics for Revision */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 p-4 rounded-xl bg-surface-950 border border-slate-800/80">
              <div>
                <span className="text-[11px] font-mono uppercase text-amber-400 block mb-1 font-semibold flex items-center gap-1.5">
                  <AlertCircle className="w-3.5 h-3.5" /> Difficulties Encountered
                </span>
                <p className="text-xs text-slate-300 leading-relaxed">
                  {review.difficulties_encountered || 'None noted.'}
                </p>
              </div>

              <div>
                <span className="text-[11px] font-mono uppercase text-cyan-400 block mb-1 font-semibold flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5" /> Topics Needing Revision
                </span>
                <div className="flex flex-wrap gap-1 mt-1">
                  {review.topics_needing_revision.map((t, idx) => (
                    <span key={idx} className="px-2 py-0.5 rounded bg-cyan-500/10 text-cyan-300 border border-cyan-500/20 text-xs font-mono">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Next Week's Commitments */}
            <div>
              <span className="text-[11px] font-mono uppercase text-slate-400 block mb-1.5 font-semibold">
                Goals Committed For Next Week
              </span>
              <ul className="space-y-1 text-xs text-slate-300 list-disc list-inside">
                {review.goals_next_week.map((g, idx) => (
                  <li key={idx} className="leading-snug">{g}</li>
                ))}
              </ul>
            </div>

            {/* Reflections */}
            {review.reflections && (
              <div className="p-3 rounded-lg bg-surface-950/60 border border-slate-800/60 italic text-xs text-slate-400 border-l-2 border-l-brand-500">
                "{review.reflections}"
              </div>
            )}
          </div>
        ))}
      </div>

      <ReviewModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
      />
    </div>
  );
};
