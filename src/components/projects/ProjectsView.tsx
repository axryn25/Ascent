import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Project, ProjectStatus } from '../../types';
import { 
  FolderGit2, 
  Plus, 
  ExternalLink, 
  CheckCircle2, 
  Circle, 
  Calendar, 
  Code2, 
  BookOpen, 
  Edit3, 
  Trash2,
  Layers,
  Sparkles,
  GitBranch
} from 'lucide-react';
import { ProjectModal } from './ProjectModal';

export const ProjectsView: React.FC = () => {
  const { projects, updateProject, deleteProject } = useApp();

  const [modalOpen, setModalOpen] = useState(false);
  const [editingProject, setEditingProject] = useState<Project | null>(null);
  const [statusFilter, setStatusFilter] = useState('all');

  const filteredProjects = projects.filter(p => {
    return statusFilter === 'all' || p.status === statusFilter;
  });

  const handleEdit = (p: Project) => {
    setEditingProject(p);
    setModalOpen(true);
  };

  const handleNew = () => {
    setEditingProject(null);
    setModalOpen(true);
  };

  const handleDelete = (id: string, title: string) => {
    if (window.confirm(`Delete project "${title}"? This cannot be undone.`)) {
      deleteProject(id);
    }
  };

  const toggleMilestone = (projectId: string, milestoneId: string) => {
    const proj = projects.find(p => p.id === projectId);
    if (!proj) return;
    const updatedMilestones = proj.milestones.map(m => 
      m.id === milestoneId ? { ...m, completed: !m.completed } : m
    );
    updateProject(projectId, { milestones: updatedMilestones });
  };

  const toggleTask = (projectId: string, taskId: string) => {
    const proj = projects.find(p => p.id === projectId);
    if (!proj) return;
    const updatedTasks = proj.tasks.map(t => 
      t.id === taskId ? { ...t, completed: !t.completed } : t
    );
    updateProject(projectId, { tasks: updatedTasks });
  };

  const getStatusColor = (status: ProjectStatus) => {
    switch (status) {
      case 'Production': return 'bg-emerald-500/15 text-emerald-400 border-emerald-500/30';
      case 'MVP Complete': return 'bg-cyan-500/15 text-cyan-400 border-cyan-500/30';
      case 'In Progress': return 'bg-indigo-500/15 text-indigo-400 border-indigo-500/30';
      case 'Paused': return 'bg-amber-500/15 text-amber-400 border-amber-500/30';
      default: return 'bg-slate-800 text-slate-400 border-slate-700';
    }
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto pb-12">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-6 rounded-xl bg-surface-900 border border-slate-800">
        <div>
          <div className="flex items-center gap-2">
            <h2 className="text-lg font-bold text-white flex items-center gap-2">
              <FolderGit2 className="w-5 h-5 text-brand-400" />
              Project Portfolio & Production Proof-of-Work
            </h2>
            <span className="text-xs font-mono px-2 py-0.5 rounded bg-brand-500/10 text-brand-300 border border-brand-500/20">
              {projects.length} projects
            </span>
          </div>
          <p className="text-xs text-slate-400 mt-1 max-w-2xl leading-relaxed">
            Real engineering projects demonstrate independent capability to future hiring managers. Milestones and demonstrable skills are verified separately from simple checkbox completion.
          </p>
        </div>

        <div className="flex items-center gap-2.5 flex-shrink-0">
          <select
            value={statusFilter}
            onChange={e => setStatusFilter(e.target.value)}
            className="px-3 py-2 bg-surface-950 border border-slate-800 rounded-lg text-xs text-slate-300 focus:outline-none focus:border-brand-500 font-mono"
          >
            <option value="all">All Statuses</option>
            <option value="In Progress">In Progress</option>
            <option value="MVP Complete">MVP Complete</option>
            <option value="Production">Production</option>
            <option value="Backlog">Backlog</option>
            <option value="Paused">Paused</option>
          </select>

          <button
            onClick={handleNew}
            className="px-4 py-2 rounded-lg bg-brand-600 hover:bg-brand-500 text-white text-xs font-semibold flex items-center gap-1.5 shadow-md shadow-brand-500/20 transition-all"
          >
            <Plus className="w-4 h-4" /> New Project
          </button>
        </div>
      </div>

      {/* Projects Grid */}
      <div className="grid grid-cols-1 gap-6">
        {filteredProjects.map(project => {
          const completedMilestones = project.milestones.filter(m => m.completed).length;
          const totalMilestones = project.milestones.length;
          const milestonePercent = totalMilestones > 0 ? Math.round((completedMilestones / totalMilestones) * 100) : 0;

          return (
            <div
              key={project.id}
              className="p-6 rounded-xl bg-surface-900 border border-slate-800 shadow-xl space-y-5"
            >
              {/* Card Header */}
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 border-b border-slate-800/80 pb-4">
                <div className="space-y-1.5">
                  <div className="flex items-center gap-2.5">
                    <h3 className="text-base font-bold text-white">{project.title}</h3>
                    <span className={`text-[10px] font-mono px-2 py-0.5 rounded border font-semibold ${getStatusColor(project.status)}`}>
                      {project.status}
                    </span>
                  </div>
                  <p className="text-xs text-slate-400 max-w-3xl leading-relaxed">{project.description}</p>
                </div>

                <div className="flex items-center gap-2 flex-shrink-0 self-end sm:self-start">
                  {project.github_url && (
                    <a
                      href={project.github_url}
                      target="_blank"
                      rel="noreferrer"
                      className="px-3 py-1.5 rounded-lg bg-surface-950 hover:bg-slate-800 border border-slate-800 text-slate-300 hover:text-white text-xs font-medium flex items-center gap-1.5 transition-colors"
                    >
                      <GitBranch className="w-3.5 h-3.5" /> Code
                    </a>
                  )}

                  {project.deployment_url && (
                    <a
                      href={project.deployment_url}
                      target="_blank"
                      rel="noreferrer"
                      className="px-3 py-1.5 rounded-lg bg-brand-600/15 hover:bg-brand-600 text-brand-300 hover:text-white border border-brand-500/30 text-xs font-medium flex items-center gap-1.5 transition-colors"
                    >
                      <ExternalLink className="w-3.5 h-3.5" /> Live Demo
                    </a>
                  )}

                  <button
                    onClick={() => handleEdit(project)}
                    className="p-1.5 rounded-lg bg-surface-950 border border-slate-800 text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
                    title="Edit project"
                  >
                    <Edit3 className="w-3.5 h-3.5" />
                  </button>

                  <button
                    onClick={() => handleDelete(project.id, project.title)}
                    className="p-1.5 rounded-lg bg-surface-950 border border-slate-800 text-slate-400 hover:text-rose-400 hover:bg-slate-800 transition-colors"
                    title="Delete project"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              {/* Tech Stack Tags */}
              <div className="flex flex-wrap items-center gap-1.5">
                <span className="text-[11px] font-mono text-slate-400 mr-1">Stack:</span>
                {project.technology_stack.map((tech, idx) => (
                  <span
                    key={idx}
                    className="text-[11px] font-mono px-2 py-0.5 rounded bg-surface-950 border border-slate-800 text-slate-300"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              {/* Milestones Progress Bar & Checklist */}
              <div className="p-4 rounded-xl bg-surface-950 border border-slate-800 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold uppercase tracking-wider text-slate-300 font-mono">
                    Project Milestones ({completedMilestones} / {totalMilestones})
                  </span>
                  <span className="text-xs font-mono font-bold text-brand-400">{milestonePercent}%</span>
                </div>

                <div className="w-full bg-slate-800 rounded-full h-1.5 overflow-hidden">
                  <div
                    className="bg-brand-500 h-full rounded-full transition-all duration-300"
                    style={{ width: `${milestonePercent}%` }}
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-2 pt-1">
                  {project.milestones.map(m => (
                    <div
                      key={m.id}
                      onClick={() => toggleMilestone(project.id, m.id)}
                      className={`p-2.5 rounded-lg border flex items-center justify-between gap-2.5 cursor-pointer transition-all ${
                        m.completed
                          ? 'bg-surface-900/40 border-slate-800/40 text-slate-400'
                          : 'bg-surface-900 border-slate-800 hover:border-slate-700 text-slate-200'
                      }`}
                    >
                      <div className="flex items-center gap-2 min-w-0">
                        {m.completed ? (
                          <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                        ) : (
                          <Circle className="w-4 h-4 text-slate-500 flex-shrink-0" />
                        )}
                        <span className={`text-xs truncate ${m.completed ? 'line-through text-slate-400' : 'text-slate-200'}`}>
                          {m.title}
                        </span>
                      </div>
                      {m.due_date && (
                        <span className="text-[10px] font-mono text-slate-400 flex-shrink-0">{m.due_date}</span>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {/* Skills Demonstrated & Documentation */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
                {/* Skills Demonstrated */}
                <div>
                  <span className="text-[11px] font-mono uppercase tracking-wider font-semibold text-slate-400 block mb-1.5">
                    Demonstrated Curriculum Competencies
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {project.skills_demonstrated.length === 0 ? (
                      <span className="text-xs text-slate-400 italic">No skills linked yet.</span>
                    ) : (
                      project.skills_demonstrated.map((sk, idx) => (
                        <span
                          key={idx}
                          className="px-2.5 py-0.5 rounded-full bg-indigo-500/10 text-indigo-300 border border-indigo-500/20 text-[11px] font-medium"
                        >
                          {sk}
                        </span>
                      ))
                    )}
                  </div>
                </div>

                {/* Docs & Specs */}
                <div>
                  <span className="text-[11px] font-mono uppercase tracking-wider font-semibold text-slate-400 block mb-1.5">
                    Architecture Specs & Documentation
                  </span>
                  <div className="space-y-1">
                    {project.documentation_links.length === 0 ? (
                      <span className="text-xs text-slate-400 italic">No documentation links attached.</span>
                    ) : (
                      project.documentation_links.map((doc, idx) => (
                        <a
                          key={idx}
                          href={doc.url}
                          target="_blank"
                          rel="noreferrer"
                          className="flex items-center gap-2 text-xs text-brand-400 hover:text-brand-300 truncate font-mono"
                        >
                          <BookOpen className="w-3.5 h-3.5 flex-shrink-0" />
                          <span className="truncate">{doc.title}</span>
                          <ExternalLink className="w-3 h-3 flex-shrink-0 opacity-70" />
                        </a>
                      ))
                    )}
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <ProjectModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        initialProject={editingProject}
      />
    </div>
  );
};
