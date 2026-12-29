import React, { useState, useMemo } from 'react';
import { useApp } from '../../context/AppContext';
import { Resource, ResourceType } from '../../types';
import { 
  BookOpen, 
  Plus, 
  Search, 
  ExternalLink, 
  Edit3, 
  Trash2, 
  CheckCircle2, 
  Clock, 
  Tag, 
  Layers 
} from 'lucide-react';
import { ResourceModal } from './ResourceModal';

export const ResourcesView: React.FC = () => {
  const { resources, deleteResource, updateResource } = useApp();

  const [modalOpen, setModalOpen] = useState(false);
  const [editingResource, setEditingResource] = useState<Resource | null>(null);

  const [search, setSearch] = useState('');
  const [typeFilter, setTypeFilter] = useState('all');
  const [pricingFilter, setPricingFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');

  const filteredResources = useMemo(() => {
    return resources.filter(res => {
      const matchesSearch = 
        res.title.toLowerCase().includes(search.toLowerCase()) ||
        res.platform.toLowerCase().includes(search.toLowerCase()) ||
        res.associated_skill.toLowerCase().includes(search.toLowerCase()) ||
        res.personal_notes.toLowerCase().includes(search.toLowerCase());

      const matchesType = typeFilter === 'all' || res.resource_type === typeFilter;
      const matchesPricing = pricingFilter === 'all' || res.pricing === pricingFilter;
      const matchesStatus = statusFilter === 'all' || res.completion_status === statusFilter;

      return matchesSearch && matchesType && matchesPricing && matchesStatus;
    });
  }, [resources, search, typeFilter, pricingFilter, statusFilter]);

  const handleEdit = (res: Resource) => {
    setEditingResource(res);
    setModalOpen(true);
  };

  const handleNew = () => {
    setEditingResource(null);
    setModalOpen(true);
  };

  const handleDelete = (id: string, title: string) => {
    if (window.confirm(`Delete resource "${title}"?`)) {
      deleteResource(id);
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'Completed': return 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20';
      case 'In Progress': return 'bg-indigo-500/10 text-indigo-400 border-indigo-500/20';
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
              <BookOpen className="w-5 h-5 text-brand-400" />
              Curated Resource Library
            </h2>
            <span className="text-xs font-mono px-2 py-0.5 rounded bg-brand-500/10 text-brand-300 border border-brand-500/20">
              {resources.length} items
            </span>
          </div>
          <p className="text-xs text-slate-400 mt-1 max-w-2xl leading-relaxed">
            Central repository of highest-signal books, official documentations, engineering deep dives, and courses linked directly to curriculum topics.
          </p>
        </div>

        <button
          onClick={handleNew}
          className="px-4 py-2.5 rounded-lg bg-brand-600 hover:bg-brand-500 text-white text-xs font-semibold flex items-center gap-1.5 shadow-md shadow-brand-500/20 transition-all flex-shrink-0"
        >
          <Plus className="w-4 h-4" /> Add Resource
        </button>
      </div>

      {/* Filters Bar */}
      <div className="p-4 rounded-xl bg-surface-900 border border-slate-800 flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Search by title, author, platform or concept..."
            className="w-full pl-8 pr-3 py-2 bg-surface-950 border border-slate-800 rounded-lg text-xs text-slate-100 placeholder:text-slate-500 focus:outline-none focus:border-brand-500"
          />
        </div>

        <select
          value={typeFilter}
          onChange={e => setTypeFilter(e.target.value)}
          className="px-3 py-2 bg-surface-950 border border-slate-800 rounded-lg text-xs text-slate-300 focus:outline-none focus:border-brand-500"
        >
          <option value="all">All Resource Types</option>
          <option value="Documentation">Documentation</option>
          <option value="Book">Book</option>
          <option value="Course">Course</option>
          <option value="Video">Video</option>
          <option value="Article">Article</option>
          <option value="Practice platform">Practice Platform</option>
          <option value="Project reference">Project Reference</option>
        </select>

        <select
          value={pricingFilter}
          onChange={e => setPricingFilter(e.target.value)}
          className="px-3 py-2 bg-surface-950 border border-slate-800 rounded-lg text-xs text-slate-300 focus:outline-none focus:border-brand-500 font-mono"
        >
          <option value="all">All Pricing</option>
          <option value="Free">Free</option>
          <option value="Paid">Paid</option>
        </select>

        <select
          value={statusFilter}
          onChange={e => setStatusFilter(e.target.value)}
          className="px-3 py-2 bg-surface-950 border border-slate-800 rounded-lg text-xs text-slate-300 focus:outline-none focus:border-brand-500"
        >
          <option value="all">All Statuses</option>
          <option value="Not Started">Not Started</option>
          <option value="In Progress">In Progress</option>
          <option value="Completed">Completed</option>
        </select>
      </div>

      {/* Resources Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredResources.length === 0 ? (
          <div className="col-span-full py-12 text-center text-slate-500 italic bg-surface-900 rounded-xl border border-slate-800">
            No resources match your active filter settings.
          </div>
        ) : (
          filteredResources.map(res => (
            <div
              key={res.id}
              className="p-5 rounded-xl bg-surface-900 border border-slate-800 hover:border-slate-700/80 transition-all flex flex-col justify-between space-y-4"
            >
              <div className="space-y-3">
                <div className="flex items-start justify-between gap-2">
                  <div className="space-y-1 min-w-0">
                    <span className="text-[10px] font-mono uppercase tracking-wider text-slate-400 block">
                      {res.platform} • {res.resource_type}
                    </span>
                    <h3 className="text-sm font-bold text-slate-100 hover:text-brand-300 transition-colors line-clamp-1">
                      {res.title}
                    </h3>
                  </div>

                  <span className={`text-[10px] font-mono px-2 py-0.5 rounded border font-semibold flex-shrink-0 ${
                    res.pricing === 'Free' ? 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20' : 'text-amber-400 bg-amber-500/10 border-amber-500/20'
                  }`}>
                    {res.pricing}
                  </span>
                </div>

                <p className="text-xs text-slate-400 line-clamp-2 leading-relaxed">
                  {res.personal_notes || 'No personal notes attached.'}
                </p>

                {/* Associated Skill tag */}
                <div className="flex items-center gap-1.5 text-xs text-brand-300 font-mono">
                  <Tag className="w-3.5 h-3.5 text-brand-400 flex-shrink-0" />
                  <span className="truncate">{res.associated_skill}</span>
                </div>
              </div>

              {/* Card Footer: Status & Links */}
              <div className="pt-3 border-t border-slate-800/80 flex items-center justify-between gap-2">
                <select
                  value={res.completion_status}
                  onChange={e => updateResource(res.id, { completion_status: e.target.value as any })}
                  className={`text-[10px] font-mono px-2 py-1 rounded border font-semibold bg-surface-950 focus:outline-none ${getStatusBadge(res.completion_status)}`}
                >
                  <option value="Not Started">Not Started</option>
                  <option value="In Progress">In Progress</option>
                  <option value="Completed">Completed</option>
                </select>

                <div className="flex items-center gap-1">
                  <a
                    href={res.url}
                    target="_blank"
                    rel="noreferrer"
                    className="p-1.5 rounded-lg bg-surface-950 hover:bg-slate-800 border border-slate-800 text-slate-300 hover:text-white transition-colors"
                    title="Open link in new tab"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                  <button
                    onClick={() => handleEdit(res)}
                    className="p-1.5 rounded-lg bg-surface-950 hover:bg-slate-800 border border-slate-800 text-slate-400 hover:text-white transition-colors"
                    title="Edit resource"
                  >
                    <Edit3 className="w-3.5 h-3.5" />
                  </button>
                  <button
                    onClick={() => handleDelete(res.id, res.title)}
                    className="p-1.5 rounded-lg bg-surface-950 hover:bg-slate-800 border border-slate-800 text-slate-400 hover:text-rose-400 transition-colors"
                    title="Delete resource"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      <ResourceModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        initialResource={editingResource}
      />
    </div>
  );
};
