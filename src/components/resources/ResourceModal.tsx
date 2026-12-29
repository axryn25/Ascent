import React, { useState, useEffect } from 'react';
import { useApp } from '../../context/AppContext';
import { Resource, ResourceType } from '../../types';
import { X, Save, BookOpen } from 'lucide-react';

interface ResourceModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialResource?: Resource | null;
}

export const ResourceModal: React.FC<ResourceModalProps> = ({ isOpen, onClose, initialResource }) => {
  const { addResource, updateResource, skills } = useApp();

  const [formData, setFormData] = useState<Omit<Resource, 'id'>>({
    title: '',
    url: '',
    platform: 'Web',
    associated_skill: 'Object-oriented programming',
    resource_type: 'Documentation',
    pricing: 'Free',
    completion_status: 'Not Started',
    personal_notes: ''
  });

  useEffect(() => {
    if (initialResource) {
      setFormData({
        title: initialResource.title,
        url: initialResource.url,
        platform: initialResource.platform,
        associated_skill: initialResource.associated_skill,
        resource_type: initialResource.resource_type,
        pricing: initialResource.pricing,
        completion_status: initialResource.completion_status,
        personal_notes: initialResource.personal_notes
      });
    } else {
      setFormData({
        title: '',
        url: '',
        platform: 'Web',
        associated_skill: skills[0]?.skill_name || 'Java Programming',
        resource_type: 'Documentation',
        pricing: 'Free',
        completion_status: 'Not Started',
        personal_notes: ''
      });
    }
  }, [initialResource, isOpen, skills]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.title.trim()) return;

    if (initialResource) {
      updateResource(initialResource.id, formData);
    } else {
      addResource(formData);
    }
    onClose();
  };

  const resourceTypes: ResourceType[] = [
    'Documentation',
    'Course',
    'Video',
    'Article',
    'Book',
    'Practice platform',
    'Project reference'
  ];

  return (
    <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-surface-900 border border-slate-800 rounded-xl max-w-lg w-full shadow-2xl overflow-hidden animate-scale-in">
        <div className="px-6 py-4 border-b border-slate-800 flex items-center justify-between bg-surface-950/40">
          <div className="flex items-center gap-2">
            <BookOpen className="w-5 h-5 text-brand-400" />
            <h3 className="text-base font-bold text-white">
              {initialResource ? 'Edit Learning Resource' : 'Save New Resource'}
            </h3>
          </div>
          <button 
            onClick={onClose}
            className="text-slate-400 hover:text-white p-1 rounded-md hover:bg-slate-800"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4 max-h-[75vh] overflow-y-auto">
          <div>
            <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1 font-mono">
              Title *
            </label>
            <input
              type="text"
              required
              value={formData.title}
              onChange={e => setFormData({ ...formData, title: e.target.value })}
              placeholder="e.g. Effective Java 3rd Edition"
              className="w-full px-3.5 py-2 bg-surface-950 border border-slate-800 rounded-lg text-xs text-slate-100 focus:outline-none focus:border-brand-500"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1 font-mono">
              Resource URL
            </label>
            <input
              type="url"
              required
              value={formData.url}
              onChange={e => setFormData({ ...formData, url: e.target.value })}
              placeholder="https://..."
              className="w-full px-3.5 py-2 bg-surface-950 border border-slate-800 rounded-lg text-xs text-slate-100 focus:outline-none focus:border-brand-500 font-mono"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1 font-mono">
                Platform / Publisher
              </label>
              <input
                type="text"
                value={formData.platform}
                onChange={e => setFormData({ ...formData, platform: e.target.value })}
                placeholder="YouTube, O'Reilly, Coursera..."
                className="w-full px-3 py-2 bg-surface-950 border border-slate-800 rounded-lg text-xs text-slate-100 focus:outline-none focus:border-brand-500"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1 font-mono">
                Resource Type
              </label>
              <select
                value={formData.resource_type}
                onChange={e => setFormData({ ...formData, resource_type: e.target.value as ResourceType })}
                className="w-full px-3 py-2 bg-surface-950 border border-slate-800 rounded-lg text-xs text-slate-100 focus:outline-none focus:border-brand-500"
              >
                {resourceTypes.map(t => (
                  <option key={t} value={t}>{t}</option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1 font-mono">
                Pricing
              </label>
              <select
                value={formData.pricing}
                onChange={e => setFormData({ ...formData, pricing: e.target.value as 'Free' | 'Paid' })}
                className="w-full px-3 py-2 bg-surface-950 border border-slate-800 rounded-lg text-xs text-slate-100 focus:outline-none focus:border-brand-500 font-mono"
              >
                <option value="Free">Free</option>
                <option value="Paid">Paid</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1 font-mono">
                Completion Status
              </label>
              <select
                value={formData.completion_status}
                onChange={e => setFormData({ ...formData, completion_status: e.target.value as any })}
                className="w-full px-3 py-2 bg-surface-950 border border-slate-800 rounded-lg text-xs text-slate-100 focus:outline-none focus:border-brand-500"
              >
                <option value="Not Started">Not Started</option>
                <option value="In Progress">In Progress</option>
                <option value="Completed">Completed</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1 font-mono">
              Associated Curriculum Skill
            </label>
            <select
              value={formData.associated_skill}
              onChange={e => setFormData({ ...formData, associated_skill: e.target.value })}
              className="w-full px-3 py-2 bg-surface-950 border border-slate-800 rounded-lg text-xs text-slate-100 focus:outline-none focus:border-brand-500"
            >
              {skills.map(s => (
                <option key={s.id} value={s.skill_name}>{s.skill_name} ({s.parent_module})</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1 font-mono">
              Personal Notes & Chapter Highlights
            </label>
            <textarea
              rows={3}
              value={formData.personal_notes}
              onChange={e => setFormData({ ...formData, personal_notes: e.target.value })}
              placeholder="Key chapters to read, notable timestamps, practical takeaways..."
              className="w-full px-3.5 py-2.5 bg-surface-950 border border-slate-800 rounded-lg text-xs text-slate-100 placeholder:text-slate-500 focus:outline-none focus:border-brand-500"
            />
          </div>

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
              <Save className="w-3.5 h-3.5" /> Save Resource
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
