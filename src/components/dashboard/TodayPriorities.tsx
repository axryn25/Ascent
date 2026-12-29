import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { 
  CheckCircle2, 
  Circle, 
  Plus, 
  Trash2, 
  Calendar, 
  Sparkles, 
  ExternalLink 
} from 'lucide-react';

export const TodayPriorities: React.FC = () => {
  const { 
    todayPriorities, 
    togglePriority, 
    addPriority, 
    deletePriority, 
    openSkillModal, 
    skills,
    setActiveSection 
  } = useApp();

  const [newTitle, setNewTitle] = useState('');
  const [newCategory, setNewCategory] = useState('DSA Practice');

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim()) return;
    addPriority(newTitle.trim(), newCategory);
    setNewTitle('');
  };

  const handleLinkedAction = (linkedType?: string, linkedId?: string) => {
    if (linkedType === 'skill' && linkedId) {
      const found = skills.find(s => s.id === linkedId);
      if (found) openSkillModal(found);
    } else if (linkedType === 'dsa') {
      setActiveSection('dsa');
    } else if (linkedType === 'projects') {
      setActiveSection('projects');
    } else if (linkedType === 'planner') {
      setActiveSection('planner');
    }
  };

  const completedCount = todayPriorities.filter(p => p.completed).length;

  return (
    <div className="p-6 rounded-2xl bg-bg-card border border-slate-800/80 shadow-sm flex flex-col justify-between h-full space-y-4">
      <div>
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-2">
            <span className="p-1.5 rounded-lg bg-accent-muted/15 text-accent-muted">
              <Calendar className="w-4 h-4" />
            </span>
            <div>
              <h3 className="text-sm font-bold text-text-primary">Suggested Next Actions</h3>
              <p className="text-[11px] text-text-secondary">A small, intentional focus for today</p>
            </div>
          </div>
          <span className="text-[11px] font-mono px-2 py-0.5 rounded-md bg-bg-secondary text-text-secondary border border-slate-800">
            {completedCount} / {todayPriorities.length} done
          </span>
        </div>

        {/* Priorities List */}
        <div className="space-y-2 max-h-52 overflow-y-auto pr-1 pt-1">
          {todayPriorities.length === 0 ? (
            <div className="text-center py-6 px-4 rounded-xl bg-bg-secondary/40 border border-slate-800/50">
              <p className="text-xs text-text-secondary italic">
                No active tasks pending. Enjoy the clarity or add a single small intention below.
              </p>
            </div>
          ) : (
            todayPriorities.map(item => (
              <div
                key={item.id}
                className={`p-2.5 rounded-xl border flex items-center justify-between gap-3 transition-all ${
                  item.completed
                    ? 'bg-bg-secondary/40 border-slate-800/40 text-slate-500'
                    : 'bg-bg-secondary border-slate-800/80 hover:border-slate-700 text-text-primary'
                }`}
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <button
                    type="button"
                    onClick={() => togglePriority(item.id)}
                    className="flex-shrink-0 text-slate-500 hover:text-accent-success transition-colors"
                  >
                    {item.completed ? (
                      <CheckCircle2 className="w-4 h-4 text-accent-success" />
                    ) : (
                      <Circle className="w-4 h-4" />
                    )}
                  </button>
                  <div className="min-w-0">
                    <p className={`text-xs font-medium truncate ${item.completed ? 'line-through text-slate-500' : 'text-text-primary'}`}>
                      {item.title}
                    </p>
                    <span className="text-[10px] font-mono text-text-secondary block">{item.category}</span>
                  </div>
                </div>

                <div className="flex items-center gap-1.5 flex-shrink-0">
                  {item.linkedType && (
                    <button
                      type="button"
                      onClick={() => handleLinkedAction(item.linkedType, item.linkedId)}
                      className="p-1 rounded text-text-secondary hover:text-accent-muted hover:bg-bg-elevated"
                      title="Jump to associated module"
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => deletePriority(item.id)}
                    className="p-1 rounded text-slate-500 hover:text-rose-400 hover:bg-bg-elevated"
                    title="Remove task"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      {/* Add Priority Form */}
      <form onSubmit={handleAdd} className="pt-3 border-t border-slate-800/70 flex items-center gap-2">
        <input
          type="text"
          value={newTitle}
          onChange={e => setNewTitle(e.target.value)}
          placeholder="Add a small intention..."
          className="flex-1 px-3 py-1.5 bg-bg-secondary border border-slate-800 rounded-lg text-xs text-text-primary placeholder:text-slate-500 focus:outline-none focus:border-accent-muted"
        />
        <select
          value={newCategory}
          onChange={e => setNewCategory(e.target.value)}
          className="px-2 py-1.5 bg-bg-secondary border border-slate-800 rounded-lg text-xs text-text-secondary focus:outline-none focus:border-accent-muted"
        >
          <option value="DSA Practice">DSA</option>
          <option value="Java">Java</option>
          <option value="SQL/DBMS">SQL</option>
          <option value="Backend">Backend</option>
          <option value="Applied AI">AI</option>
          <option value="Project Work">Project</option>
        </select>
        <button
          type="submit"
          className="p-1.5 rounded-lg bg-accent-muted text-bg-main font-semibold hover:opacity-90 transition-opacity"
          title="Add task"
        >
          <Plus className="w-4 h-4" />
        </button>
      </form>
    </div>
  );
};
