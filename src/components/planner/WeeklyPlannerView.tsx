import React, { useState, useMemo } from 'react';
import { useApp } from '../../context/AppContext';
import { StudySession, StudySubject } from '../../types';
import { 
  CalendarCheck, 
  Plus, 
  Clock, 
  Trash2, 
  CheckCircle2, 
  Circle, 
  TrendingUp, 
  Calendar, 
  Settings,
  Sparkles,
  BarChart2
} from 'lucide-react';
import { SessionModal } from './SessionModal';

export const WeeklyPlannerView: React.FC = () => {
  const { 
    studySessions, 
    weeklyGoals, 
    toggleGoal, 
    addGoal, 
    deleteGoal, 
    deleteStudySession,
    settings, 
    hoursThisWeek,
    setActiveSection
  } = useApp();

  const [modalOpen, setModalOpen] = useState(false);
  const [newGoalText, setNewGoalText] = useState('');
  const [newGoalCategory, setNewGoalCategory] = useState<StudySubject>('DSA');

  // Calculate this week's hours per subject
  const now = new Date();
  const day = now.getDay();
  const diff = now.getDate() - day + (day === 0 ? -6 : 1);
  const monday = new Date(now.setDate(diff));
  monday.setHours(0, 0, 0, 0);

  const thisWeekSessions = useMemo(() => {
    return studySessions.filter(s => new Date(s.date) >= monday);
  }, [studySessions, monday]);

  const subjectActuals = useMemo(() => {
    const map: Record<string, number> = {
      'DSA': 0,
      'Java': 0,
      'SQL/DBMS': 0,
      'Projects & Revision': 0
    };

    thisWeekSessions.forEach(s => {
      if (s.subject === 'DSA') map['DSA'] += s.duration_minutes;
      else if (s.subject === 'Java') map['Java'] += s.duration_minutes;
      else if (s.subject === 'SQL/DBMS') map['SQL/DBMS'] += s.duration_minutes;
      else map['Projects & Revision'] += s.duration_minutes;
    });

    return {
      dsa: Number((map['DSA'] / 60).toFixed(1)),
      java: Number((map['Java'] / 60).toFixed(1)),
      sql: Number((map['SQL/DBMS'] / 60).toFixed(1)),
      projects: Number((map['Projects & Revision'] / 60).toFixed(1))
    };
  }, [thisWeekSessions]);

  const handleAddGoal = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newGoalText.trim()) return;
    addGoal(newGoalText.trim(), newGoalCategory);
    setNewGoalText('');
  };

  const plannedAllocations = [
    { name: 'DSA', target: settings.subject_allocation.dsa, actual: subjectActuals.dsa, color: 'bg-indigo-500' },
    { name: 'Java Programming', target: settings.subject_allocation.java, actual: subjectActuals.java, color: 'bg-blue-500' },
    { name: 'SQL and DBMS', target: settings.subject_allocation.sql, actual: subjectActuals.sql, color: 'bg-cyan-500' },
    { name: 'Projects & Revision', target: settings.subject_allocation.projects, actual: subjectActuals.projects, color: 'bg-emerald-500' }
  ];

  const totalWeeklyPercent = Math.min(100, Math.round((hoursThisWeek / settings.weekly_target_hours) * 100));

  return (
    <div className="space-y-6 max-w-7xl mx-auto pb-12">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-6 rounded-xl bg-surface-900 border border-slate-800">
        <div>
          <div className="flex items-center gap-2">
            <h2 className="text-lg font-bold text-white flex items-center gap-2">
              <CalendarCheck className="w-5 h-5 text-brand-400" />
              Weekly Study Planner & Time Allocation
            </h2>
            <span className="text-xs font-mono px-2 py-0.5 rounded bg-brand-500/10 text-brand-300 border border-brand-500/20">
              {settings.weekly_target_hours}h target
            </span>
          </div>
          <p className="text-xs text-slate-400 mt-1 max-w-2xl leading-relaxed">
            Honest, compassionate progress tracking. Missed hours are not punished; balance is restored through consistent weekly iteration.
          </p>
        </div>

        <div className="flex items-center gap-2.5 flex-shrink-0">
          <button
            onClick={() => setActiveSection('settings')}
            className="p-2 rounded-lg bg-surface-950 border border-slate-800 text-slate-400 hover:text-white"
            title="Adjust Targets in Settings"
          >
            <Settings className="w-4 h-4" />
          </button>
          <button
            onClick={() => setModalOpen(true)}
            className="px-4 py-2.5 rounded-lg bg-brand-600 hover:bg-brand-500 text-white text-xs font-semibold flex items-center gap-1.5 shadow-md shadow-brand-500/20 transition-all"
          >
            <Plus className="w-4 h-4" /> Log Session
          </button>
        </div>
      </div>

      {/* Target vs Actual Progress Overview */}
      <div className="p-6 rounded-xl bg-surface-900 border border-slate-800 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <span className="text-xs font-mono font-bold uppercase text-slate-400">Weekly Target Progress</span>
            <div className="flex items-baseline gap-2 mt-1">
              <span className="text-3xl font-bold font-mono text-white">{hoursThisWeek}h</span>
              <span className="text-sm font-mono text-slate-400">/ {settings.weekly_target_hours}h planned</span>
              <span className="text-xs font-mono text-brand-400 font-semibold ml-2">({totalWeeklyPercent}%)</span>
            </div>
          </div>
          <p className="text-xs text-slate-400 max-w-md">
            {hoursThisWeek >= settings.weekly_target_hours 
              ? '🎉 Outstanding work! You have reached your target for the week.'
              : `${(settings.weekly_target_hours - hoursThisWeek).toFixed(1)} hours remaining to reach this week's target.`}
          </p>
        </div>

        <div className="w-full bg-slate-800 rounded-full h-2.5 overflow-hidden">
          <div
            className="bg-gradient-to-r from-brand-600 to-indigo-400 h-full rounded-full transition-all duration-500"
            style={{ width: `${totalWeeklyPercent}%` }}
          />
        </div>

        {/* 4 Planned Subject Allocations */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 pt-2">
          {plannedAllocations.map(alloc => {
            const percent = alloc.target > 0 ? Math.min(100, Math.round((alloc.actual / alloc.target) * 100)) : 0;
            return (
              <div key={alloc.name} className="p-3.5 rounded-lg bg-surface-950 border border-slate-800/80 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-slate-200">{alloc.name}</span>
                  <span className="text-xs font-mono text-slate-400">
                    <strong className="text-white">{alloc.actual}h</strong> / {alloc.target}h
                  </span>
                </div>
                <div className="w-full bg-slate-800 rounded-full h-1.5 overflow-hidden">
                  <div
                    className={`${alloc.color} h-full rounded-full transition-all duration-300`}
                    style={{ width: `${percent}%` }}
                  />
                </div>
                <div className="flex items-center justify-between text-[10px] font-mono text-slate-500">
                  <span>{percent}% completed</span>
                  <span>{Math.max(0, alloc.target - alloc.actual).toFixed(1)}h left</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Grid: Weekly Goals Checklist & Study Sessions History */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Weekly Goals Checklist */}
        <div className="p-5 rounded-xl bg-surface-900 border border-slate-800 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-3">
              <div>
                <h3 className="text-sm font-bold text-white flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  Weekly Key Goals
                </h3>
                <p className="text-[11px] text-slate-400 mt-0.5">High-impact objectives to achieve by Sunday</p>
              </div>
              <span className="text-xs font-mono px-2 py-0.5 rounded bg-surface-950 text-slate-400 border border-slate-800">
                {weeklyGoals.filter(g => g.completed).length} / {weeklyGoals.length} done
              </span>
            </div>

            <div className="space-y-2.5 max-h-72 overflow-y-auto pr-1">
              {weeklyGoals.length === 0 ? (
                <p className="text-xs text-slate-500 py-6 text-center italic">No goals added for this week yet.</p>
              ) : (
                weeklyGoals.map(goal => (
                  <div
                    key={goal.id}
                    className={`p-3 rounded-lg border flex items-center justify-between gap-3 transition-all ${
                      goal.completed
                        ? 'bg-surface-950/40 border-slate-800/40 text-slate-400'
                        : 'bg-surface-950 border-slate-800 hover:border-slate-700 text-slate-200'
                    }`}
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <button
                        type="button"
                        onClick={() => toggleGoal(goal.id)}
                        className="text-slate-400 hover:text-emerald-400 transition-colors flex-shrink-0"
                      >
                        {goal.completed ? (
                          <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                        ) : (
                          <Circle className="w-4 h-4" />
                        )}
                      </button>
                      <div className="min-w-0">
                        <span className={`text-xs ${goal.completed ? 'line-through text-slate-500' : 'text-slate-200'}`}>
                          {goal.text}
                        </span>
                        <span className="text-[10px] font-mono text-slate-500 block">{goal.category}</span>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => deleteGoal(goal.id)}
                      className="p-1 rounded text-slate-500 hover:text-rose-400 flex-shrink-0"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ))
              )}
            </div>
          </div>

          {/* Add Goal Input */}
          <form onSubmit={handleAddGoal} className="mt-4 pt-3 border-t border-slate-800/80 flex items-center gap-2">
            <input
              type="text"
              value={newGoalText}
              onChange={e => setNewGoalText(e.target.value)}
              placeholder="Add goal for this week..."
              className="flex-1 px-3 py-1.5 bg-surface-950 border border-slate-800 rounded-lg text-xs text-slate-100 placeholder:text-slate-500 focus:outline-none focus:border-brand-500"
            />
            <select
              value={newGoalCategory}
              onChange={e => setNewGoalCategory(e.target.value as StudySubject)}
              className="px-2 py-1.5 bg-surface-950 border border-slate-800 rounded-lg text-xs text-slate-300 focus:outline-none focus:border-brand-500 font-mono"
            >
              <option value="DSA">DSA</option>
              <option value="Java">Java</option>
              <option value="SQL/DBMS">SQL</option>
              <option value="Projects & Revision">Projects</option>
            </select>
            <button
              type="submit"
              className="p-1.5 rounded-lg bg-brand-600 hover:bg-brand-500 text-white transition-colors"
            >
              <Plus className="w-4 h-4" />
            </button>
          </form>
        </div>

        {/* Study Sessions Log History */}
        <div className="p-5 rounded-xl bg-surface-900 border border-slate-800 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-3">
              <div>
                <h3 className="text-sm font-bold text-white flex items-center gap-2">
                  <Clock className="w-4 h-4 text-brand-400" />
                  Recent Study Sessions
                </h3>
                <p className="text-[11px] text-slate-400 mt-0.5">Recorded focus blocks & learning entries</p>
              </div>
              <span className="text-xs font-mono text-slate-400">
                {studySessions.length} total sessions
              </span>
            </div>

            <div className="space-y-2 max-h-80 overflow-y-auto pr-1">
              {studySessions.length === 0 ? (
                <p className="text-xs text-slate-500 py-6 text-center italic">No sessions logged yet.</p>
              ) : (
                studySessions.slice(0, 10).map(sess => (
                  <div
                    key={sess.id}
                    className="p-3 rounded-lg bg-surface-950 border border-slate-800/80 flex items-start justify-between gap-3"
                  >
                    <div className="space-y-0.5 min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-bold text-slate-200">{sess.subject}</span>
                        <span className="text-xs font-mono font-semibold text-brand-400">
                          {sess.duration_minutes}m ({((sess.duration_minutes) / 60).toFixed(1)}h)
                        </span>
                        <span className="text-[10px] font-mono text-slate-500">{sess.date}</span>
                      </div>
                      <p className="text-[11px] text-slate-400 line-clamp-2">{sess.notes || 'No notes logged.'}</p>
                    </div>

                    <button
                      type="button"
                      onClick={() => deleteStudySession(sess.id)}
                      className="text-slate-500 hover:text-rose-400 p-1 rounded"
                      title="Delete session"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </div>

      <SessionModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
      />
    </div>
  );
};
