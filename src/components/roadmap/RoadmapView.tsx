import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { PhaseId, LearningStatus } from '../../types';
import { 
  ChevronDown, 
  ChevronRight, 
  CheckCircle2, 
  Sparkles, 
  Search, 
  Play,
  ArrowRight,
  Eye,
  EyeOff,
  CheckSquare
} from 'lucide-react';

export const RoadmapView: React.FC = () => {
  const { 
    phases, 
    skills, 
    selectedPhaseId, 
    setSelectedPhaseId, 
    openSkillModal,
    openFocusMode,
    updateSkill,
    settings,
    toggleHidePhase
  } = useApp();

  const [expandedModules, setExpandedModules] = useState<Record<string, boolean>>({
    'p1-m1': true,
    'p1-m2': true,
    'p1-m3': true,
    'p1-m4': false,
    'p1-m5': false
  });

  const [searchQuery, setSearchQuery] = useState('');
  const [filterStatus, setFilterStatus] = useState<string>('all');
  const [showHiddenPhases, setShowHiddenPhases] = useState(false);

  const hiddenPhases = settings.hidden_phases || [];

  // Filter visible phases unless user explicitly toggles showHiddenPhases
  const visiblePhases = phases.filter(p => showHiddenPhases || !hiddenPhases.includes(p.id));

  const currentPhase = phases.find(p => p.id === selectedPhaseId) || visiblePhases[0] || phases[0];

  const toggleModule = (moduleId: string) => {
    setExpandedModules(prev => ({
      ...prev,
      [moduleId]: !prev[moduleId]
    }));
  };

  const getStatusBadge = (status: LearningStatus) => {
    switch (status) {
      case 'Completed':
        return 'bg-accent-success/15 text-accent-success border-accent-success/30';
      case 'Learning':
        return 'bg-accent-muted/15 text-accent-muted border-accent-muted/30';
      case 'Practising':
        return 'bg-accent-warm/15 text-accent-warm border-accent-warm/30';
      case 'Needs Revision':
        return 'bg-amber-500/15 text-amber-300 border-amber-500/30';
      default:
        return 'bg-bg-elevated text-slate-400 border-slate-700/60';
    }
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto pb-12">
      {/* Top Banner & Hide Advanced Phases Toggle */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-4 rounded-2xl bg-bg-card border border-slate-800/80">
        <div>
          <h2 className="text-base font-bold text-text-primary">Curriculum Roadmap</h2>
          <p className="text-xs text-text-secondary mt-0.5">
            Focus on what is immediately relevant. Hide advanced phases anytime to protect mental bandwidth.
          </p>
        </div>

        <div className="flex items-center gap-2 flex-shrink-0">
          <button
            onClick={() => {
              // Toggle hiding Phase 4 & Phase 5
              const isHidingAdvanced = hiddenPhases.includes('phase-4') && hiddenPhases.includes('phase-5');
              if (isHidingAdvanced) {
                toggleHidePhase('phase-4');
                toggleHidePhase('phase-5');
              } else {
                if (!hiddenPhases.includes('phase-4')) toggleHidePhase('phase-4');
                if (!hiddenPhases.includes('phase-5')) toggleHidePhase('phase-5');
              }
            }}
            className="px-3 py-1.5 rounded-xl bg-bg-secondary hover:bg-bg-elevated border border-slate-800 text-xs font-medium text-text-secondary hover:text-text-primary flex items-center gap-1.5 transition-colors"
          >
            {hiddenPhases.includes('phase-4') && hiddenPhases.includes('phase-5') ? (
              <>
                <Eye className="w-3.5 h-3.5 text-accent-muted" />
                <span>Reveal Advanced (Phase 4 & 5)</span>
              </>
            ) : (
              <>
                <EyeOff className="w-3.5 h-3.5 text-accent-warm" />
                <span>Hide Advanced (Phase 4 & 5)</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Phase Selector Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2.5">
        {phases.map(phase => {
          const isSelected = phase.id === selectedPhaseId;
          const isHidden = hiddenPhases.includes(phase.id);
          const phaseSkills = skills.filter(s => s.phase_id === phase.id);
          const completedCount = phaseSkills.filter(s => s.learning_status === 'Completed').length;
          const totalCount = phaseSkills.length;
          const percent = totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;

          return (
            <div
              key={phase.id}
              onClick={() => setSelectedPhaseId(phase.id)}
              className={`p-3.5 rounded-xl text-left border cursor-pointer transition-all relative group ${
                isSelected
                  ? 'bg-accent-muted/15 border-accent-muted text-text-primary shadow-md'
                  : isHidden
                    ? 'bg-bg-card/40 border-slate-800/40 opacity-70 hover:opacity-100 text-slate-500'
                    : 'bg-bg-card border-slate-800 hover:border-slate-700 text-text-secondary'
              }`}
            >
              <div className="flex items-center justify-between text-[11px] font-mono mb-1">
                <span className={isSelected ? 'text-accent-muted font-bold' : 'text-slate-400'}>
                  Phase {phase.number}
                </span>
                <div className="flex items-center gap-1.5">
                  <span className="font-semibold">{percent}%</span>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      toggleHidePhase(phase.id);
                    }}
                    className="opacity-0 group-hover:opacity-100 text-slate-400 hover:text-white transition-opacity"
                    title={isHidden ? 'Reveal this phase' : 'Tuck away this phase'}
                  >
                    {isHidden ? <Eye className="w-3 h-3 text-accent-muted" /> : <EyeOff className="w-3 h-3" />}
                  </button>
                </div>
              </div>
              <h4 className={`text-xs font-bold truncate ${isSelected ? 'text-text-primary' : 'text-slate-300'}`}>
                {phase.subtitle}
              </h4>
              {isHidden && (
                <span className="text-[9px] font-mono text-accent-warm block mt-1">Tucked away</span>
              )}
              <div className="w-full bg-slate-800 rounded-full h-1 mt-2.5 overflow-hidden">
                <div 
                  className={`h-full rounded-full transition-all duration-300 ${isSelected ? 'bg-accent-muted' : 'bg-slate-600'}`}
                  style={{ width: `${percent}%` }}
                />
              </div>
            </div>
          );
        })}
      </div>

      {/* Selected Phase Header Card */}
      <div className="p-6 rounded-2xl bg-bg-card border border-slate-800">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-mono font-bold uppercase px-2.5 py-0.5 rounded bg-accent-muted/15 text-accent-muted border border-accent-muted/30">
                Phase {currentPhase.number}
              </span>
              <span className="text-xs font-mono text-text-secondary">Target: {currentPhase.targetRole}</span>
              {hiddenPhases.includes(currentPhase.id) && (
                <span className="text-xs font-mono px-2 py-0.5 rounded bg-accent-warm/15 text-accent-warm border border-accent-warm/30">
                  Tucked away from main view
                </span>
              )}
            </div>
            <h2 className="text-lg font-bold text-text-primary mt-1.5">{currentPhase.title}</h2>
            <p className="text-xs text-text-secondary mt-1 max-w-3xl leading-relaxed">
              {currentPhase.description}
            </p>
          </div>

          {/* Quick Search & Filter in Phase */}
          <div className="flex items-center gap-2 flex-shrink-0">
            <div className="relative">
              <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                placeholder="Search topics..."
                className="pl-8 pr-3 py-1.5 bg-bg-secondary border border-slate-800 rounded-lg text-xs text-text-primary placeholder:text-slate-500 focus:outline-none focus:border-accent-muted w-44"
              />
            </div>
            <select
              value={filterStatus}
              onChange={e => setFilterStatus(e.target.value)}
              className="px-2.5 py-1.5 bg-bg-secondary border border-slate-800 rounded-lg text-xs text-text-secondary focus:outline-none focus:border-accent-muted"
            >
              <option value="all">All Statuses</option>
              <option value="Completed">Completed</option>
              <option value="Learning">Learning</option>
              <option value="Practising">Practising</option>
              <option value="Needs Revision">Needs Revision</option>
              <option value="Not Started">Not Started</option>
            </select>
          </div>
        </div>
      </div>

      {/* Modules & Skills Accordion List */}
      <div className="space-y-4">
        {currentPhase.modules.map(module => {
          const isExpanded = expandedModules[module.id] ?? true;
          const allModuleSkills = skills.filter(s => module.skills.includes(s.id));
          
          const filteredSkills = allModuleSkills.filter(s => {
            const matchesSearch = s.skill_name.toLowerCase().includes(searchQuery.toLowerCase()) ||
              s.description.toLowerCase().includes(searchQuery.toLowerCase());
            const matchesStatus = filterStatus === 'all' || s.learning_status === filterStatus;
            return matchesSearch && matchesStatus;
          });

          const completedInModule = allModuleSkills.filter(s => s.learning_status === 'Completed').length;
          const modulePercent = allModuleSkills.length > 0 
            ? Math.round((completedInModule / allModuleSkills.length) * 100) 
            : 0;

          return (
            <div 
              key={module.id}
              className="rounded-2xl bg-bg-card border border-slate-800 overflow-hidden transition-all shadow-sm"
            >
              {/* Module Header Bar */}
              <div
                onClick={() => toggleModule(module.id)}
                className="px-5 py-4 bg-bg-card hover:bg-bg-secondary/60 cursor-pointer flex items-center justify-between border-b border-slate-800/80 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <div className="text-slate-400">
                    {isExpanded ? <ChevronDown className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="text-sm font-bold text-text-primary">{module.name}</h3>
                      <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-bg-secondary text-text-secondary border border-slate-800">
                        {completedInModule} / {allModuleSkills.length} completed
                      </span>
                    </div>
                    <p className="text-xs text-text-secondary mt-0.5">{module.description}</p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <span className="text-xs font-mono font-bold text-text-secondary">{modulePercent}%</span>
                  <div className="w-20 bg-slate-800 rounded-full h-1.5 hidden sm:block overflow-hidden">
                    <div 
                      className="bg-accent-muted h-full rounded-full transition-all duration-300"
                      style={{ width: `${modulePercent}%` }}
                    />
                  </div>
                </div>
              </div>

              {/* Module Skills Grid / List */}
              {isExpanded && (
                <div className="p-4 bg-bg-secondary/30 divide-y divide-slate-800/40">
                  {filteredSkills.length === 0 ? (
                    <p className="text-xs text-slate-500 py-3 text-center italic">
                      No topics match your current filter query.
                    </p>
                  ) : (
                    filteredSkills.map(skill => {
                      const subtasks = skill.subtasks || [];
                      const completedSubtasks = subtasks.filter(st => st.completed).length;

                      return (
                        <div
                          key={skill.id}
                          className="py-3 px-2 flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:bg-bg-secondary/60 rounded-xl transition-colors group"
                        >
                          <div className="space-y-1 min-w-0 flex-1">
                            <div className="flex items-center gap-2">
                              <span className="text-xs font-semibold text-text-primary group-hover:text-accent-muted transition-colors">
                                {skill.skill_name}
                              </span>
                              <span className={`text-[10px] font-mono px-2 py-0.5 rounded border font-semibold ${getStatusBadge(skill.learning_status)}`}>
                                {skill.learning_status}
                              </span>
                              {subtasks.length > 0 && (
                                <span className="text-[10px] font-mono text-text-secondary flex items-center gap-1">
                                  <CheckSquare className="w-3 h-3 text-accent-success" />
                                  {completedSubtasks}/{subtasks.length} steps
                                </span>
                              )}
                            </div>
                            <p className="text-xs text-text-secondary truncate max-w-2xl">{skill.description}</p>
                          </div>

                          {/* Right: Actions */}
                          <div className="flex items-center gap-2 flex-shrink-0 self-end sm:self-center">
                            {/* Proficiency badge */}
                            <div className="flex items-center gap-1 px-2 py-1 rounded-lg bg-bg-secondary border border-slate-800 text-xs font-mono text-text-secondary">
                              <Sparkles className="w-3 h-3 text-accent-warm" />
                              <span>L{skill.proficiency}</span>
                            </div>

                            {/* Cycle Status Button */}
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                const nextStatus: Record<LearningStatus, LearningStatus> = {
                                  'Not Started': 'Learning',
                                  'Learning': 'Practising',
                                  'Practising': 'Completed',
                                  'Completed': 'Needs Revision',
                                  'Needs Revision': 'Learning'
                                };
                                updateSkill(skill.id, { learning_status: nextStatus[skill.learning_status] });
                              }}
                              className="text-[11px] font-mono px-2 py-1 rounded-lg bg-bg-secondary hover:bg-bg-elevated border border-slate-800 text-text-secondary hover:text-text-primary transition-colors"
                              title="Cycle learning status"
                            >
                              Next Status
                            </button>

                            {/* Launch Focus Mode */}
                            <button
                              type="button"
                              onClick={() => openFocusMode(skill)}
                              className="px-2.5 py-1 rounded-lg bg-accent-muted/15 hover:bg-accent-muted/25 text-accent-muted border border-accent-muted/30 text-xs font-medium transition-colors flex items-center gap-1"
                              title="Open in quiet Focus Mode"
                            >
                              <Play className="w-3 h-3 fill-current" />
                              Focus
                            </button>

                            {/* Open Full Skill Editor */}
                            <button
                              type="button"
                              onClick={() => openSkillModal(skill)}
                              className="px-2.5 py-1 rounded-lg bg-bg-secondary hover:bg-bg-elevated text-text-secondary hover:text-text-primary text-xs font-medium border border-slate-800 transition-all flex items-center gap-1"
                            >
                              Details <ArrowRight className="w-3 h-3" />
                            </button>
                          </div>
                        </div>
                      );
                    })
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};
