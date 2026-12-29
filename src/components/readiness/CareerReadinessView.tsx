import React, { useState, useMemo } from 'react';
import { useApp } from '../../context/AppContext';
import { 
  Target, 
  Award, 
  CheckCircle2, 
  AlertCircle, 
  Clock, 
  Sparkles, 
  Briefcase, 
  Code2, 
  FolderGit2, 
  ArrowRight,
  ShieldCheck,
  ChevronRight
} from 'lucide-react';

interface RoleCriteria {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  requiredSkills: { name: string; minProficiency: number }[];
  minIndependentDSA: number;
  minCompletedProjects: number;
}

export const CareerReadinessView: React.FC = () => {
  const { skills, dsaStats, projects, openSkillModal, setActiveSection } = useApp();

  const [selectedRole, setSelectedRole] = useState<string>('internship');

  // 1. Calculate Competency Scores across the 9 core disciplines (0 - 100%)
  const competencies = useMemo(() => {
    const calcCategory = (predicate: (s: any) => boolean) => {
      const match = skills.filter(predicate);
      if (!match.length) return 0;
      // Formula: sum of proficiencies / (total * 5)
      const totalScore = match.reduce((sum, s) => sum + s.proficiency, 0);
      return Math.round((totalScore / (match.length * 5)) * 100);
    };

    const javaScore = calcCategory(s => s.parent_module === 'Java Programming');
    
    // DSA score combines proficiency and independent problem count
    const dsaSkillsScore = calcCategory(s => s.parent_module === 'Data Structures and Algorithms');
    const dsaProblemScore = Math.min(100, Math.round((dsaStats.independent / 15) * 100));
    const dsaScore = Math.round((dsaSkillsScore * 0.5) + (dsaProblemScore * 0.5));

    const sqlScore = calcCategory(s => s.parent_module === 'SQL and DBMS');
    const backendScore = calcCategory(s => s.phase_id === 'phase-2');
    const cloudScore = calcCategory(s => s.phase_id === 'phase-3');
    const aiScore = calcCategory(s => s.phase_id === 'phase-4');
    const fdeScore = calcCategory(s => s.phase_id === 'phase-5');

    // Portfolio score based on completed milestones and MVP projects
    const completedProjectsCount = projects.filter(p => p.status === 'MVP Complete' || p.status === 'Production').length;
    const portfolioScore = Math.min(100, Math.round((completedProjectsCount / 2) * 50 + (projects.length >= 3 ? 50 : 25)));

    // Communication score based on FDE documentation, PRs, technical docs
    const commSkills = skills.filter(s => 
      s.skill_name.includes('documentation') || 
      s.skill_name.includes('communication') || 
      s.skill_name.includes('presentations') ||
      s.skill_name.includes('Pull requests')
    );
    const commScore = commSkills.length > 0 
      ? Math.round((commSkills.reduce((sum, s) => sum + s.proficiency, 0) / (commSkills.length * 5)) * 100) 
      : 50;

    return [
      { name: 'Java Proficiency', score: javaScore, color: 'text-indigo-400', bar: 'bg-indigo-500' },
      { name: 'DSA & Algorithmic Rigor', score: dsaScore, color: 'text-blue-400', bar: 'bg-blue-500' },
      { name: 'SQL & Database Systems', score: sqlScore, color: 'text-cyan-400', bar: 'bg-cyan-500' },
      { name: 'Backend Architecture', score: backendScore, color: 'text-emerald-400', bar: 'bg-emerald-500' },
      { name: 'Cloud & Infrastructure', score: cloudScore, color: 'text-amber-400', bar: 'bg-amber-500' },
      { name: 'Applied AI Engineering', score: aiScore, color: 'text-purple-400', bar: 'bg-purple-500' },
      { name: 'Forward Deployed Engineering', score: fdeScore, color: 'text-rose-400', bar: 'bg-rose-500' },
      { name: 'Project Portfolio (Proof of Work)', score: portfolioScore, color: 'text-teal-400', bar: 'bg-teal-500' },
      { name: 'Technical Communication & RFCs', score: commScore, color: 'text-orange-400', bar: 'bg-orange-500' }
    ];
  }, [skills, dsaStats, projects]);

  // 2. Target Roles Criteria Definitions
  const roles: RoleCriteria[] = [
    {
      id: 'internship',
      title: 'SWE Internship Applications',
      subtitle: 'Strong core CS fundamentals, independent DSA derivation, clean Java idioms',
      description: 'Internship interview loops emphasize algorithmic speed, clean data structures, core Java OOP, and at least one solid non-trivial project.',
      minIndependentDSA: 8,
      minCompletedProjects: 1,
      requiredSkills: [
        { name: 'Object-oriented programming', minProficiency: 4 },
        { name: 'Collections Framework', minProficiency: 4 },
        { name: 'Time and space complexity', minProficiency: 4 },
        { name: 'Arrays and strings', minProficiency: 4 },
        { name: 'Trees and BSTs', minProficiency: 3 },
        { name: 'SQL CRUD', minProficiency: 4 },
        { name: 'Git', minProficiency: 4 }
      ]
    },
    {
      id: 'entry-swe',
      title: 'Entry-Level Software Engineer',
      subtitle: 'Production software hygiene, testing, solid relational databases & API fundamentals',
      description: 'Requires demonstrated capability to write tested, maintainable code within a team repository, understand CI/CD, and discuss architectural design patterns.',
      minIndependentDSA: 15,
      minCompletedProjects: 2,
      requiredSkills: [
        { name: 'Core syntax and control structures', minProficiency: 5 },
        { name: 'Inheritance and polymorphism', minProficiency: 4 },
        { name: 'Collections Framework', minProficiency: 4 },
        { name: 'Relational databases', minProficiency: 4 },
        { name: 'Joins', minProficiency: 4 },
        { name: 'Indexing', minProficiency: 3 },
        { name: 'HTTP fundamentals', minProficiency: 4 },
        { name: 'REST API design', minProficiency: 4 },
        { name: 'JUnit', minProficiency: 3 },
        { name: 'SOLID principles', minProficiency: 4 }
      ]
    },
    {
      id: 'backend',
      title: 'Backend Software Engineer',
      subtitle: 'Spring Boot, transaction guarantees, database indexing, caching & microservices',
      description: 'Focuses deeply on backend reliability: JPA/Hibernate entity states, connection pooling, Redis caching, containerized deployments, and clean REST contracts.',
      minIndependentDSA: 18,
      minCompletedProjects: 2,
      requiredSkills: [
        { name: 'Spring Boot', minProficiency: 4 },
        { name: 'Dependency Injection', minProficiency: 4 },
        { name: 'PostgreSQL integration', minProficiency: 4 },
        { name: 'Transactions and ACID', minProficiency: 4 },
        { name: 'Indexing', minProficiency: 4 },
        { name: 'Docker', minProficiency: 3 },
        { name: 'Docker Compose', minProficiency: 3 },
        { name: 'Input validation', minProficiency: 4 },
        { name: 'Exception handling', minProficiency: 4 },
        { name: 'JWT', minProficiency: 3 }
      ]
    },
    {
      id: 'applied-ai',
      title: 'Applied AI Engineer',
      subtitle: 'Python fluency, vector embeddings, pgvector RAG, function-calling agents & cost governance',
      description: 'Focuses on integrating modern foundational models into enterprise software architectures: document chunking, hybrid retrieval, prompt guardrails, and production latency optimization.',
      minIndependentDSA: 12,
      minCompletedProjects: 2,
      requiredSkills: [
        { name: 'Core Python', minProficiency: 4 },
        { name: 'OOP', minProficiency: 4 },
        { name: 'Embeddings', minProficiency: 4 },
        { name: 'Vector similarity', minProficiency: 4 },
        { name: 'LLM APIs', minProficiency: 4 },
        { name: 'Structured outputs', minProficiency: 4 },
        { name: 'Vector databases', minProficiency: 3 },
        { name: 'Chunking', minProficiency: 3 },
        { name: 'Prompt engineering', minProficiency: 4 }
      ]
    },
    {
      id: 'fde',
      title: 'Forward Deployed Engineer (FDE)',
      subtitle: 'Fast prototyping, enterprise integration, discovery & business-to-technical translation',
      description: 'Excels at customer-facing technical discovery, delivering working POCs in tight timeframes, integrating disparate APIs, and communicating architecture with clarity.',
      minIndependentDSA: 12,
      minCompletedProjects: 2,
      requiredSkills: [
        { name: 'Technical discovery', minProficiency: 3 },
        { name: 'Translating business needs into technical specifications', minProficiency: 3 },
        { name: 'Rapid prototyping', minProficiency: 4 },
        { name: 'API integrations', minProficiency: 4 },
        { name: 'Proof-of-concept development', minProficiency: 4 },
        { name: 'Technical documentation', minProficiency: 4 },
        { name: 'Client communication', minProficiency: 3 },
        { name: 'Solution ownership', minProficiency: 3 }
      ]
    }
  ];

  const currentRole = roles.find(r => r.id === selectedRole) || roles[0];

  // Evaluate Gaps for current selected role
  const roleEvaluation = useMemo(() => {
    let metSkills = 0;
    const skillGaps: { skillName: string; currentProf: number; requiredProf: number; skillObj?: any }[] = [];

    currentRole.requiredSkills.forEach(req => {
      const match = skills.find(s => s.skill_name.toLowerCase() === req.name.toLowerCase());
      const currentProf = match ? match.proficiency : 1;
      if (currentProf >= req.minProficiency) {
        metSkills += 1;
      } else {
        skillGaps.push({
          skillName: req.name,
          currentProf,
          requiredProf: req.minProficiency,
          skillObj: match
        });
      }
    });

    const dsaMet = dsaStats.independent >= currentRole.minIndependentDSA;
    const completedProjectsCount = projects.filter(p => p.status === 'MVP Complete' || p.status === 'Production').length;
    const projectsMet = completedProjectsCount >= currentRole.minCompletedProjects;

    const totalCheckpoints = currentRole.requiredSkills.length + 2;
    const satisfiedCheckpoints = metSkills + (dsaMet ? 1 : 0) + (projectsMet ? 1 : 0);
    const readinessPercent = Math.round((satisfiedCheckpoints / totalCheckpoints) * 100);

    let readinessStatus = 'Needs Focus';
    let statusClass = 'text-amber-400 bg-amber-500/10 border-amber-500/20';
    if (readinessPercent >= 80) {
      readinessStatus = 'Ready to Apply';
      statusClass = 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20';
    } else if (readinessPercent >= 50) {
      readinessStatus = 'In Progress';
      statusClass = 'text-indigo-400 bg-indigo-500/10 border-indigo-500/20';
    }

    return {
      readinessPercent,
      readinessStatus,
      statusClass,
      metSkills,
      totalSkills: currentRole.requiredSkills.length,
      dsaMet,
      projectsMet,
      completedProjectsCount,
      skillGaps
    };
  }, [currentRole, skills, dsaStats, projects]);

  return (
    <div className="space-y-6 max-w-7xl mx-auto pb-12">
      {/* Header */}
      <div className="p-6 rounded-xl bg-surface-900 border border-slate-800">
        <div className="flex items-center gap-2">
          <Target className="w-5 h-5 text-brand-400" />
          <h2 className="text-lg font-bold text-white">Career Readiness & Gap Analysis Matrix</h2>
        </div>
        <p className="text-xs text-slate-400 mt-1 max-w-3xl leading-relaxed">
          Evaluates your genuine readiness for specific technical roles. Grounded in demonstrated capability, 
          independent problem-solving, and functional project artifacts — not superficial checklists or hype.
        </p>
      </div>

      {/* 9 Core Disciplines Competency Overview */}
      <div className="p-6 rounded-xl bg-surface-900 border border-slate-800 space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-bold text-white flex items-center gap-2">
            <Award className="w-4 h-4 text-brand-400" />
            9 Core Engineering Competencies
          </h3>
          <span className="text-xs font-mono text-slate-400">Based on L1–L5 proficiency ratings</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5 pt-1">
          {competencies.map(comp => (
            <div key={comp.name} className="p-3.5 rounded-lg bg-surface-950 border border-slate-800/80 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-slate-200 truncate">{comp.name}</span>
                <span className={`text-xs font-mono font-bold ${comp.color}`}>{comp.score}%</span>
              </div>
              <div className="w-full bg-slate-800 rounded-full h-1.5 overflow-hidden">
                <div
                  className={`${comp.bar} h-full rounded-full transition-all duration-300`}
                  style={{ width: `${comp.score}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Target Role Selector Tabs */}
      <div className="space-y-4">
        <div className="flex items-center gap-2 border-b border-slate-800 pb-2 overflow-x-auto">
          {roles.map(r => (
            <button
              key={r.id}
              onClick={() => setSelectedRole(r.id)}
              className={`px-3.5 py-2 rounded-lg text-xs font-semibold whitespace-nowrap transition-all flex items-center gap-2 ${
                selectedRole === r.id
                  ? 'bg-brand-600 text-white shadow-sm'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800'
              }`}
            >
              <Briefcase className="w-3.5 h-3.5" />
              {r.title}
            </button>
          ))}
        </div>

        {/* Selected Role Evaluation Card */}
        <div className="p-6 rounded-xl bg-surface-900 border border-slate-800 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
            <div>
              <div className="flex items-center gap-2.5">
                <h3 className="text-base font-bold text-white">{currentRole.title}</h3>
                <span className={`text-xs font-mono font-semibold px-2.5 py-0.5 rounded border ${roleEvaluation.statusClass}`}>
                  {roleEvaluation.readinessStatus} ({roleEvaluation.readinessPercent}%)
                </span>
              </div>
              <p className="text-xs text-slate-400 mt-1 max-w-2xl leading-relaxed">{currentRole.description}</p>
            </div>

            {/* Readiness Gauge */}
            <div className="p-4 rounded-xl bg-surface-950 border border-slate-800 flex items-center gap-4 flex-shrink-0">
              <div>
                <span className="text-[10px] font-mono uppercase text-slate-400 block font-semibold">Evaluation</span>
                <span className="text-2xl font-bold font-mono text-white">{roleEvaluation.readinessPercent}%</span>
              </div>
              <div className="w-24 bg-slate-800 rounded-full h-2 overflow-hidden">
                <div
                  className="bg-brand-500 h-full rounded-full transition-all duration-500"
                  style={{ width: `${roleEvaluation.readinessPercent}%` }}
                />
              </div>
            </div>
          </div>

          {/* Verification Checkpoints (Skills, DSA, Portfolio) */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="p-3.5 rounded-lg bg-surface-950 border border-slate-800/80 space-y-1">
              <span className="text-[10px] font-mono uppercase text-slate-400 font-semibold block">Demonstrated Skills</span>
              <div className="flex items-center justify-between">
                <span className="text-sm font-bold font-mono text-white">
                  {roleEvaluation.metSkills} / {roleEvaluation.totalSkills} met
                </span>
                {roleEvaluation.metSkills === roleEvaluation.totalSkills ? (
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                ) : (
                  <AlertCircle className="w-4 h-4 text-amber-400" />
                )}
              </div>
            </div>

            <div className="p-3.5 rounded-lg bg-surface-950 border border-slate-800/80 space-y-1">
              <span className="text-[10px] font-mono uppercase text-slate-400 font-semibold block">Independent DSA Problems</span>
              <div className="flex items-center justify-between">
                <span className="text-sm font-bold font-mono text-white">
                  {dsaStats.independent} / {currentRole.minIndependentDSA} required
                </span>
                {roleEvaluation.dsaMet ? (
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                ) : (
                  <AlertCircle className="w-4 h-4 text-amber-400" />
                )}
              </div>
            </div>

            <div className="p-3.5 rounded-lg bg-surface-950 border border-slate-800/80 space-y-1">
              <span className="text-[10px] font-mono uppercase text-slate-400 font-semibold block">Completed Projects (MVP/Prod)</span>
              <div className="flex items-center justify-between">
                <span className="text-sm font-bold font-mono text-white">
                  {roleEvaluation.completedProjectsCount} / {currentRole.minCompletedProjects} required
                </span>
                {roleEvaluation.projectsMet ? (
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                ) : (
                  <AlertCircle className="w-4 h-4 text-amber-400" />
                )}
              </div>
            </div>
          </div>

          {/* Actionable Gap Analysis: What is missing? */}
          <div className="p-5 rounded-xl bg-surface-950 border border-slate-800 space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-brand-300 font-mono flex items-center gap-1.5">
              <Sparkles className="w-4 h-4 text-brand-400" />
              Targeted Action Plan & Gaps to Close
            </h4>

            {roleEvaluation.skillGaps.length === 0 && roleEvaluation.dsaMet && roleEvaluation.projectsMet ? (
              <div className="p-4 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-emerald-300 text-xs flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 flex-shrink-0" />
                <span>All role checkpoints and proficiency thresholds satisfied! You are ready to target applications for this role.</span>
              </div>
            ) : (
              <div className="space-y-2 pt-1">
                {/* DSA Gap if any */}
                {!roleEvaluation.dsaMet && (
                  <div className="p-3 rounded-lg bg-surface-900 border border-amber-500/20 flex items-center justify-between gap-3 text-xs">
                    <div className="flex items-center gap-2">
                      <Code2 className="w-4 h-4 text-amber-400 flex-shrink-0" />
                      <span className="text-slate-200">
                        Need {currentRole.minIndependentDSA - dsaStats.independent} more DSA problems solved independently without viewing solutions.
                      </span>
                    </div>
                    <button
                      onClick={() => setActiveSection('dsa')}
                      className="text-xs text-brand-400 hover:text-brand-300 font-semibold whitespace-nowrap"
                    >
                      Go to DSA →
                    </button>
                  </div>
                )}

                {/* Project Gap if any */}
                {!roleEvaluation.projectsMet && (
                  <div className="p-3 rounded-lg bg-surface-900 border border-indigo-500/20 flex items-center justify-between gap-3 text-xs">
                    <div className="flex items-center gap-2">
                      <FolderGit2 className="w-4 h-4 text-indigo-400 flex-shrink-0" />
                      <span className="text-slate-200">
                        Need {currentRole.minCompletedProjects - roleEvaluation.completedProjectsCount} more project reaching MVP Complete or Production status.
                      </span>
                    </div>
                    <button
                      onClick={() => setActiveSection('projects')}
                      className="text-xs text-brand-400 hover:text-brand-300 font-semibold whitespace-nowrap"
                    >
                      View Projects →
                    </button>
                  </div>
                )}

                {/* Skill Specific Gaps */}
                {roleEvaluation.skillGaps.map(gap => (
                  <div
                    key={gap.skillName}
                    className="p-3 rounded-lg bg-surface-900 border border-slate-800 flex items-center justify-between gap-3 text-xs"
                  >
                    <div className="space-y-0.5">
                      <span className="font-semibold text-slate-200 block">{gap.skillName}</span>
                      <span className="text-[11px] font-mono text-slate-400">
                        Current: <strong className="text-amber-400">Level {gap.currentProf}</strong> • Required: <strong className="text-emerald-400">Level {gap.requiredProf}</strong>
                      </span>
                    </div>

                    {gap.skillObj && (
                      <button
                        onClick={() => openSkillModal(gap.skillObj)}
                        className="px-2.5 py-1 rounded bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-medium transition-colors"
                      >
                        Deepen Skill
                      </button>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
