import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { LifeTrack, LifeTrackCategory } from '../../types';
import { 
  Sparkles, 
  Briefcase, 
  GraduationCap, 
  Gamepad2, 
  Music, 
  Dumbbell, 
  Heart, 
  Pause, 
  Play, 
  Plus, 
  CheckCircle2, 
  Circle, 
  Trash2, 
  Edit3, 
  Info,
  X
} from 'lucide-react';

const CATEGORY_ICONS: Partial<Record<LifeTrackCategory, React.ElementType>> = {
  'Career Development': Briefcase,
  'University': GraduationCap,
  'Game Development': Gamepad2,
  'Music and Creativity': Music,
  'Fitness': Dumbbell,
  'Personal Interests': Heart,
};

const CATEGORY_COLORS: Partial<Record<LifeTrackCategory, string>> = {
  'Career Development': '#8B9CCB',
  'University': '#82B99A',
  'Game Development': '#D8B779',
  'Music and Creativity': '#C7D2EE',
  'Fitness': '#82B99A',
  'Personal Interests': '#D8B779',
};

export const LifeTracksView: React.FC = () => {
  const { 
    lifeTracks, 
    toggleTrackStatus, 
    addTrackGoal, 
    toggleTrackGoal, 
    deleteTrackGoal, 
    updateTrack,
    addTrack
  } = useApp();

  const [activeTab, setActiveTab] = useState<'all' | 'active' | 'paused'>('all');
  const [newGoalInputs, setNewGoalInputs] = useState<Record<string, string>>({});
  const [pauseModalTrack, setPauseModalTrack] = useState<LifeTrack | null>(null);
  const [editingNotesId, setEditingNotesId] = useState<string | null>(null);
  const [notesInput, setNotesInput] = useState('');

  // New Track modal
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [newTrackName, setNewTrackName] = useState('');
  const [newTrackCategory, setNewTrackCategory] = useState<LifeTrackCategory>('Personal Interests');
  const [newTrackDescription, setNewTrackDescription] = useState('');

  const filteredTracks = lifeTracks.filter(track => {
    if (activeTab === 'active') return track.status === 'Active';
    if (activeTab === 'paused') return track.status === 'Paused';
    return true;
  });

  const activeCount = lifeTracks.filter(t => t.status === 'Active').length;
  const pausedCount = lifeTracks.filter(t => t.status === 'Paused').length;

  const handleGoalSubmit = (trackId: string, e: React.FormEvent) => {
    e.preventDefault();
    const text = (newGoalInputs[trackId] || '').trim();
    if (!text) return;
    addTrackGoal(trackId, text);
    setNewGoalInputs(prev => ({ ...prev, [trackId]: '' }));
  };

  const handlePauseResume = (track: LifeTrack) => {
    if (track.status === 'Active') {
      setPauseModalTrack(track);
    } else {
      toggleTrackStatus(track.id);
    }
  };

  const handleConfirmPause = () => {
    if (pauseModalTrack) {
      toggleTrackStatus(pauseModalTrack.id);
      setPauseModalTrack(null);
    }
  };

  const handleSaveNotes = (trackId: string) => {
    updateTrack(trackId, { reflection_notes: notesInput });
    setEditingNotesId(null);
  };

  const handleCreateTrack = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTrackName.trim()) return;

    addTrack({
      category: newTrackCategory,
      name: newTrackName.trim(),
      description: newTrackDescription.trim() || 'Personal development space',
      status: 'Active',
      accent_color: CATEGORY_COLORS[newTrackCategory] || '#8B9CCB',
      current_focus: '',
      goals: [],
      reflection_notes: '',
    });

    setNewTrackName('');
    setNewTrackDescription('');
    setIsAddModalOpen(false);
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto pb-12">
      {/* Header Banner */}
      <div className="p-6 rounded-2xl bg-bg-card border border-slate-800/80 shadow-sm">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1.5 max-w-2xl">
            <div className="flex items-center gap-2">
              <span className="px-2.5 py-0.5 rounded-md text-[11px] font-mono font-semibold bg-accent-muted/15 text-accent-muted border border-accent-muted/20 flex items-center gap-1">
                <Sparkles className="w-3 h-3" />
                Flexible Ambition
              </span>
              <span className="text-xs text-text-secondary font-mono">Multidimensional Growth</span>
            </div>
            <h1 className="text-2xl font-bold text-text-primary tracking-tight">Life Tracks</h1>
            <p className="text-sm text-text-secondary leading-relaxed">
              You are more than your job title. Academics, fitness, creative projects, and hobbies deserve space without guilt. 
              Pause any track when you need to focus, and resume whenever you're ready — without losing a single step of progress.
            </p>
          </div>

          <div className="flex items-center gap-2.5 flex-shrink-0">
            <button
              onClick={() => setIsAddModalOpen(true)}
              className="px-4 py-2.5 rounded-xl bg-accent-muted/20 hover:bg-accent-muted/30 text-accent-muted border border-accent-muted/30 text-xs font-semibold flex items-center gap-2 transition-all"
            >
              <Plus className="w-4 h-4" />
              New Life Track
            </button>
          </div>
        </div>

        <div className="mt-4 pt-4 border-t border-slate-800/60 flex flex-wrap items-center gap-4 text-xs text-text-secondary">
          <div className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-accent-success" />
            <span><strong>{activeCount}</strong> active areas</span>
          </div>
          <span className="text-slate-600">•</span>
          <div className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-slate-500" />
            <span><strong>{pausedCount}</strong> paused peacefully</span>
          </div>
          <span className="text-slate-600">•</span>
          <span className="italic text-slate-400">"Consistency matters more than intensity. Rest is sustainable growth."</span>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex items-center gap-2">
        {(['all', 'active', 'paused'] as const).map(tab => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors capitalize ${
              activeTab === tab
                ? 'bg-bg-elevated text-text-primary border border-slate-700'
                : 'text-text-secondary hover:text-text-primary hover:bg-bg-card'
            }`}
          >
            {tab === 'all' ? `All Tracks (${lifeTracks.length})` : tab === 'active' ? `Active (${activeCount})` : `Paused (${pausedCount})`}
          </button>
        ))}
      </div>

      {/* Tracks Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {filteredTracks.map(track => {
          const Icon = CATEGORY_ICONS[track.category] || Heart;
          const isPaused = track.status === 'Paused';
          const completedGoals = track.goals.filter(g => g.completed).length;
          const color = track.accent_color || '#8B9CCB';

          return (
            <div
              key={track.id}
              className={`rounded-2xl border flex flex-col ${
                isPaused
                  ? 'bg-bg-card/60 border-slate-800/60 opacity-90'
                  : 'bg-bg-card border-slate-800 hover:border-slate-700/80 shadow-sm'
              }`}
            >
              <div className="flex-1">
                {/* Header */}
                <div className="p-5 border-b border-slate-800/60">
                  <div className="flex items-start justify-between gap-3 mb-2">
                    <div className="flex items-center gap-2.5">
                      <div
                        className="w-9 h-9 rounded-xl flex items-center justify-center"
                        style={{ backgroundColor: `${color}20`, color }}
                      >
                        <Icon className="w-4 h-4" />
                      </div>
                      <div>
                        <h3 className="text-sm font-bold text-text-primary">{track.name}</h3>
                        <p className="text-[11px] text-text-secondary line-clamp-1">{track.category}</p>
                      </div>
                    </div>

                    {isPaused ? (
                      <span className="px-2 py-0.5 rounded-full text-[10px] font-mono font-medium bg-slate-800 text-slate-400 border border-slate-700 flex-shrink-0">
                        Paused
                      </span>
                    ) : (
                      <span className="px-2 py-0.5 rounded-full text-[10px] font-mono font-medium bg-accent-success/15 text-accent-success border border-accent-success/30 flex-shrink-0 flex items-center gap-1">
                        <span className="w-1.5 h-1.5 rounded-full bg-accent-success" />
                        Active
                      </span>
                    )}
                  </div>

                  <p className="text-[11px] text-text-secondary line-clamp-2 mt-1">{track.description}</p>

                  {track.current_focus && !isPaused && (
                    <div className="mt-2 p-2 rounded-lg bg-bg-secondary/60 border border-slate-800/50 text-[11px] text-text-secondary">
                      <span className="text-accent-warm font-semibold">Now: </span>
                      {track.current_focus}
                    </div>
                  )}
                </div>

                {/* Goals Section */}
                <div className="p-5 space-y-3">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-semibold text-text-primary text-[11px] uppercase tracking-wider font-mono">
                      Intentions
                    </span>
                    <span className="text-[11px] font-mono text-text-secondary">
                      {completedGoals} / {track.goals.length}
                    </span>
                  </div>

                  <div className="space-y-1.5 max-h-44 overflow-y-auto pr-1">
                    {track.goals.length === 0 ? (
                      <p className="text-[11px] text-slate-500 italic py-2">
                        No intentions set yet. Add one below.
                      </p>
                    ) : (
                      track.goals.map(goal => (
                        <div
                          key={goal.id}
                          className="flex items-center justify-between gap-2 p-2 rounded-lg bg-bg-secondary/50 hover:bg-bg-secondary border border-slate-800/60 group text-xs"
                        >
                          <button
                            type="button"
                            onClick={() => toggleTrackGoal(track.id, goal.id)}
                            className="flex items-center gap-2 text-left min-w-0 flex-1"
                          >
                            {goal.completed ? (
                              <CheckCircle2 className="w-3.5 h-3.5 text-accent-success flex-shrink-0" />
                            ) : (
                              <Circle className="w-3.5 h-3.5 text-slate-500 flex-shrink-0" />
                            )}
                            <span className={`truncate ${goal.completed ? 'line-through text-slate-500' : 'text-text-primary'}`}>
                              {goal.text}
                            </span>
                          </button>
                          <button
                            type="button"
                            onClick={() => deleteTrackGoal(track.id, goal.id)}
                            className="text-slate-600 hover:text-rose-400 opacity-0 group-hover:opacity-100 transition-opacity p-0.5"
                          >
                            <Trash2 className="w-3 h-3" />
                          </button>
                        </div>
                      ))
                    )}
                  </div>

                  <form onSubmit={(e) => handleGoalSubmit(track.id, e)} className="flex items-center gap-2 pt-1">
                    <input
                      type="text"
                      placeholder="Add an intention..."
                      value={newGoalInputs[track.id] || ''}
                      onChange={(e) => setNewGoalInputs(prev => ({ ...prev, [track.id]: e.target.value }))}
                      className="flex-1 bg-bg-secondary border border-slate-800 rounded-lg px-2.5 py-1.5 text-xs text-text-primary placeholder-slate-500 focus:outline-none focus:border-accent-muted"
                    />
                    <button
                      type="submit"
                      disabled={!newGoalInputs[track.id]?.trim()}
                      className="p-1.5 rounded-lg bg-bg-elevated hover:bg-slate-700 text-slate-300 disabled:opacity-40 transition-colors"
                    >
                      <Plus className="w-3.5 h-3.5" />
                    </button>
                  </form>
                </div>

                {/* Reflection Notes */}
                <div className="px-5 pb-4">
                  {editingNotesId === track.id ? (
                    <div className="space-y-2">
                      <textarea
                        rows={2}
                        value={notesInput}
                        onChange={(e) => setNotesInput(e.target.value)}
                        placeholder="Thoughts, context, or progress notes..."
                        className="w-full bg-bg-secondary border border-slate-700 rounded-lg p-2 text-xs text-text-primary placeholder-slate-500 focus:outline-none focus:border-accent-muted resize-none"
                      />
                      <div className="flex items-center justify-end gap-2">
                        <button type="button" onClick={() => setEditingNotesId(null)} className="px-2 py-1 rounded text-[11px] text-text-secondary hover:text-text-primary">
                          Cancel
                        </button>
                        <button type="button" onClick={() => handleSaveNotes(track.id)} className="px-2.5 py-1 rounded bg-accent-muted text-bg-main text-[11px] font-semibold">
                          Save
                        </button>
                      </div>
                    </div>
                  ) : (
                    <div
                      onClick={() => { setEditingNotesId(track.id); setNotesInput(track.reflection_notes || ''); }}
                      className="p-2 rounded-lg bg-bg-secondary/40 border border-slate-800/40 text-[11px] text-text-secondary cursor-pointer hover:border-slate-700 flex items-start justify-between gap-2"
                    >
                      <p className="line-clamp-2 italic">
                        {track.reflection_notes || 'Click to add personal reflection notes...'}
                      </p>
                      <Edit3 className="w-3 h-3 text-slate-500 flex-shrink-0 mt-0.5" />
                    </div>
                  )}
                </div>
              </div>

              {/* Footer Action */}
              <div className="p-4 border-t border-slate-800/60 bg-bg-secondary/30 rounded-b-2xl flex items-center justify-between">
                <span className="text-[10px] font-mono text-slate-500">Updated {track.updated_at}</span>

                {isPaused ? (
                  <button
                    type="button"
                    onClick={() => handlePauseResume(track)}
                    className="px-3 py-1.5 rounded-lg bg-accent-success/15 hover:bg-accent-success/25 text-accent-success border border-accent-success/30 text-xs font-medium flex items-center gap-1.5 transition-colors"
                  >
                    <Play className="w-3.5 h-3.5" />
                    Resume Track
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => handlePauseResume(track)}
                    className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-750 text-slate-300 hover:text-white border border-slate-700 text-xs font-medium flex items-center gap-1.5 transition-colors"
                  >
                    <Pause className="w-3.5 h-3.5 text-slate-400" />
                    Pause Peacefully
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Pause Confirmation Modal */}
      {pauseModalTrack && (
        <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="w-full max-w-md bg-bg-card border border-slate-800 rounded-2xl p-6 space-y-4 shadow-xl">
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-accent-warm/15 text-accent-warm flex items-center justify-center">
                  <Pause className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-text-primary">Pause {pauseModalTrack.name}</h3>
                  <p className="text-xs text-text-secondary">Progress without punishment</p>
                </div>
              </div>
              <button onClick={() => setPauseModalTrack(null)} className="text-slate-400 hover:text-white">
                <X className="w-4 h-4" />
              </button>
            </div>

            <p className="text-xs text-text-secondary leading-relaxed">
              Pausing this track puts it on hold without any guilt. All your progress is preserved exactly as it is. 
              You can resume when the season is right — there is no penalty for honoring your limits.
            </p>

            <div className="flex items-center justify-end gap-2.5 pt-2">
              <button type="button" onClick={() => setPauseModalTrack(null)} className="px-3.5 py-2 rounded-lg text-xs font-medium text-text-secondary hover:text-text-primary">
                Cancel
              </button>
              <button type="button" onClick={handleConfirmPause} className="px-4 py-2 rounded-lg bg-accent-warm text-bg-main text-xs font-semibold hover:opacity-90 transition-opacity">
                Confirm Pause
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Add New Track Modal */}
      {isAddModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4">
          <form onSubmit={handleCreateTrack} className="w-full max-w-md bg-bg-card border border-slate-800 rounded-2xl p-6 space-y-4 shadow-xl">
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-accent-muted/15 text-accent-muted flex items-center justify-center">
                  <Sparkles className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-text-primary">Create New Life Track</h3>
                  <p className="text-xs text-text-secondary">Track any life dimension that matters to you</p>
                </div>
              </div>
              <button type="button" onClick={() => setIsAddModalOpen(false)} className="text-slate-400 hover:text-white">
                <X className="w-4 h-4" />
              </button>
            </div>

            <div>
              <label className="text-[11px] font-mono text-slate-400 uppercase tracking-wider block mb-1">Track Name *</label>
              <input
                type="text"
                required
                value={newTrackName}
                onChange={(e) => setNewTrackName(e.target.value)}
                placeholder="e.g., Reading Philosophy, Marathon Training"
                className="w-full bg-bg-secondary border border-slate-700 rounded-lg p-2.5 text-xs text-text-primary placeholder-slate-500 focus:outline-none focus:border-accent-muted"
              />
            </div>

            <div>
              <label className="text-[11px] font-mono text-slate-400 uppercase tracking-wider block mb-1">Category</label>
              <select
                value={newTrackCategory}
                onChange={(e) => setNewTrackCategory(e.target.value as LifeTrackCategory)}
                className="w-full bg-bg-secondary border border-slate-700 rounded-lg p-2.5 text-xs text-text-primary focus:outline-none focus:border-accent-muted"
              >
                <option value="Career Development">Career Development</option>
                <option value="University">University & Academics</option>
                <option value="Game Development">Game Development</option>
                <option value="Music and Creativity">Music & Creativity</option>
                <option value="Fitness">Fitness & Health</option>
                <option value="Personal Interests">Personal Interests</option>
              </select>
            </div>

            <div>
              <label className="text-[11px] font-mono text-slate-400 uppercase tracking-wider block mb-1">Description</label>
              <input
                type="text"
                value={newTrackDescription}
                onChange={(e) => setNewTrackDescription(e.target.value)}
                placeholder="Brief description of this ambition area"
                className="w-full bg-bg-secondary border border-slate-700 rounded-lg p-2.5 text-xs text-text-primary placeholder-slate-500 focus:outline-none focus:border-accent-muted"
              />
            </div>

            <div className="flex items-center justify-end gap-2.5 pt-2">
              <button type="button" onClick={() => setIsAddModalOpen(false)} className="px-3.5 py-2 rounded-lg text-xs font-medium text-text-secondary hover:text-text-primary">
                Cancel
              </button>
              <button type="submit" className="px-4 py-2 rounded-lg bg-accent-muted text-bg-main text-xs font-semibold hover:opacity-90 transition-opacity">
                Create Track
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};
