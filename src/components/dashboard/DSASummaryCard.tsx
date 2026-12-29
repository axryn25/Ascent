import React from 'react';
import { useApp } from '../../context/AppContext';
import { Code2, CheckCircle2, Lightbulb, Eye, AlertCircle, ArrowRight } from 'lucide-react';

export const DSASummaryCard: React.FC = () => {
  const { dsaStats, setActiveSection } = useApp();

  const independentRate = dsaStats.total > 0 
    ? Math.round((dsaStats.independent / dsaStats.total) * 100) 
    : 0;

  return (
    <div className="p-5 rounded-xl bg-surface-900 border border-slate-800 flex flex-col justify-between">
      <div>
        <div className="flex items-center justify-between mb-3">
          <div>
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              <Code2 className="w-4 h-4 text-brand-400" />
              DSA Problem-Solving Rigor
            </h3>
            <p className="text-[11px] text-slate-400 mt-0.5">Focusing on true independent derivation vs solution viewing</p>
          </div>
          <button
            onClick={() => setActiveSection('dsa')}
            className="text-xs text-brand-400 hover:text-brand-300 flex items-center gap-1 font-medium"
          >
            Practice Tracker <ArrowRight className="w-3 h-3" />
          </button>
        </div>

        {/* 4 Core Metrics Grid */}
        <div className="grid grid-cols-2 gap-2.5 mt-3">
          <div className="p-3 rounded-lg bg-surface-950 border border-slate-800/80">
            <span className="text-[10px] font-mono uppercase text-slate-400 flex items-center gap-1.5 font-semibold">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
              Independent
            </span>
            <div className="flex items-baseline gap-1.5 mt-1">
              <span className="text-xl font-bold font-mono text-emerald-400">{dsaStats.independent}</span>
              <span className="text-[11px] font-mono text-slate-400">({independentRate}%)</span>
            </div>
          </div>

          <div className="p-3 rounded-lg bg-surface-950 border border-slate-800/80">
            <span className="text-[10px] font-mono uppercase text-slate-400 flex items-center gap-1.5 font-semibold">
              <Lightbulb className="w-3.5 h-3.5 text-amber-400" />
              With Hints
            </span>
            <div className="flex items-baseline gap-1.5 mt-1">
              <span className="text-xl font-bold font-mono text-amber-400">{dsaStats.withHints}</span>
              <span className="text-[11px] font-mono text-slate-400">problems</span>
            </div>
          </div>

          <div className="p-3 rounded-lg bg-surface-950 border border-slate-800/80">
            <span className="text-[10px] font-mono uppercase text-slate-400 flex items-center gap-1.5 font-semibold">
              <Eye className="w-3.5 h-3.5 text-rose-400" />
              Needed Solution
            </span>
            <div className="flex items-baseline gap-1.5 mt-1">
              <span className="text-xl font-bold font-mono text-rose-400">{dsaStats.withSolution}</span>
              <span className="text-[11px] font-mono text-slate-400">problems</span>
            </div>
          </div>

          <div className="p-3 rounded-lg bg-surface-950 border border-slate-800/80">
            <span className="text-[10px] font-mono uppercase text-slate-400 flex items-center gap-1.5 font-semibold">
              <AlertCircle className="w-3.5 h-3.5 text-cyan-400" />
              Needs Revision
            </span>
            <div className="flex items-baseline gap-1.5 mt-1">
              <span className="text-xl font-bold font-mono text-cyan-400">{dsaStats.needsRevision}</span>
              <span className="text-[11px] font-mono text-slate-400">in queue</span>
            </div>
          </div>
        </div>

        {/* Difficulty breakdown */}
        <div className="mt-4 pt-3 border-t border-slate-800/80 flex items-center justify-between text-xs font-mono text-slate-400">
          <span>Difficulty breakdown:</span>
          <div className="flex items-center gap-3">
            <span className="text-emerald-400 font-semibold">{dsaStats.easyCount} Easy</span>
            <span>•</span>
            <span className="text-amber-400 font-semibold">{dsaStats.mediumCount} Med</span>
            <span>•</span>
            <span className="text-rose-400 font-semibold">{dsaStats.hardCount} Hard</span>
          </div>
        </div>
      </div>
    </div>
  );
};
