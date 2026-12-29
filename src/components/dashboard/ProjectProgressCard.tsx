import React from 'react';
import { useApp } from '../../context/AppContext';
import { FolderGit2, CheckCircle2, Clock, ExternalLink, ArrowRight } from 'lucide-react';

export const ProjectProgressCard: React.FC = () => {
  const { projects, setActiveSection } = useApp();

  return (
    <div className="p-5 rounded-xl bg-surface-900 border border-slate-800 flex flex-col justify-between">
      <div>
        <div className="flex items-center justify-between mb-3">
          <div>
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              <FolderGit2 className="w-4 h-4 text-brand-400" />
              Project Portfolio Velocity
            </h3>
            <p className="text-[11px] text-slate-400 mt-0.5">Proof-of-work demonstrating independent capability</p>
          </div>
          <button
            onClick={() => setActiveSection('projects')}
            className="text-xs text-brand-400 hover:text-brand-300 flex items-center gap-1 font-medium"
          >
            All Projects <ArrowRight className="w-3 h-3" />
          </button>
        </div>

        <div className="space-y-3 mt-3">
          {projects.slice(0, 3).map(proj => {
            const completedMilestones = proj.milestones.filter(m => m.completed).length;
            const totalMilestones = proj.milestones.length;
            const percent = totalMilestones > 0 ? Math.round((completedMilestones / totalMilestones) * 100) : 0;

            let statusColor = 'bg-amber-500/10 text-amber-300 border-amber-500/20';
            if (proj.status === 'MVP Complete' || proj.status === 'Production') {
              statusColor = 'bg-emerald-500/10 text-emerald-300 border-emerald-500/20';
            }

            return (
              <div 
                key={proj.id}
                onClick={() => setActiveSection('projects')}
                className="p-3 rounded-lg bg-surface-950 border border-slate-800/80 hover:border-slate-700 cursor-pointer transition-all space-y-2"
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <h4 className="text-xs font-bold text-slate-200 truncate">{proj.title}</h4>
                    <p className="text-[11px] text-slate-400 truncate mt-0.5">{proj.description}</p>
                  </div>
                  <span className={`text-[10px] font-mono px-2 py-0.5 rounded border font-semibold flex-shrink-0 ${statusColor}`}>
                    {proj.status}
                  </span>
                </div>

                {/* Progress bar */}
                <div>
                  <div className="flex items-center justify-between text-[10px] font-mono text-slate-400 mb-1">
                    <span>Milestones</span>
                    <span>{completedMilestones} / {totalMilestones} ({percent}%)</span>
                  </div>
                  <div className="w-full bg-slate-800 rounded-full h-1.5 overflow-hidden">
                    <div 
                      className="bg-brand-500 h-full rounded-full transition-all duration-300"
                      style={{ width: `${percent}%` }}
                    />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
