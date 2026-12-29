import React, { useState, useEffect } from 'react';
import { useApp } from '../../context/AppContext';
import { Project, ProjectMilestone, ProjectTask, ProjectStatus } from '../../types';
import { X, Save, FolderGit2, Plus, Trash2, CheckCircle2, Link2, ExternalLink } from 'lucide-react';

interface ProjectModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialProject?: Project | null;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({ isOpen, onClose, initialProject }) => {
  const { addProject, updateProject, skills } = useApp();

  const [formData, setFormData] = useState<Omit<Project, 'id'>>({
    title: '',
    description: '',
    technology_stack: [],
    github_url: '',
    status: 'In Progress',
    start_date: new Date().toISOString().split('T')[0],
    completion_date: '',
    milestones: [],
    tasks: [],
    skills_demonstrated: [],
    documentation_links: [],
    deployment_url: ''
  });

  const [techInput, setTechInput] = useState('');
  const [newMilestoneTitle, setNewMilestoneTitle] = useState('');
  const [newMilestoneDue, setNewMilestoneDue] = useState('');
  const [newTaskTitle, setNewTaskTitle] = useState('');
  const [newDocTitle, setNewDocTitle] = useState('');
  const [newDocUrl, setNewDocUrl] = useState('');

  useEffect(() => {
    if (initialProject) {
      setFormData({
        title: initialProject.title,
        description: initialProject.description,
        technology_stack: initialProject.technology_stack || [],
        github_url: initialProject.github_url || '',
        status: initialProject.status,
        start_date: initialProject.start_date,
        completion_date: initialProject.completion_date || '',
        milestones: initialProject.milestones || [],
        tasks: initialProject.tasks || [],
        skills_demonstrated: initialProject.skills_demonstrated || [],
        documentation_links: initialProject.documentation_links || [],
        deployment_url: initialProject.deployment_url || ''
      });
    } else {
      setFormData({
        title: '',
        description: '',
        technology_stack: [],
        github_url: '',
        status: 'In Progress',
        start_date: new Date().toISOString().split('T')[0],
        completion_date: '',
        milestones: [],
        tasks: [],
        skills_demonstrated: [],
        documentation_links: [],
        deployment_url: ''
      });
    }
  }, [initialProject, isOpen]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.title.trim()) return;

    if (initialProject) {
      updateProject(initialProject.id, formData);
    } else {
      addProject(formData);
    }
    onClose();
  };

  const handleAddTech = () => {
    if (!techInput.trim()) return;
    setFormData(prev => ({
      ...prev,
      technology_stack: [...prev.technology_stack, techInput.trim()]
    }));
    setTechInput('');
  };

  const handleRemoveTech = (index: number) => {
    setFormData(prev => ({
      ...prev,
      technology_stack: prev.technology_stack.filter((_, i) => i !== index)
    }));
  };

  const handleAddMilestone = () => {
    if (!newMilestoneTitle.trim()) return;
    const newM: ProjectMilestone = {
      id: `m-${Date.now()}`,
      title: newMilestoneTitle.trim(),
      completed: false,
      due_date: newMilestoneDue || undefined
    };
    setFormData(prev => ({
      ...prev,
      milestones: [...prev.milestones, newM]
    }));
    setNewMilestoneTitle('');
    setNewMilestoneDue('');
  };

  const toggleMilestone = (mId: string) => {
    setFormData(prev => ({
      ...prev,
      milestones: prev.milestones.map(m => m.id === mId ? { ...m, completed: !m.completed } : m)
    }));
  };

  const handleRemoveMilestone = (mId: string) => {
    setFormData(prev => ({
      ...prev,
      milestones: prev.milestones.filter(m => m.id !== mId)
    }));
  };

  const handleAddTask = () => {
    if (!newTaskTitle.trim()) return;
    const newT: ProjectTask = {
      id: `t-${Date.now()}`,
      title: newTaskTitle.trim(),
      completed: false
    };
    setFormData(prev => ({
      ...prev,
      tasks: [...prev.tasks, newT]
    }));
    setNewTaskTitle('');
  };

  const toggleTask = (tId: string) => {
    setFormData(prev => ({
      ...prev,
      tasks: prev.tasks.map(t => t.id === tId ? { ...t, completed: !t.completed } : t)
    }));
  };

  const handleRemoveTask = (tId: string) => {
    setFormData(prev => ({
      ...prev,
      tasks: prev.tasks.filter(t => t.id !== tId)
    }));
  };

  const handleAddDoc = () => {
    if (!newDocTitle.trim() || !newDocUrl.trim()) return;
    setFormData(prev => ({
      ...prev,
      documentation_links: [...prev.documentation_links, { title: newDocTitle.trim(), url: newDocUrl.trim() }]
    }));
    setNewDocTitle('');
    setNewDocUrl('');
  };

  const handleRemoveDoc = (index: number) => {
    setFormData(prev => ({
      ...prev,
      documentation_links: prev.documentation_links.filter((_, i) => i !== index)
    }));
  };

  const statuses: ProjectStatus[] = ['Backlog', 'In Progress', 'MVP Complete', 'Production', 'Paused'];

  return (
    <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-surface-900 border border-slate-800 rounded-xl max-w-2xl w-full shadow-2xl overflow-hidden my-8 animate-scale-in">
        {/* Header */}
        <div className="px-6 py-4 border-b border-slate-800 flex items-center justify-between bg-surface-950/40">
          <div className="flex items-center gap-2">
            <FolderGit2 className="w-5 h-5 text-brand-400" />
            <h3 className="text-base font-bold text-white">
              {initialProject ? 'Edit Project' : 'Create New Engineering Project'}
            </h3>
          </div>
          <button 
            onClick={onClose}
            className="text-slate-400 hover:text-white p-1 rounded-md hover:bg-slate-800"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="p-6 space-y-5 max-h-[75vh] overflow-y-auto">
          {/* Title & Status */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="sm:col-span-2">
              <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1 font-mono">
                Project Title *
              </label>
              <input
                type="text"
                required
                value={formData.title}
                onChange={e => setFormData({ ...formData, title: e.target.value })}
                placeholder="e.g. Sentinel — Incident Detection Engine"
                className="w-full px-3.5 py-2 bg-surface-950 border border-slate-800 rounded-lg text-xs text-slate-100 focus:outline-none focus:border-brand-500"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1 font-mono">
                Status
              </label>
              <select
                value={formData.status}
                onChange={e => setFormData({ ...formData, status: e.target.value as ProjectStatus })}
                className="w-full px-3 py-2 bg-surface-950 border border-slate-800 rounded-lg text-xs text-slate-100 focus:outline-none focus:border-brand-500 font-mono"
              >
                {statuses.map(s => (
                  <option key={s} value={s}>{s}</option>
                ))}
              </select>
            </div>
          </div>

          {/* Description */}
          <div>
            <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1 font-mono">
              Description & Problem Statement
            </label>
            <textarea
              rows={3}
              value={formData.description}
              onChange={e => setFormData({ ...formData, description: e.target.value })}
              placeholder="What core engineering challenge does this project solve? High-throughput telemetry, spatial index, RAG pipeline..."
              className="w-full px-3.5 py-2.5 bg-surface-950 border border-slate-800 rounded-lg text-xs text-slate-100 placeholder:text-slate-500 focus:outline-none focus:border-brand-500"
            />
          </div>

          {/* Tech Stack Tags */}
          <div>
            <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1 font-mono">
              Technology Stack
            </label>
            <div className="flex flex-wrap gap-1.5 mb-2">
              {formData.technology_stack.map((tech, idx) => (
                <span
                  key={idx}
                  className="px-2.5 py-1 rounded bg-brand-500/10 text-brand-300 border border-brand-500/20 text-xs font-mono flex items-center gap-1.5"
                >
                  {tech}
                  <button
                    type="button"
                    onClick={() => handleRemoveTech(idx)}
                    className="hover:text-rose-400"
                  >
                    ×
                  </button>
                </span>
              ))}
            </div>
            <div className="flex items-center gap-2">
              <input
                type="text"
                value={techInput}
                onChange={e => setTechInput(e.target.value)}
                onKeyDown={e => { if (e.key === 'Enter') { e.preventDefault(); handleAddTech(); } }}
                placeholder="Add technology (e.g., Spring Boot 3, pgvector, Docker)..."
                className="flex-1 px-3 py-1.5 bg-surface-950 border border-slate-800 rounded-lg text-xs text-slate-100 focus:outline-none focus:border-brand-500 font-mono"
              />
              <button
                type="button"
                onClick={handleAddTech}
                className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs font-medium text-slate-200"
              >
                Add
              </button>
            </div>
          </div>

          {/* URLs: GitHub & Deployment */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1 font-mono">
                GitHub Repository URL
              </label>
              <input
                type="url"
                value={formData.github_url}
                onChange={e => setFormData({ ...formData, github_url: e.target.value })}
                placeholder="https://github.com/..."
                className="w-full px-3 py-2 bg-surface-950 border border-slate-800 rounded-lg text-xs text-slate-100 focus:outline-none focus:border-brand-500 font-mono"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1 font-mono">
                Deployment / Live Demo URL
              </label>
              <input
                type="url"
                value={formData.deployment_url || ''}
                onChange={e => setFormData({ ...formData, deployment_url: e.target.value })}
                placeholder="https://... or http://localhost:8080"
                className="w-full px-3 py-2 bg-surface-950 border border-slate-800 rounded-lg text-xs text-slate-100 focus:outline-none focus:border-brand-500 font-mono"
              />
            </div>
          </div>

          {/* Dates */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1 font-mono">
                Start Date
              </label>
              <input
                type="date"
                value={formData.start_date}
                onChange={e => setFormData({ ...formData, start_date: e.target.value })}
                className="w-full px-3 py-2 bg-surface-950 border border-slate-800 rounded-lg text-xs text-slate-100 focus:outline-none focus:border-brand-500 font-mono"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1 font-mono">
                Completion Date
              </label>
              <input
                type="date"
                value={formData.completion_date || ''}
                onChange={e => setFormData({ ...formData, completion_date: e.target.value })}
                className="w-full px-3 py-2 bg-surface-950 border border-slate-800 rounded-lg text-xs text-slate-100 focus:outline-none focus:border-brand-500 font-mono"
              />
            </div>
          </div>

          {/* Project Milestones */}
          <div className="p-4 rounded-xl bg-surface-950 border border-slate-800 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-200 font-mono">
                Project Milestones
              </span>
              <span className="text-[11px] font-mono text-slate-400">
                {formData.milestones.filter(m => m.completed).length} / {formData.milestones.length} done
              </span>
            </div>

            <div className="space-y-2">
              {formData.milestones.map(m => (
                <div key={m.id} className="flex items-center justify-between gap-2 p-2 rounded bg-surface-900 border border-slate-800 text-xs">
                  <label className="flex items-center gap-2 cursor-pointer min-w-0">
                    <input
                      type="checkbox"
                      checked={m.completed}
                      onChange={() => toggleMilestone(m.id)}
                      className="rounded text-brand-600 focus:ring-brand-500 bg-surface-950 w-4 h-4"
                    />
                    <span className={`truncate ${m.completed ? 'line-through text-slate-500' : 'text-slate-200'}`}>
                      {m.title}
                    </span>
                  </label>
                  <div className="flex items-center gap-2 flex-shrink-0">
                    {m.due_date && <span className="text-[10px] font-mono text-slate-500">{m.due_date}</span>}
                    <button
                      type="button"
                      onClick={() => handleRemoveMilestone(m.id)}
                      className="text-slate-500 hover:text-rose-400"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <div className="flex items-center gap-2 pt-1">
              <input
                type="text"
                value={newMilestoneTitle}
                onChange={e => setNewMilestoneTitle(e.target.value)}
                placeholder="New milestone..."
                className="flex-1 px-3 py-1.5 bg-surface-900 border border-slate-800 rounded text-xs text-slate-100 focus:outline-none focus:border-brand-500"
              />
              <input
                type="date"
                value={newMilestoneDue}
                onChange={e => setNewMilestoneDue(e.target.value)}
                className="px-2 py-1 bg-surface-900 border border-slate-800 rounded text-xs text-slate-300 font-mono"
              />
              <button
                type="button"
                onClick={handleAddMilestone}
                className="px-3 py-1.5 rounded bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-slate-200"
              >
                Add
              </button>
            </div>
          </div>

          {/* Skills Demonstrated linkage */}
          <div>
            <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1 font-mono">
              Skills Demonstrated (Link from Curriculum)
            </label>
            <div className="flex flex-wrap gap-1.5 mb-2">
              {formData.skills_demonstrated.map((sk, idx) => (
                <span
                  key={idx}
                  className="px-2.5 py-0.5 rounded bg-indigo-500/10 text-indigo-300 border border-indigo-500/20 text-xs font-mono flex items-center gap-1.5"
                >
                  {sk}
                  <button
                    type="button"
                    onClick={() => setFormData(p => ({ ...p, skills_demonstrated: p.skills_demonstrated.filter((_, i) => i !== idx) }))}
                    className="hover:text-rose-400"
                  >
                    ×
                  </button>
                </span>
              ))}
            </div>
            <select
              onChange={e => {
                if (!e.target.value) return;
                const skillName = e.target.value;
                if (!formData.skills_demonstrated.includes(skillName)) {
                  setFormData(p => ({ ...p, skills_demonstrated: [...p.skills_demonstrated, skillName] }));
                }
                e.target.value = '';
              }}
              defaultValue=""
              className="w-full px-3 py-2 bg-surface-950 border border-slate-800 rounded-lg text-xs text-slate-300 focus:outline-none focus:border-brand-500"
            >
              <option value="" disabled>Select skill from curriculum to link...</option>
              {skills.map(s => (
                <option key={s.id} value={s.skill_name}>{s.skill_name} ({s.parent_module})</option>
              ))}
            </select>
          </div>

          {/* Documentation Links */}
          <div className="p-4 rounded-xl bg-surface-950 border border-slate-800 space-y-3">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-200 font-mono block">
              Documentation & Architecture RFCs
            </span>
            <div className="space-y-1.5">
              {formData.documentation_links.map((doc, idx) => (
                <div key={idx} className="flex items-center justify-between p-2 rounded bg-surface-900 border border-slate-800 text-xs">
                  <div className="flex items-center gap-2 min-w-0">
                    <Link2 className="w-3.5 h-3.5 text-brand-400 flex-shrink-0" />
                    <span className="font-medium text-slate-200 truncate">{doc.title}</span>
                    <a href={doc.url} target="_blank" rel="noreferrer" className="text-slate-500 hover:text-brand-300 font-mono truncate text-[11px]">
                      {doc.url}
                    </a>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleRemoveDoc(idx)}
                    className="text-slate-500 hover:text-rose-400 flex-shrink-0"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))}
            </div>
            <div className="flex items-center gap-2 pt-1">
              <input
                type="text"
                value={newDocTitle}
                onChange={e => setNewDocTitle(e.target.value)}
                placeholder="Doc title (e.g. Architecture RFC)"
                className="flex-1 px-3 py-1.5 bg-surface-900 border border-slate-800 rounded text-xs text-slate-100 focus:outline-none focus:border-brand-500"
              />
              <input
                type="url"
                value={newDocUrl}
                onChange={e => setNewDocUrl(e.target.value)}
                placeholder="https://..."
                className="flex-1 px-3 py-1.5 bg-surface-900 border border-slate-800 rounded text-xs text-slate-100 focus:outline-none focus:border-brand-500 font-mono"
              />
              <button
                type="button"
                onClick={handleAddDoc}
                className="px-3 py-1.5 rounded bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-slate-200"
              >
                Add
              </button>
            </div>
          </div>

          {/* Submit */}
          <div className="flex items-center justify-end gap-3 pt-3 border-t border-slate-800">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-lg text-xs font-medium text-slate-400 hover:text-white hover:bg-slate-800"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2 rounded-lg text-xs font-semibold bg-brand-600 hover:bg-brand-500 text-white flex items-center gap-1.5 shadow-md shadow-brand-500/20"
            >
              <Save className="w-3.5 h-3.5" /> Save Project
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
