import React, { useState, useMemo } from 'react';
import { useApp } from '../../context/AppContext';
import { DSAProblem, DSADifficulty } from '../../types';
import { 
  Code2, 
  Plus, 
  Search, 
  Filter, 
  CheckCircle2, 
  Lightbulb, 
  Eye, 
  AlertCircle, 
  Clock, 
  ExternalLink, 
  Trash2, 
  Edit3, 
  RotateCcw,
  Sparkles,
  BarChart2
} from 'lucide-react';
import { ProblemModal } from './ProblemModal';

export const DSATrackerView: React.FC = () => {
  const { dsaProblems, dsaStats, updateDSAProblem, deleteDSAProblem } = useApp();

  const [modalOpen, setModalOpen] = useState(false);
  const [editingProblem, setEditingProblem] = useState<DSAProblem | null>(null);
  const [activeTab, setActiveTab] = useState<'all' | 'revision' | 'topics'>('all');

  // Filters
  const [search, setSearch] = useState('');
  const [topicFilter, setTopicFilter] = useState('all');
  const [difficultyFilter, setDifficultyFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');

  // All distinct topics
  const topics = useMemo(() => {
    const set = new Set(dsaProblems.map(p => p.topic));
    return Array.from(set).sort();
  }, [dsaProblems]);

  const filteredProblems = useMemo(() => {
    return dsaProblems.filter(prob => {
      const matchesSearch = prob.problem_name.toLowerCase().includes(search.toLowerCase()) ||
        prob.topic.toLowerCase().includes(search.toLowerCase()) ||
        prob.personal_notes.toLowerCase().includes(search.toLowerCase());

      const matchesTopic = topicFilter === 'all' || prob.topic === topicFilter;
      const matchesDiff = difficultyFilter === 'all' || prob.difficulty === difficultyFilter;
      
      let matchesStatus = true;
      if (statusFilter === 'independent') matchesStatus = prob.solved_independently;
      if (statusFilter === 'hints') matchesStatus = prob.needed_hints && !prob.needed_solution;
      if (statusFilter === 'solution') matchesStatus = prob.needed_solution;
      if (statusFilter === 'revision') matchesStatus = prob.needs_revision;

      const matchesTab = activeTab === 'revision' ? prob.needs_revision : true;

      return matchesSearch && matchesTopic && matchesDiff && matchesStatus && matchesTab;
    });
  }, [dsaProblems, search, topicFilter, difficultyFilter, statusFilter, activeTab]);

  // Topic-wise success rate calculations
  const topicStats = useMemo(() => {
    const map: Record<string, { total: number; independent: number; withHints: number; withSolution: number }> = {};
    dsaProblems.forEach(p => {
      if (!map[p.topic]) {
        map[p.topic] = { total: 0, independent: 0, withHints: 0, withSolution: 0 };
      }
      map[p.topic].total += 1;
      if (p.solved_independently) map[p.topic].independent += 1;
      if (p.needed_hints && !p.needed_solution) map[p.topic].withHints += 1;
      if (p.needed_solution) map[p.topic].withSolution += 1;
    });

    return Object.entries(map).map(([topic, stat]) => ({
      topic,
      ...stat,
      independentRate: Math.round((stat.independent / stat.total) * 100)
    })).sort((a, b) => b.total - a.total);
  }, [dsaProblems]);

  const getDifficultyBadge = (diff: DSADifficulty) => {
    switch (diff) {
      case 'Easy': return 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20';
      case 'Medium': return 'text-amber-400 bg-amber-500/10 border-amber-500/20';
      case 'Hard': return 'text-rose-400 bg-rose-500/10 border-rose-500/20';
    }
  };

  const handleEdit = (p: DSAProblem) => {
    setEditingProblem(p);
    setModalOpen(true);
  };

  const handleNew = () => {
    setEditingProblem(null);
    setModalOpen(true);
  };

  const handleDelete = (id: string, name: string) => {
    if (window.confirm(`Delete record for "${name}"?`)) {
      deleteDSAProblem(id);
    }
  };

  const toggleNeedsRevision = (p: DSAProblem) => {
    updateDSAProblem(p.id, { needs_revision: !p.needs_revision });
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto pb-12">
      {/* Header and Add Button */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-6 rounded-xl bg-surface-900 border border-slate-800">
        <div>
          <div className="flex items-center gap-2">
            <h2 className="text-lg font-bold text-white flex items-center gap-2">
              <Code2 className="w-5 h-5 text-brand-400" />
              DSA Practice & Spaced Revision Tracker
            </h2>
            <span className="text-xs font-mono px-2 py-0.5 rounded bg-brand-500/10 text-brand-300 border border-brand-500/20">
              {dsaStats.total} logged
            </span>
          </div>
          <p className="text-xs text-slate-400 mt-1 max-w-2xl leading-relaxed">
            Rigorous tracking of problem-solving independence. Viewing a tutorial or reading an editorial flags the question for future re-derivation.
          </p>
        </div>

        <button
          onClick={handleNew}
          className="px-4 py-2.5 rounded-lg bg-brand-600 hover:bg-brand-500 text-white text-xs font-semibold flex items-center gap-1.5 shadow-md shadow-brand-500/20 transition-all flex-shrink-0"
        >
          <Plus className="w-4 h-4" /> Log Problem
        </button>
      </div>

      {/* Stats KPI Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
        <div className="p-3.5 rounded-xl bg-surface-900 border border-slate-800">
          <span className="text-[10px] font-mono uppercase text-slate-400 font-semibold block">Total Logged</span>
          <span className="text-2xl font-bold font-mono text-white mt-1 block">{dsaStats.total}</span>
        </div>

        <div className="p-3.5 rounded-xl bg-surface-900 border border-slate-800">
          <span className="text-[10px] font-mono uppercase text-emerald-400 font-semibold flex items-center gap-1">
            <CheckCircle2 className="w-3.5 h-3.5" /> Solved Independent
          </span>
          <div className="flex items-baseline gap-1.5 mt-1">
            <span className="text-2xl font-bold font-mono text-emerald-400">{dsaStats.independent}</span>
            <span className="text-[10px] font-mono text-slate-400">
              ({dsaStats.total > 0 ? Math.round((dsaStats.independent / dsaStats.total) * 100) : 0}%)
            </span>
          </div>
        </div>

        <div className="p-3.5 rounded-xl bg-surface-900 border border-slate-800">
          <span className="text-[10px] font-mono uppercase text-amber-400 font-semibold flex items-center gap-1">
            <Lightbulb className="w-3.5 h-3.5" /> Needed Hints
          </span>
          <span className="text-2xl font-bold font-mono text-amber-400 mt-1 block">{dsaStats.withHints}</span>
        </div>

        <div className="p-3.5 rounded-xl bg-surface-900 border border-slate-800">
          <span className="text-[10px] font-mono uppercase text-rose-400 font-semibold flex items-center gap-1">
            <Eye className="w-3.5 h-3.5" /> Solution Viewed
          </span>
          <span className="text-2xl font-bold font-mono text-rose-400 mt-1 block">{dsaStats.withSolution}</span>
        </div>

        <div className="p-3.5 rounded-xl bg-surface-900 border border-slate-800 col-span-2 sm:col-span-1">
          <span className="text-[10px] font-mono uppercase text-cyan-400 font-semibold flex items-center gap-1">
            <RotateCcw className="w-3.5 h-3.5" /> Needs Revision
          </span>
          <span className="text-2xl font-bold font-mono text-cyan-400 mt-1 block">{dsaStats.needsRevision}</span>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex items-center gap-2 border-b border-slate-800 pb-3">
        <button
          onClick={() => setActiveTab('all')}
          className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all ${
            activeTab === 'all'
              ? 'bg-brand-600 text-white shadow-sm'
              : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800'
          }`}
        >
          All Problems ({dsaProblems.length})
        </button>

        <button
          onClick={() => setActiveTab('revision')}
          className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all flex items-center gap-1.5 ${
            activeTab === 'revision'
              ? 'bg-cyan-600 text-white shadow-sm'
              : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800'
          }`}
        >
          <RotateCcw className="w-3.5 h-3.5" />
          Revision Queue ({dsaStats.needsRevision})
        </button>

        <button
          onClick={() => setActiveTab('topics')}
          className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all flex items-center gap-1.5 ${
            activeTab === 'topics'
              ? 'bg-brand-600 text-white shadow-sm'
              : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800'
          }`}
        >
          <BarChart2 className="w-3.5 h-3.5" />
          Topic Success Rate
        </button>
      </div>

      {/* TOPIC BREAKDOWN TAB */}
      {activeTab === 'topics' && (
        <div className="p-6 rounded-xl bg-surface-900 border border-slate-800 space-y-4">
          <div>
            <h3 className="text-sm font-bold text-white">Topic-Wise Derivation Success Rate</h3>
            <p className="text-xs text-slate-400 mt-0.5">
              Reflects true independent solving capability per algorithmic topic.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-2">
            {topicStats.map(stat => (
              <div key={stat.topic} className="p-4 rounded-lg bg-surface-950 border border-slate-800 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-slate-200">{stat.topic}</span>
                  <span className="text-xs font-mono font-bold text-emerald-400">
                    {stat.independentRate}% independent
                  </span>
                </div>
                <div className="w-full bg-slate-800 rounded-full h-1.5 overflow-hidden">
                  <div
                    className="bg-emerald-500 h-full rounded-full transition-all duration-300"
                    style={{ width: `${stat.independentRate}%` }}
                  />
                </div>
                <div className="flex items-center justify-between text-[10px] font-mono text-slate-400 pt-1">
                  <span>{stat.total} total attempted</span>
                  <span>{stat.independent} indep • {stat.withHints} hints • {stat.withSolution} solution</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ALL PROBLEMS & REVISION LIST TABS */}
      {activeTab !== 'topics' && (
        <>
          {/* Filters Bar */}
          <div className="p-4 rounded-xl bg-surface-900 border border-slate-800 flex flex-col sm:flex-row gap-3">
            <div className="relative flex-1">
              <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={search}
                onChange={e => setSearch(e.target.value)}
                placeholder="Search problem, topic, or notes..."
                className="w-full pl-8 pr-3 py-2 bg-surface-950 border border-slate-800 rounded-lg text-xs text-slate-100 placeholder:text-slate-500 focus:outline-none focus:border-brand-500"
              />
            </div>

            <select
              value={topicFilter}
              onChange={e => setTopicFilter(e.target.value)}
              className="px-3 py-2 bg-surface-950 border border-slate-800 rounded-lg text-xs text-slate-300 focus:outline-none focus:border-brand-500"
            >
              <option value="all">All Topics</option>
              {topics.map(t => (
                <option key={t} value={t}>{t}</option>
              ))}
            </select>

            <select
              value={difficultyFilter}
              onChange={e => setDifficultyFilter(e.target.value)}
              className="px-3 py-2 bg-surface-950 border border-slate-800 rounded-lg text-xs text-slate-300 focus:outline-none focus:border-brand-500"
            >
              <option value="all">All Difficulties</option>
              <option value="Easy">Easy</option>
              <option value="Medium">Medium</option>
              <option value="Hard">Hard</option>
            </select>

            <select
              value={statusFilter}
              onChange={e => setStatusFilter(e.target.value)}
              className="px-3 py-2 bg-surface-950 border border-slate-800 rounded-lg text-xs text-slate-300 focus:outline-none focus:border-brand-500"
            >
              <option value="all">All Solving Modes</option>
              <option value="independent">100% Independent</option>
              <option value="hints">Used Hints</option>
              <option value="solution">Read Editorial / Solution</option>
              <option value="revision">Needs Revision Flag</option>
            </select>
          </div>

          {/* Problems List */}
          <div className="rounded-xl bg-surface-900 border border-slate-800 overflow-hidden shadow-xl">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="border-b border-slate-800 bg-surface-950/60 font-mono uppercase text-[10px] text-slate-400 tracking-wider">
                    <th className="py-3 px-4">Problem Name & Topic</th>
                    <th className="py-3 px-4">Difficulty</th>
                    <th className="py-3 px-4">Derivation Rigor</th>
                    <th className="py-3 px-4">Time & Complexity</th>
                    <th className="py-3 px-4">Revision</th>
                    <th className="py-3 px-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/60 font-sans">
                  {filteredProblems.length === 0 ? (
                    <tr>
                      <td colSpan={6} className="py-8 text-center text-slate-500 italic">
                        No DSA problems matched your filters.
                      </td>
                    </tr>
                  ) : (
                    filteredProblems.map(prob => (
                      <tr 
                        key={prob.id}
                        className="hover:bg-surface-850/50 transition-colors group cursor-pointer"
                        onClick={() => handleEdit(prob)}
                      >
                        {/* Name & Topic */}
                        <td className="py-3.5 px-4">
                          <div className="space-y-0.5">
                            <div className="flex items-center gap-2">
                              <span className="font-semibold text-slate-100 group-hover:text-brand-300 transition-colors">
                                {prob.problem_name}
                              </span>
                              {prob.problem_url && (
                                <a
                                  href={prob.problem_url}
                                  target="_blank"
                                  rel="noreferrer"
                                  onClick={e => e.stopPropagation()}
                                  className="text-slate-500 hover:text-brand-400"
                                  title="Open in platform"
                                >
                                  <ExternalLink className="w-3 h-3" />
                                </a>
                              )}
                            </div>
                            <div className="flex items-center gap-2 text-[11px] font-mono text-slate-400">
                              <span>{prob.platform}</span>
                              <span>•</span>
                              <span>{prob.topic}</span>
                            </div>
                          </div>
                        </td>

                        {/* Difficulty */}
                        <td className="py-3.5 px-4">
                          <span className={`text-[10px] font-mono px-2 py-0.5 rounded border font-semibold ${getDifficultyBadge(prob.difficulty)}`}>
                            {prob.difficulty}
                          </span>
                        </td>

                        {/* Derivation Rigor */}
                        <td className="py-3.5 px-4">
                          {prob.solved_independently ? (
                            <span className="inline-flex items-center gap-1.5 text-[11px] font-mono text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-2 py-0.5 rounded font-semibold">
                              <CheckCircle2 className="w-3.5 h-3.5" /> Independent
                            </span>
                          ) : prob.needed_hints && !prob.needed_solution ? (
                            <span className="inline-flex items-center gap-1.5 text-[11px] font-mono text-amber-400 bg-amber-500/10 border border-amber-500/20 px-2 py-0.5 rounded font-semibold">
                              <Lightbulb className="w-3.5 h-3.5" /> Needed Hints
                            </span>
                          ) : (
                            <span className="inline-flex items-center gap-1.5 text-[11px] font-mono text-rose-400 bg-rose-500/10 border border-rose-500/20 px-2 py-0.5 rounded font-semibold">
                              <Eye className="w-3.5 h-3.5" /> Solution Viewed
                            </span>
                          )}
                        </td>

                        {/* Time & Complexity */}
                        <td className="py-3.5 px-4 font-mono text-[11px] text-slate-300">
                          <div>{prob.time_taken} mins</div>
                          <div className="text-[10px] text-slate-500">
                            {prob.time_complexity || 'O(?)'} • {prob.space_complexity || 'O(?)'}
                          </div>
                        </td>

                        {/* Revision Flag */}
                        <td className="py-3.5 px-4" onClick={e => e.stopPropagation()}>
                          <button
                            type="button"
                            onClick={() => toggleNeedsRevision(prob)}
                            className={`px-2.5 py-1 rounded text-[11px] font-mono font-medium border transition-colors flex items-center gap-1 ${
                              prob.needs_revision
                                ? 'bg-cyan-500/15 border-cyan-500/30 text-cyan-300'
                                : 'bg-slate-800/60 border-slate-800 text-slate-500 hover:text-slate-300'
                            }`}
                          >
                            <RotateCcw className="w-3 h-3" />
                            {prob.needs_revision ? 'Queued' : 'Queue'}
                          </button>
                        </td>

                        {/* Actions */}
                        <td className="py-3.5 px-4 text-right" onClick={e => e.stopPropagation()}>
                          <div className="flex items-center justify-end gap-1.5">
                            <button
                              type="button"
                              onClick={() => handleEdit(prob)}
                              className="p-1 rounded text-slate-400 hover:text-white hover:bg-slate-800"
                              title="Edit problem"
                            >
                              <Edit3 className="w-3.5 h-3.5" />
                            </button>
                            <button
                              type="button"
                              onClick={() => handleDelete(prob.id, prob.problem_name)}
                              className="p-1 rounded text-slate-400 hover:text-rose-400 hover:bg-slate-800"
                              title="Delete problem"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </>
      )}

      {/* Problem Modal */}
      <ProblemModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        initialProblem={editingProblem}
      />
    </div>
  );
};
