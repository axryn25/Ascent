import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { 
  ResponsiveContainer, 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  Tooltip, 
  PieChart, 
  Pie, 
  Cell, 
  AreaChart, 
  Area,
  Legend
} from 'recharts';
import { BarChart3, PieChart as PieIcon, LineChart as LineIcon, Activity } from 'lucide-react';

export const AnalyticsCharts: React.FC = () => {
  const { studySessions, skills, settings } = useApp();
  const [activeChartTab, setActiveChartTab] = useState<'weekly' | 'subjects' | 'skills' | 'activity'>('weekly');

  // 1. Weekly study hours data (Last 7 days)
  const last7DaysData = React.useMemo(() => {
    const days: { day: string; date: string; hours: number; target: number }[] = [];
    const today = new Date();
    
    for (let i = 6; i >= 0; i--) {
      const d = new Date();
      d.setDate(today.getDate() - i);
      const dateStr = d.toISOString().split('T')[0];
      const dayName = d.toLocaleDateString('en-US', { weekday: 'short' });

      const dayMins = studySessions
        .filter(s => s.date === dateStr)
        .reduce((sum, s) => sum + s.duration_minutes, 0);

      days.push({
        day: dayName,
        date: dateStr,
        hours: Number((dayMins / 60).toFixed(1)),
        target: Number((settings.weekly_target_hours / 7).toFixed(1))
      });
    }
    return days;
  }, [studySessions, settings.weekly_target_hours]);

  // 2. Time allocation by subject
  const subjectAllocationData = React.useMemo(() => {
    const map: Record<string, number> = {};
    studySessions.forEach(s => {
      map[s.subject] = (map[s.subject] || 0) + s.duration_minutes;
    });

    const colors: Record<string, string> = {
      'DSA': '#6366f1',
      'Java': '#3b82f6',
      'SQL/DBMS': '#06b6d4',
      'Projects & Revision': '#10b981',
      'Backend Engineering': '#8b5cf6',
      'Cloud & DevOps': '#f59e0b',
      'Applied AI': '#ec4899',
      'FDE & Systems': '#f97316'
    };

    return Object.entries(map).map(([subject, mins]) => ({
      name: subject,
      value: Number((mins / 60).toFixed(1)),
      color: colors[subject] || '#94a3b8'
    }));
  }, [studySessions]);

  // 3. Skill progression by phase
  const skillProgressionData = React.useMemo(() => {
    const phases = ['phase-1', 'phase-2', 'phase-3', 'phase-4', 'phase-5'];
    const phaseLabels: Record<string, string> = {
      'phase-1': 'Phase 1: Core SWE',
      'phase-2': 'Phase 2: Backend',
      'phase-3': 'Phase 3: Cloud',
      'phase-4': 'Phase 4: AI Eng',
      'phase-5': 'Phase 5: FDE'
    };

    return phases.map(p => {
      const pSkills = skills.filter(s => s.phase_id === p);
      const completed = pSkills.filter(s => s.learning_status === 'Completed').length;
      const inProgress = pSkills.filter(s => s.learning_status === 'Learning' || s.learning_status === 'Practising').length;
      const total = pSkills.length;
      const percent = total > 0 ? Math.round((completed / total) * 100) : 0;

      return {
        phase: phaseLabels[p] || p,
        completed,
        inProgress,
        total,
        completionRate: percent
      };
    });
  }, [skills]);

  // 4. Learning Activity over time (cumulative hours by day of last 14 days)
  const activityTimelineData = React.useMemo(() => {
    const result: { date: string; mins: number }[] = [];
    const today = new Date();
    for (let i = 13; i >= 0; i--) {
      const d = new Date();
      d.setDate(today.getDate() - i);
      const dateStr = d.toISOString().split('T')[0];
      const displayDate = d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
      const dayMins = studySessions
        .filter(s => s.date === dateStr)
        .reduce((sum, s) => sum + s.duration_minutes, 0);

      result.push({
        date: displayDate,
        mins: dayMins
      });
    }
    return result;
  }, [studySessions]);

  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-bg-secondary border border-slate-800 p-2.5 rounded-lg shadow-xl text-xs font-mono">
          <p className="font-bold text-slate-200 mb-1">{label}</p>
          {payload.map((entry: any, index: number) => (
            <p key={`item-${index}`} style={{ color: entry.color || entry.fill }}>
              {entry.name}: {entry.value} {entry.name.toLowerCase().includes('rate') ? '%' : entry.name.toLowerCase().includes('min') ? 'mins' : 'hrs'}
            </p>
          ))}
        </div>
      );
    }
    return null;
  };

  return (
    <div className="p-5 rounded-2xl bg-bg-card border border-slate-800 space-y-4">
      {/* Header and Chart Switcher */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-800/80 pb-3">
        <div>
          <h3 className="text-sm font-bold text-text-primary flex items-center gap-2">
            <Activity className="w-4 h-4 text-accent-muted" />
            Learning Analytics
          </h3>
          <p className="text-[11px] text-text-secondary mt-0.5">Visualized velocity, subject balance, and curriculum progress</p>
        </div>

        {/* Chart View Tabs */}
        <div className="flex items-center gap-1 bg-bg-secondary p-1 rounded-lg border border-slate-800 self-start sm:self-auto">
          <button
            onClick={() => setActiveChartTab('weekly')}
            className={`px-2.5 py-1 rounded text-xs font-medium transition-all ${
              activeChartTab === 'weekly' ? 'bg-accent-muted text-bg-main shadow-sm' : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            Weekly Hours
          </button>
          <button
            onClick={() => setActiveChartTab('subjects')}
            className={`px-2.5 py-1 rounded text-xs font-medium transition-all ${
              activeChartTab === 'subjects' ? 'bg-accent-muted text-bg-main shadow-sm' : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            Subject Mix
          </button>
          <button
            onClick={() => setActiveChartTab('skills')}
            className={`px-2.5 py-1 rounded text-xs font-medium transition-all ${
              activeChartTab === 'skills' ? 'bg-accent-muted text-bg-main shadow-sm' : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            Phase Completion
          </button>
          <button
            onClick={() => setActiveChartTab('activity')}
            className={`px-2.5 py-1 rounded text-xs font-medium transition-all ${
              activeChartTab === 'activity' ? 'bg-accent-muted text-bg-main shadow-sm' : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            14-Day Activity
          </button>
        </div>
      </div>

      {/* Chart Canvas */}
      <div className="h-64 w-full pt-2">
        {activeChartTab === 'weekly' && (
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={last7DaysData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
              <XAxis dataKey="day" stroke="#64748b" fontSize={11} tickLine={false} />
              <YAxis stroke="#64748b" fontSize={11} tickLine={false} />
              <Tooltip content={<CustomTooltip />} />
              <Bar dataKey="hours" name="Studied Hours" fill="#6366f1" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        )}

        {activeChartTab === 'subjects' && (
          <div className="flex flex-col sm:flex-row items-center justify-between h-full">
            <div className="w-full sm:w-1/2 h-full">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={subjectAllocationData}
                    dataKey="value"
                    nameKey="name"
                    cx="50%"
                    cy="50%"
                    innerRadius={50}
                    outerRadius={80}
                    paddingAngle={3}
                  >
                    {subjectAllocationData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip content={<CustomTooltip />} />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="w-full sm:w-1/2 grid grid-cols-2 gap-2 text-xs font-mono p-2">
              {subjectAllocationData.map((item, idx) => (
                <div key={idx} className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full flex-shrink-0" style={{ backgroundColor: item.color }} />
                  <span className="text-slate-300 truncate">{item.name}</span>
                  <span className="text-slate-400 ml-auto font-semibold">{item.value}h</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeChartTab === 'skills' && (
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={skillProgressionData} layout="vertical" margin={{ top: 5, right: 20, left: 20, bottom: 5 }}>
              <XAxis type="number" stroke="#64748b" fontSize={11} domain={[0, 100]} unit="%" />
              <YAxis dataKey="phase" type="category" stroke="#64748b" fontSize={11} tickLine={false} width={110} />
              <Tooltip content={<CustomTooltip />} />
              <Bar dataKey="completionRate" name="Completion Rate (%)" fill="#3b82f6" radius={[0, 4, 4, 0]} />
            </BarChart>
          </ResponsiveContainer>
        )}

        {activeChartTab === 'activity' && (
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={activityTimelineData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
              <defs>
                <linearGradient id="activityGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#10b981" stopOpacity={0.4}/>
                  <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <XAxis dataKey="date" stroke="#64748b" fontSize={11} tickLine={false} />
              <YAxis stroke="#64748b" fontSize={11} tickLine={false} />
              <Tooltip content={<CustomTooltip />} />
              <Area type="monotone" dataKey="mins" name="Study Time" stroke="#10b981" strokeWidth={2} fillOpacity={1} fill="url(#activityGradient)" />
            </AreaChart>
          </ResponsiveContainer>
        )}
      </div>
    </div>
  );
};
