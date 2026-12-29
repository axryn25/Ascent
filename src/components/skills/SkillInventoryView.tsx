import React, { useState, useMemo } from 'react';
import { useApp } from '../../context/AppContext';
import { Skill, LearningStatus, ProficiencyLevel, Priority, PracticalApplication, PROFICIENCY_DESCRIPTIONS } from '../../types';
import { 
  Search, 
  Filter, 
  Layers, 
  Sparkles, 
  ExternalLink, 
  Edit3, 
  Star, 
  CheckCircle2, 
  AlertCircle,
  Clock,
  Plus,
  BookOpen
} from 'lucide-react';

export const SkillInventoryView: React.FC = () => {
  const { skills, openSkillModal, updateSkill, addSkill } = useApp();

  const [search, setSearch] = useState('');
  const [phaseFilter, setPhaseFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');
  const [proficiencyFilter, setProficiencyFilter] = useState('all');
  const [practicalFilter, setPracticalFilter] = useState('all');
  const [priorityFilter, setPriorityFilter] = useState('all');
  const [showProficiencyGuide, setShowProficiencyGuide] = useState(false);

  const filteredSkills = useMemo(() => {
    return skills.filter(skill => {
      const matchesSearch = 
        skill.skill_name.toLowerCase().includes(search.toLowerCase()) ||
        skill.parent_module.toLowerCase().includes(search.toLowerCase()) ||
        skill.description.toLowerCase().includes(search.toLowerCase());

      const matchesPhase = phaseFilter === 'all' || skill.phase_id === phaseFilter;
      const matchesStatus = statusFilter === 'all' || skill.learning_status === statusFilter;
      const matchesProf = proficiencyFilter === 'all' || skill.proficiency.toString() === proficiencyFilter;
      const matchesPractical = practicalFilter === 'all' || skill.practical_application_status === practicalFilter;
      const matchesPriority = priorityFilter === 'all' || skill.priority === priorityFilter;

      return matchesSearch && matchesPhase && matchesStatus && matchesProf && matchesPractical && matchesPriority;
    });
  }, [skills, search, phaseFilter, statusFilter, proficiencyFilter, practicalFilter, priorityFilter]);

  const handleAddNewSkill = () => {
    const name = window.prompt('Enter new skill name:');
    if (!name) return;
    const parent = window.prompt('Enter parent module (e.g., Java Programming, RAG, etc.):', 'Core Engineering');
    
    const newSkill: Skill = {
      id: `custom-skill-${Date.now()}`,
      skill_name: name,
      parent_module: parent || 'General',
      phase_id: 'phase-1',
      description: '',
      learning_status: 'Learning',
      proficiency: 2,
      priority: 'Medium',
      difficulty: 'Intermediate',
      resources: [],
      notes: '',
      date_started: new Date().toISOString().split('T')[0],
      confidence_level: 3,
      practical_application_status: 'Toy project / Exercises'
    };
    addSkill(newSkill);
    openSkillModal(newSkill);
  };

  const getStatusBadge = (status: LearningStatus) => {
    switch (status) {
      case 'Completed': return 'bg-emerald-500/15 text-emerald-400 border-emerald-500/30';
      case 'Learning': return 'bg-indigo-500/15 text-indigo-400 border-indigo-500/30';
      case 'Practising': return 'bg-cyan-500/15 text-cyan-400 border-cyan-500/30';
      case 'Needs Revision': return 'bg-amber-500/15 text-amber-400 border-amber-500/30';
      default: return 'bg-slate-800 text-slate-400 border-slate-700';
    }
  };

  const getPracticalBadge = (status: PracticalApplication) => {
    switch (status) {
      case 'Production-grade': return 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20';
      case 'Applied in Major Project': return 'text-indigo-300 bg-indigo-500/10 border-indigo-500/20';
      case 'Toy project / Exercises': return 'text-cyan-300 bg-cyan-500/10 border-cyan-500/20';
      default: return 'text-slate-400 bg-slate-800/80 border-slate-700';
    }
  };

  // Proficiency breakdown counts
  const profCounts = useMemo(() => {
    const counts: Record<number, number> = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 };
    skills.forEach(s => {
      counts[s.proficiency] = (counts[s.proficiency] || 0) + 1;
    });
    return counts;
  }, [skills]);

  return (
    <div className="space-y-6 max-w-7xl mx-auto pb-12">
      {/* Header and Summary */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-6 rounded-xl bg-surface-900 border border-slate-800">
        <div>
          <div className="flex items-center gap-2">
            <h2 className="text-lg font-bold text-white flex items-center gap-2">
              <Layers className="w-5 h-5 text-brand-400" />
              Skill Inventory Tracker
            </h2>
            <span className="text-xs font-mono px-2 py-0.5 rounded bg-brand-500/10 text-brand-300 border border-brand-500/20">
              {skills.length} tracked skills
            </span>
          </div>
          <p className="text-xs text-slate-400 mt-1 max-w-2xl leading-relaxed">
            Every learning topic tracks both completion status and an independent 1–5 proficiency rating. 
            Completing tutorials does not equal mastery; continuous practice and major project application do.
          </p>
        </div>

        <div className="flex items-center gap-2.5 flex-shrink-0">
          <button
            onClick={() => setShowProficiencyGuide(!showProficiencyGuide)}
            className="px-3.5 py-2 rounded-lg bg-surface-950 hover:bg-slate-800 border border-slate-800 text-xs font-medium text-slate-300 transition-colors flex items-center gap-1.5"
          >
            <Sparkles className="w-3.5 h-3.5 text-amber-400" />
            {showProficiencyGuide ? 'Hide Scale Guide' : 'Proficiency Guide'}
          </button>
          <button
            onClick={handleAddNewSkill}
            className="px-4 py-2 rounded-lg bg-brand-600 hover:bg-brand-500 text-white text-xs font-semibold flex items-center gap-1.5 shadow-md shadow-brand-500/20 transition-all"
          >
            <Plus className="w-4 h-4" /> Add Topic
          </button>
        </div>
      </div>

      {/* Proficiency Guide Card (Collapsible) */}
      {showProficiencyGuide && (
        <div className="p-5 rounded-xl bg-surface-950 border border-brand-500/30 space-y-3 animate-fade-in">
          <h4 className="text-xs font-bold uppercase tracking-wider text-brand-300 font-mono">
            ASCEND 5-Tier Proficiency Matrix
          </h4>
          <div className="grid grid-cols-1 sm:grid-cols-5 gap-3">
            {([1, 2, 3, 4, 5] as ProficiencyLevel[]).map(lvl => (
              <div key={lvl} className="p-3 rounded-lg bg-surface-900 border border-slate-800 space-y-1">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono font-bold text-brand-400">Level {lvl}</span>
                  <span className="text-[10px] font-mono text-slate-400">{profCounts[lvl]} skills</span>
                </div>
                <p className="text-xs font-bold text-slate-200">{PROFICIENCY_DESCRIPTIONS[lvl].label}</p>
                <p className="text-[11px] text-slate-400 leading-tight">{PROFICIENCY_DESCRIPTIONS[lvl].desc}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Filters Bar */}
      <div className="p-4 rounded-xl bg-surface-900 border border-slate-800 space-y-3">
        <div className="flex flex-col sm:flex-row gap-3">
          {/* Search */}
          <div className="relative flex-1">
            <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={e => setSearch(e.target.value)}
              placeholder="Search skill name, parent module, or concept..."
              className="w-full pl-8 pr-3 py-2 bg-surface-950 border border-slate-800 rounded-lg text-xs text-slate-100 placeholder:text-slate-500 focus:outline-none focus:border-brand-500"
            />
          </div>

          {/* Phase Filter */}
          <select
            value={phaseFilter}
            onChange={e => setPhaseFilter(e.target.value)}
            className="px-3 py-2 bg-surface-950 border border-slate-800 rounded-lg text-xs text-slate-300 focus:outline-none focus:border-brand-500"
          >
            <option value="all">All Phases</option>
            <option value="phase-1">Phase 1: Core SWE</option>
            <option value="phase-2">Phase 2: Backend Eng</option>
            <option value="phase-3">Phase 3: Cloud & Infra</option>
            <option value="phase-4">Phase 4: Applied AI</option>
            <option value="phase-5">Phase 5: FDE</option>
          </select>

          {/* Learning Status */}
          <select
            value={statusFilter}
            onChange={e => setStatusFilter(e.target.value)}
            className="px-3 py-2 bg-surface-950 border border-slate-800 rounded-lg text-xs text-slate-300 focus:outline-none focus:border-brand-500"
          >
            <option value="all">All Statuses</option>
            <option value="Completed">Completed</option>
            <option value="Learning">Learning</option>
            <option value="Practising">Practising</option>
            <option value="Needs Revision">Needs Revision</option>
            <option value="Not Started">Not Started</option>
          </select>

          {/* Proficiency */}
          <select
            value={proficiencyFilter}
            onChange={e => setProficiencyFilter(e.target.value)}
            className="px-3 py-2 bg-surface-950 border border-slate-800 rounded-lg text-xs text-slate-300 focus:outline-none focus:border-brand-500"
          >
            <option value="all">All Proficiencies</option>
            <option value="5">L5: Explain & Optimize</option>
            <option value="4">L4: Implement Independently</option>
            <option value="3">L3: With References</option>
            <option value="2">L2: Basic Understanding</option>
            <option value="1">L1: Unfamiliar</option>
          </select>

          {/* Practical Application */}
          <select
            value={practicalFilter}
            onChange={e => setPracticalFilter(e.target.value)}
            className="px-3 py-2 bg-surface-950 border border-slate-800 rounded-lg text-xs text-slate-300 focus:outline-none focus:border-brand-500"
          >
            <option value="all">All Application Levels</option>
            <option value="Production-grade">Production-grade</option>
            <option value="Applied in Major Project">Applied in Major Project</option>
            <option value="Toy project / Exercises">Toy project / Exercises</option>
            <option value="Theoretical only">Theoretical only</option>
          </select>
        </div>

        <div className="flex items-center justify-between text-xs text-slate-400 font-mono pt-1">
          <span>Showing {filteredSkills.length} of {skills.length} skills</span>
          {(search || phaseFilter !== 'all' || statusFilter !== 'all' || proficiencyFilter !== 'all' || practicalFilter !== 'all' || priorityFilter !== 'all') && (
            <button
              onClick={() => {
                setSearch('');
                setPhaseFilter('all');
                setStatusFilter('all');
                setProficiencyFilter('all');
                setPracticalFilter('all');
                setPriorityFilter('all');
              }}
              className="text-brand-400 hover:text-brand-300"
            >
              Reset Filters
            </button>
          )}
        </div>
      </div>

      {/* Skills Table */}
      <div className="rounded-xl bg-surface-900 border border-slate-800 overflow-hidden shadow-xl">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="border-b border-slate-800 bg-surface-950/60 font-mono uppercase text-[10px] text-slate-400 tracking-wider">
                <th className="py-3 px-4">Skill & Module</th>
                <th className="py-3 px-4">Status</th>
                <th className="py-3 px-4">Proficiency</th>
                <th className="py-3 px-4">Application Tier</th>
                <th className="py-3 px-4">Priority</th>
                <th className="py-3 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60 font-sans">
              {filteredSkills.length === 0 ? (
                <tr>
                  <td colSpan={6} className="py-8 text-center text-slate-500 italic">
                    No skills matched the selected filters.
                  </td>
                </tr>
              ) : (
                filteredSkills.map(skill => (
                  <tr 
                    key={skill.id}
                    className="hover:bg-surface-850/50 transition-colors group cursor-pointer"
                    onClick={() => openSkillModal(skill)}
                  >
                    {/* Skill Name & Module */}
                    <td className="py-3.5 px-4">
                      <div className="space-y-0.5">
                        <span className="font-semibold text-slate-100 group-hover:text-brand-300 transition-colors block">
                          {skill.skill_name}
                        </span>
                        <div className="flex items-center gap-2 text-[11px] font-mono text-slate-400">
                          <span>{skill.parent_module}</span>
                          <span>•</span>
                          <span className="uppercase">{skill.phase_id}</span>
                        </div>
                      </div>
                    </td>

                    {/* Status */}
                    <td className="py-3.5 px-4" onClick={e => e.stopPropagation()}>
                      <select
                        value={skill.learning_status}
                        onChange={e => updateSkill(skill.id, { learning_status: e.target.value as LearningStatus })}
                        className={`text-[11px] font-mono px-2 py-1 rounded border font-semibold bg-surface-950 focus:outline-none focus:border-brand-500 ${getStatusBadge(skill.learning_status)}`}
                      >
                        <option value="Not Started">Not Started</option>
                        <option value="Learning">Learning</option>
                        <option value="Practising">Practising</option>
                        <option value="Needs Revision">Needs Revision</option>
                        <option value="Completed">Completed</option>
                      </select>
                    </td>

                    {/* Proficiency 1 to 5 */}
                    <td className="py-3.5 px-4" onClick={e => e.stopPropagation()}>
                      <div className="flex items-center gap-1">
                        {[1, 2, 3, 4, 5].map(lvl => (
                          <button
                            key={lvl}
                            type="button"
                            onClick={() => updateSkill(skill.id, { proficiency: lvl as ProficiencyLevel })}
                            className={`w-5 h-5 rounded text-[10px] font-mono font-bold transition-all ${
                              lvl <= skill.proficiency 
                                ? 'bg-brand-600 text-white shadow-sm' 
                                : 'bg-slate-800 text-slate-500 hover:bg-slate-700'
                            }`}
                            title={`Set level ${lvl}: ${PROFICIENCY_DESCRIPTIONS[lvl as ProficiencyLevel].label}`}
                          >
                            {lvl}
                          </button>
                        ))}
                      </div>
                    </td>

                    {/* Practical Application */}
                    <td className="py-3.5 px-4">
                      <span className={`text-[10px] font-mono px-2 py-0.5 rounded border font-medium ${getPracticalBadge(skill.practical_application_status)}`}>
                        {skill.practical_application_status}
                      </span>
                    </td>

                    {/* Priority */}
                    <td className="py-3.5 px-4">
                      <span className={`text-[11px] font-mono font-semibold ${
                        skill.priority === 'High' ? 'text-rose-400' : skill.priority === 'Medium' ? 'text-amber-400' : 'text-slate-400'
                      }`}>
                        {skill.priority}
                      </span>
                    </td>

                    {/* Actions */}
                    <td className="py-3.5 px-4 text-right" onClick={e => e.stopPropagation()}>
                      <button
                        type="button"
                        onClick={() => openSkillModal(skill)}
                        className="px-2.5 py-1 rounded bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-medium transition-colors"
                      >
                        Edit
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
