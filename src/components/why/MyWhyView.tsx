import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { 
  Compass, 
  Sparkles, 
  FolderGit2, 
  Heart, 
  BookOpen, 
  Plus, 
  Trash2, 
  Edit3, 
  Check, 
  Save, 
  ExternalLink,
  Quote,
  Lightbulb,
  Music,
  Code2,
  FileText
} from 'lucide-react';
import { CreationCategory } from '../../types';

export const MyWhyView: React.FC = () => {
  const { 
    myWhy, 
    updateNorthStar, 
    addBreakthrough, 
    deleteBreakthrough,
    addCreation,
    deleteCreation,
    addImpact,
    deleteImpact,
    addReflection,
    deleteReflection
  } = useApp();

  const [activeTab, setActiveTab] = useState<'all' | 'northstar' | 'breakthroughs' | 'creations' | 'impact' | 'reflections'>('all');

  // Modal forms states
  const [editingNorthStar, setEditingNorthStar] = useState(false);
  const [nsStatement, setNsStatement] = useState(myWhy.northStar.statement);
  const [nsWho, setNsWho] = useState(myWhy.northStar.who_i_serve);
  const [nsNotes, setNsNotes] = useState(myWhy.northStar.vision_notes);
  const [newValText, setNewValText] = useState('');

  // Breakthrough form modal
  const [showAddBt, setShowAddBt] = useState(false);
  const [btTitle, setBtTitle] = useState('');
  const [btTopic, setBtTopic] = useState('');
  const [btStory, setBtStory] = useState('');
  const [btTakeaway, setBtTakeaway] = useState('');

  // Creation form modal
  const [showAddCr, setShowAddCr] = useState(false);
  const [crTitle, setCrTitle] = useState('');
  const [crCategory, setCrCategory] = useState<CreationCategory>('Code & Software');
  const [crDesc, setCrDesc] = useState('');
  const [crLink, setCrLink] = useState('');

  // Impact form modal
  const [showAddImp, setShowAddImp] = useState(false);
  const [impTitle, setImpTitle] = useState('');
  const [impStory, setImpStory] = useState('');
  const [impBeneficiary, setImpBeneficiary] = useState('');

  // Reflection form modal
  const [showAddRef, setShowAddRef] = useState(false);
  const [refTitle, setRefTitle] = useState('');
  const [refContent, setRefContent] = useState('');
  const [refMood, setRefMood] = useState<'grounded' | 'energized' | 'resting' | 'thoughtful' | 'curious'>('grounded');

  const handleSaveNorthStar = (e: React.FormEvent) => {
    e.preventDefault();
    updateNorthStar({
      statement: nsStatement,
      who_i_serve: nsWho,
      vision_notes: nsNotes
    });
    setEditingNorthStar(false);
  };

  const handleAddValue = () => {
    if (!newValText.trim()) return;
    updateNorthStar({
      core_values: [...myWhy.northStar.core_values, newValText.trim()]
    });
    setNewValText('');
  };

  const handleRemoveValue = (index: number) => {
    updateNorthStar({
      core_values: myWhy.northStar.core_values.filter((_, i) => i !== index)
    });
  };

  const handleCreateBreakthrough = (e: React.FormEvent) => {
    e.preventDefault();
    if (!btTitle.trim()) return;
    addBreakthrough({
      title: btTitle.trim(),
      topic: btTopic.trim() || 'General Engineering',
      story: btStory.trim(),
      takeaway: btTakeaway.trim(),
      date: new Date().toISOString().split('T')[0]
    });
    setBtTitle('');
    setBtTopic('');
    setBtStory('');
    setBtTakeaway('');
    setShowAddBt(false);
  };

  const handleCreateCreation = (e: React.FormEvent) => {
    e.preventDefault();
    if (!crTitle.trim()) return;
    addCreation({
      title: crTitle.trim(),
      category: crCategory,
      description: crDesc.trim(),
      link: crLink.trim() || undefined,
      date: new Date().toISOString().split('T')[0]
    });
    setCrTitle('');
    setCrDesc('');
    setCrLink('');
    setShowAddCr(false);
  };

  const handleCreateImpact = (e: React.FormEvent) => {
    e.preventDefault();
    if (!impTitle.trim()) return;
    addImpact({
      title: impTitle.trim(),
      story: impStory.trim(),
      beneficiary: impBeneficiary.trim() || 'Community / Teammates',
      date: new Date().toISOString().split('T')[0]
    });
    setImpTitle('');
    setImpStory('');
    setImpBeneficiary('');
    setShowAddImp(false);
  };

  const handleCreateReflection = (e: React.FormEvent) => {
    e.preventDefault();
    if (!refTitle.trim() || !refContent.trim()) return;
    addReflection({
      title: refTitle.trim(),
      content: refContent.trim(),
      mood: refMood,
      date: new Date().toISOString().split('T')[0],
      tags: ['Growth', 'Mindset']
    });
    setRefTitle('');
    setRefContent('');
    setShowAddRef(false);
  };

  return (
    <div className="space-y-8 max-w-7xl mx-auto pb-16">
      {/* Warm Section Header */}
      <div className="p-6 sm:p-8 rounded-2xl bg-bg-card border border-white/5 space-y-3">
        <div className="flex items-center gap-2">
          <Compass className="w-5 h-5 text-accent-warm" />
          <h1 className="text-xl font-bold text-text-primary tracking-tight">MY WHY — The Heart of Your Journey</h1>
        </div>
        <p className="text-sm text-text-secondary max-w-3xl leading-relaxed">
          When learning feels heavy or algorithms feel abstract, return here. Your technical skills exist in service of your curiosities, 
          the creations you build, and the people you empower. Progress without punishment.
        </p>

        {/* Navigation Filter Tabs */}
        <div className="flex flex-wrap items-center gap-2 pt-3 border-t border-white/5">
          {[
            { id: 'all', label: 'Overview' },
            { id: 'northstar', label: 'North Star' },
            { id: 'breakthroughs', label: `Breakthrough Wall (${myWhy.breakthroughs.length})` },
            { id: 'creations', label: `Creation Log (${myWhy.creations.length})` },
            { id: 'impact', label: `Impact Log (${myWhy.impacts.length})` },
            { id: 'reflections', label: `Reflections (${myWhy.reflections.length})` },
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-medium transition-all ${
                activeTab === tab.id
                  ? 'bg-bg-elevated text-text-primary border border-white/10 shadow-gentle font-semibold'
                  : 'text-text-muted hover:text-text-primary hover:bg-bg-secondary'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* 1. NORTH STAR SECTION */}
      {(activeTab === 'all' || activeTab === 'northstar') && (
        <section className="p-6 sm:p-8 rounded-2xl bg-bg-card border border-white/5 space-y-6">
          <div className="flex items-center justify-between border-b border-white/5 pb-4">
            <div className="flex items-center gap-2.5">
              <div className="p-2 rounded-xl bg-accent-warm/10 text-accent-warm border border-accent-warm/20">
                <Sparkles className="w-4 h-4" />
              </div>
              <div>
                <h2 className="text-base font-bold text-text-primary">Your North Star</h2>
                <p className="text-xs text-text-muted">Your overarching reason for learning, creating, and persevering</p>
              </div>
            </div>

            <button
              onClick={() => setEditingNorthStar(!editingNorthStar)}
              className="px-3 py-1.5 rounded-lg bg-bg-secondary hover:bg-bg-elevated border border-white/10 text-xs text-text-secondary hover:text-text-primary transition-colors flex items-center gap-1.5"
            >
              <Edit3 className="w-3.5 h-3.5" />
              {editingNorthStar ? 'Cancel' : 'Edit North Star'}
            </button>
          </div>

          {editingNorthStar ? (
            <form onSubmit={handleSaveNorthStar} className="space-y-4 pt-2">
              <div>
                <label className="block text-xs font-mono uppercase text-text-muted mb-1 font-semibold">
                  Personal Mission Statement
                </label>
                <textarea
                  rows={3}
                  value={nsStatement}
                  onChange={e => setNsStatement(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-bg-secondary border border-white/10 rounded-xl text-sm text-text-primary focus:outline-none focus:border-accent-muted"
                />
              </div>

              <div>
                <label className="block text-xs font-mono uppercase text-text-muted mb-1 font-semibold">
                  Who or What You Are Building For
                </label>
                <input
                  type="text"
                  value={nsWho}
                  onChange={e => setNsWho(e.target.value)}
                  className="w-full px-3.5 py-2 bg-bg-secondary border border-white/10 rounded-xl text-sm text-text-primary focus:outline-none focus:border-accent-muted"
                />
              </div>

              <div>
                <label className="block text-xs font-mono uppercase text-text-muted mb-1 font-semibold">
                  Philosophy & Sustainable Mindset
                </label>
                <textarea
                  rows={3}
                  value={nsNotes}
                  onChange={e => setNsNotes(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-bg-secondary border border-white/10 rounded-xl text-sm text-text-primary focus:outline-none focus:border-accent-muted"
                />
              </div>

              <div className="flex justify-end pt-2">
                <button
                  type="submit"
                  className="px-4 py-2 rounded-lg bg-accent-muted hover:bg-accent-muted-hover text-bg-main text-xs font-semibold flex items-center gap-1.5 transition-colors"
                >
                  <Save className="w-3.5 h-3.5" /> Save Changes
                </button>
              </div>
            </form>
          ) : (
            <div className="space-y-6">
              {/* Mission Quote Callout */}
              <div className="p-6 rounded-xl bg-bg-secondary border border-white/5 relative overflow-hidden">
                <Quote className="w-16 h-16 text-white/5 absolute -right-2 -bottom-2 pointer-events-none" />
                <p className="text-base sm:text-lg font-medium text-text-primary leading-relaxed italic">
                  "{myWhy.northStar.statement}"
                </p>
                <p className="text-xs text-text-muted mt-3 font-mono">
                  Dedicated to: <span className="text-text-secondary font-medium">{myWhy.northStar.who_i_serve}</span>
                </p>
              </div>

              {/* Core Values Badges */}
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono uppercase tracking-wider text-text-muted font-semibold">
                    Guiding Principles & Values
                  </span>
                  <span className="text-xs text-text-muted font-mono">Sustainability over burn-out</span>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  {myWhy.northStar.core_values.map((val, idx) => (
                    <span
                      key={idx}
                      className="px-3 py-1.5 rounded-xl bg-bg-secondary border border-white/5 text-xs text-text-secondary flex items-center gap-2 group"
                    >
                      <span>{val}</span>
                      <button
                        onClick={() => handleRemoveValue(idx)}
                        className="text-text-muted hover:text-accent-warm opacity-0 group-hover:opacity-100 transition-opacity"
                        title="Remove value"
                      >
                        ×
                      </button>
                    </span>
                  ))}
                  <div className="flex items-center gap-1.5">
                    <input
                      type="text"
                      value={newValText}
                      onChange={e => setNewValText(e.target.value)}
                      onKeyDown={e => { if (e.key === 'Enter') { e.preventDefault(); handleAddValue(); } }}
                      placeholder="Add core value..."
                      className="px-3 py-1 bg-bg-secondary border border-white/5 rounded-lg text-xs text-text-primary placeholder:text-text-muted focus:outline-none focus:border-accent-muted w-36"
                    />
                    <button
                      type="button"
                      onClick={handleAddValue}
                      className="p-1.5 rounded-lg bg-bg-elevated hover:bg-bg-elevated/80 text-text-secondary"
                    >
                      <Plus className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>

              {/* Vision Notes */}
              {myWhy.northStar.vision_notes && (
                <div className="p-4 rounded-xl bg-bg-secondary/60 border border-white/5 text-xs text-text-secondary leading-relaxed">
                  <span className="font-semibold text-text-primary block mb-1">Perspective Reminder:</span>
                  {myWhy.northStar.vision_notes}
                </div>
              )}
            </div>
          )}
        </section>
      )}

      {/* 2. BREAKTHROUGH WALL */}
      {(activeTab === 'all' || activeTab === 'breakthroughs') && (
        <section className="p-6 sm:p-8 rounded-2xl bg-bg-card border border-white/5 space-y-6">
          <div className="flex items-center justify-between border-b border-white/5 pb-4">
            <div className="flex items-center gap-2.5">
              <div className="p-2 rounded-xl bg-accent-muted/10 text-accent-muted border border-accent-muted/20">
                <Lightbulb className="w-4 h-4" />
              </div>
              <div>
                <h2 className="text-base font-bold text-text-primary">Breakthrough Wall</h2>
                <p className="text-xs text-text-muted">Moments when something difficult, confusing, or painful finally clicked</p>
              </div>
            </div>

            <button
              onClick={() => setShowAddBt(!showAddBt)}
              className="px-3.5 py-1.5 rounded-lg bg-bg-secondary hover:bg-bg-elevated border border-white/10 text-xs text-text-secondary hover:text-text-primary transition-colors flex items-center gap-1.5 font-medium"
            >
              <Plus className="w-3.5 h-3.5 text-accent-muted" /> Log a Breakthrough
            </button>
          </div>

          {/* Add Breakthrough Form */}
          {showAddBt && (
            <form onSubmit={handleCreateBreakthrough} className="p-5 rounded-xl bg-bg-secondary border border-accent-muted/20 space-y-4 animate-fade-in">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-mono uppercase text-text-muted mb-1">What clicked?</label>
                  <input
                    type="text"
                    required
                    value={btTitle}
                    onChange={e => setBtTitle(e.target.value)}
                    placeholder="e.g. When Dynamic Programming memoization clicked"
                    className="w-full px-3 py-2 bg-bg-elevated border border-white/5 rounded-lg text-xs text-text-primary focus:outline-none focus:border-accent-muted"
                  />
                </div>
                <div>
                  <label className="block text-xs font-mono uppercase text-text-muted mb-1">Subject / Topic</label>
                  <input
                    type="text"
                    value={btTopic}
                    onChange={e => setBtTopic(e.target.value)}
                    placeholder="e.g. Algorithms: DP"
                    className="w-full px-3 py-2 bg-bg-elevated border border-white/5 rounded-lg text-xs text-text-primary focus:outline-none focus:border-accent-muted"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-mono uppercase text-text-muted mb-1">The Struggle & The "Aha!" Moment</label>
                <textarea
                  rows={3}
                  required
                  value={btStory}
                  onChange={e => setBtStory(e.target.value)}
                  placeholder="Describe what was confusing, and the intuition or sketch that made it click..."
                  className="w-full px-3 py-2 bg-bg-elevated border border-white/5 rounded-lg text-xs text-text-primary focus:outline-none focus:border-accent-muted"
                />
              </div>

              <div>
                <label className="block text-xs font-mono uppercase text-text-muted mb-1">Key Takeaway for Future Self</label>
                <input
                  type="text"
                  value={btTakeaway}
                  onChange={e => setBtTakeaway(e.target.value)}
                  placeholder="e.g. Always identify overlapping subproblems before writing transitions"
                  className="w-full px-3 py-2 bg-bg-elevated border border-white/5 rounded-lg text-xs text-text-primary focus:outline-none focus:border-accent-muted"
                />
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowAddBt(false)}
                  className="px-3 py-1.5 rounded-lg text-xs text-text-muted hover:text-text-primary"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-1.5 rounded-lg bg-accent-muted hover:bg-accent-muted-hover text-bg-main text-xs font-semibold"
                >
                  Save to Wall
                </button>
              </div>
            </form>
          )}

          {/* Breakthrough Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {myWhy.breakthroughs.length === 0 ? (
              <div className="col-span-full py-8 text-center text-text-muted text-xs italic bg-bg-secondary rounded-xl">
                No breakthroughs logged yet. When a tough concept finally clicks, celebrate it here!
              </div>
            ) : (
              myWhy.breakthroughs.map(bt => (
                <div
                  key={bt.id}
                  className="p-5 rounded-xl bg-bg-secondary border border-white/5 hover:border-white/10 transition-all flex flex-col justify-between space-y-3"
                >
                  <div className="space-y-2">
                    <div className="flex items-start justify-between gap-2">
                      <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-bg-elevated text-accent-muted font-medium">
                        {bt.topic}
                      </span>
                      <button
                        onClick={() => deleteBreakthrough(bt.id)}
                        className="text-text-muted hover:text-accent-warm p-1"
                        title="Remove"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <h3 className="text-sm font-bold text-text-primary leading-snug">{bt.title}</h3>
                    <p className="text-xs text-text-secondary leading-relaxed">{bt.story}</p>
                  </div>

                  {bt.takeaway && (
                    <div className="pt-2 border-t border-white/5 text-[11px] font-mono text-accent-warm">
                      💡 {bt.takeaway}
                    </div>
                  )}
                </div>
              ))
            )}
          </div>
        </section>
      )}

      {/* 3. CREATION LOG */}
      {(activeTab === 'all' || activeTab === 'creations') && (
        <section className="p-6 sm:p-8 rounded-2xl bg-bg-card border border-white/5 space-y-6">
          <div className="flex items-center justify-between border-b border-white/5 pb-4">
            <div className="flex items-center gap-2.5">
              <div className="p-2 rounded-xl bg-accent-success/10 text-accent-success border border-accent-success/20">
                <FolderGit2 className="w-4 h-4" />
              </div>
              <div>
                <h2 className="text-base font-bold text-text-primary">Creation Log</h2>
                <p className="text-xs text-text-muted">Things you have built, written, composed, or improved — tangible evidence of growth</p>
              </div>
            </div>

            <button
              onClick={() => setShowAddCr(!showAddCr)}
              className="px-3.5 py-1.5 rounded-lg bg-bg-secondary hover:bg-bg-elevated border border-white/10 text-xs text-text-secondary hover:text-text-primary transition-colors flex items-center gap-1.5 font-medium"
            >
              <Plus className="w-3.5 h-3.5 text-accent-success" /> Add Creation
            </button>
          </div>

          {/* Add Creation Form */}
          {showAddCr && (
            <form onSubmit={handleCreateCreation} className="p-5 rounded-xl bg-bg-secondary border border-accent-success/20 space-y-4 animate-fade-in">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-mono uppercase text-text-muted mb-1">Creation Title</label>
                  <input
                    type="text"
                    required
                    value={crTitle}
                    onChange={e => setCrTitle(e.target.value)}
                    placeholder="e.g. Sentinel, Acoustic Soundscape, Spatial RFC"
                    className="w-full px-3 py-2 bg-bg-elevated border border-white/5 rounded-lg text-xs text-text-primary focus:outline-none focus:border-accent-success"
                  />
                </div>
                <div>
                  <label className="block text-xs font-mono uppercase text-text-muted mb-1">Category</label>
                  <select
                    value={crCategory}
                    onChange={e => setCrCategory(e.target.value as CreationCategory)}
                    className="w-full px-3 py-2 bg-bg-elevated border border-white/5 rounded-lg text-xs text-text-primary focus:outline-none focus:border-accent-success font-mono"
                  >
                    <option value="Code & Software">Code & Software</option>
                    <option value="Writing & Essays">Writing & Essays</option>
                    <option value="Systems & Tools">Systems & Tools</option>
                    <option value="Game Prototype">Game Prototype</option>
                    <option value="Music & Creative">Music & Creative</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-mono uppercase text-text-muted mb-1">Description</label>
                <textarea
                  rows={2}
                  required
                  value={crDesc}
                  onChange={e => setCrDesc(e.target.value)}
                  placeholder="What does it do? What makes you proud of having created it?"
                  className="w-full px-3 py-2 bg-bg-elevated border border-white/5 rounded-lg text-xs text-text-primary focus:outline-none focus:border-accent-success"
                />
              </div>

              <div>
                <label className="block text-xs font-mono uppercase text-text-muted mb-1">Artifact or Repository Link</label>
                <input
                  type="url"
                  value={crLink}
                  onChange={e => setCrLink(e.target.value)}
                  placeholder="https://..."
                  className="w-full px-3 py-2 bg-bg-elevated border border-white/5 rounded-lg text-xs text-text-primary focus:outline-none focus:border-accent-success font-mono"
                />
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowAddCr(false)}
                  className="px-3 py-1.5 rounded-lg text-xs text-text-muted hover:text-text-primary"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-1.5 rounded-lg bg-accent-success hover:bg-accent-success/90 text-bg-main text-xs font-semibold"
                >
                  Save Creation
                </button>
              </div>
            </form>
          )}

          {/* Creation Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {myWhy.creations.map(cr => (
              <div
                key={cr.id}
                className="p-5 rounded-xl bg-bg-secondary border border-white/5 hover:border-white/10 transition-all flex flex-col justify-between space-y-3"
              >
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-bg-elevated text-accent-success font-semibold">
                      {cr.category}
                    </span>
                    <button
                      onClick={() => deleteCreation(cr.id)}
                      className="text-text-muted hover:text-accent-warm p-1"
                      title="Remove"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                  <h3 className="text-sm font-bold text-text-primary">{cr.title}</h3>
                  <p className="text-xs text-text-secondary leading-relaxed">{cr.description}</p>
                </div>

                <div className="flex items-center justify-between pt-2 border-t border-white/5 text-xs">
                  <span className="text-[10px] font-mono text-text-muted">{cr.date}</span>
                  {cr.link && (
                    <a
                      href={cr.link}
                      target="_blank"
                      rel="noreferrer"
                      className="text-accent-muted hover:text-accent-muted-hover text-xs font-mono flex items-center gap-1"
                    >
                      View Artifact <ExternalLink className="w-3 h-3" />
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* 4. IMPACT LOG */}
      {(activeTab === 'all' || activeTab === 'impact') && (
        <section className="p-6 sm:p-8 rounded-2xl bg-bg-card border border-white/5 space-y-6">
          <div className="flex items-center justify-between border-b border-white/5 pb-4">
            <div className="flex items-center gap-2.5">
              <div className="p-2 rounded-xl bg-accent-warm/10 text-accent-warm border border-accent-warm/20">
                <Heart className="w-4 h-4" />
              </div>
              <div>
                <h2 className="text-base font-bold text-text-primary">Impact Log</h2>
                <p className="text-xs text-text-muted">How your skills have helped others: teammates unblocked, clear explanations, positive ripple effects</p>
              </div>
            </div>

            <button
              onClick={() => setShowAddImp(!showAddImp)}
              className="px-3.5 py-1.5 rounded-lg bg-bg-secondary hover:bg-bg-elevated border border-white/10 text-xs text-text-secondary hover:text-text-primary transition-colors flex items-center gap-1.5 font-medium"
            >
              <Plus className="w-3.5 h-3.5 text-accent-warm" /> Log Impact
            </button>
          </div>

          {/* Add Impact Form */}
          {showAddImp && (
            <form onSubmit={handleCreateImpact} className="p-5 rounded-xl bg-bg-secondary border border-accent-warm/20 space-y-4 animate-fade-in">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-mono uppercase text-text-muted mb-1">Headline</label>
                  <input
                    type="text"
                    required
                    value={impTitle}
                    onChange={e => setImpTitle(e.target.value)}
                    placeholder="e.g. Helped peer debug concurrency deadlock"
                    className="w-full px-3 py-2 bg-bg-elevated border border-white/5 rounded-lg text-xs text-text-primary focus:outline-none focus:border-accent-warm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-mono uppercase text-text-muted mb-1">Beneficiary</label>
                  <input
                    type="text"
                    value={impBeneficiary}
                    onChange={e => setImpBeneficiary(e.target.value)}
                    placeholder="e.g. Lab partner, open source user, teammate"
                    className="w-full px-3 py-2 bg-bg-elevated border border-white/5 rounded-lg text-xs text-text-primary focus:outline-none focus:border-accent-warm"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-mono uppercase text-text-muted mb-1">What happened?</label>
                <textarea
                  rows={2}
                  required
                  value={impStory}
                  onChange={e => setImpStory(e.target.value)}
                  placeholder="How did sharing your knowledge or building a clear tool ease someone else's burden?"
                  className="w-full px-3 py-2 bg-bg-elevated border border-white/5 rounded-lg text-xs text-text-primary focus:outline-none focus:border-accent-warm"
                />
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowAddImp(false)}
                  className="px-3 py-1.5 rounded-lg text-xs text-text-muted hover:text-text-primary"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-1.5 rounded-lg bg-accent-warm hover:bg-accent-warm/90 text-bg-main text-xs font-semibold"
                >
                  Save Impact
                </button>
              </div>
            </form>
          )}

          {/* Impact Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {myWhy.impacts.map(imp => (
              <div
                key={imp.id}
                className="p-5 rounded-xl bg-bg-secondary border border-white/5 hover:border-white/10 transition-all flex flex-col justify-between space-y-3"
              >
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-bg-elevated text-accent-warm font-semibold">
                      {imp.beneficiary}
                    </span>
                    <button
                      onClick={() => deleteImpact(imp.id)}
                      className="text-text-muted hover:text-accent-warm p-1"
                      title="Remove"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                  <h3 className="text-sm font-bold text-text-primary">{imp.title}</h3>
                  <p className="text-xs text-text-secondary leading-relaxed">{imp.story}</p>
                </div>
                <span className="text-[10px] font-mono text-text-muted pt-2 border-t border-white/5">{imp.date}</span>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* 5. PERSONAL REFLECTIONS */}
      {(activeTab === 'all' || activeTab === 'reflections') && (
        <section className="p-6 sm:p-8 rounded-2xl bg-bg-card border border-white/5 space-y-6">
          <div className="flex items-center justify-between border-b border-white/5 pb-4">
            <div className="flex items-center gap-2.5">
              <div className="p-2 rounded-xl bg-accent-muted/10 text-accent-muted border border-accent-muted/20">
                <BookOpen className="w-4 h-4" />
              </div>
              <div>
                <h2 className="text-base font-bold text-text-primary">Personal Reflections</h2>
                <p className="text-xs text-text-muted">Mindset shifts, difficulties reframed, and lessons from the quiet days</p>
              </div>
            </div>

            <button
              onClick={() => setShowAddRef(!showAddRef)}
              className="px-3.5 py-1.5 rounded-lg bg-bg-secondary hover:bg-bg-elevated border border-white/10 text-xs text-text-secondary hover:text-text-primary transition-colors flex items-center gap-1.5 font-medium"
            >
              <Plus className="w-3.5 h-3.5 text-accent-muted" /> Add Reflection
            </button>
          </div>

          {/* Add Reflection Form */}
          {showAddRef && (
            <form onSubmit={handleCreateReflection} className="p-5 rounded-xl bg-bg-secondary border border-accent-muted/20 space-y-4 animate-fade-in">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-mono uppercase text-text-muted mb-1">Reflection Title</label>
                  <input
                    type="text"
                    required
                    value={refTitle}
                    onChange={e => setRefTitle(e.target.value)}
                    placeholder="e.g. Reframing the feeling of being stuck"
                    className="w-full px-3 py-2 bg-bg-elevated border border-white/5 rounded-lg text-xs text-text-primary focus:outline-none focus:border-accent-muted"
                  />
                </div>
                <div>
                  <label className="block text-xs font-mono uppercase text-text-muted mb-1">Mindset State</label>
                  <select
                    value={refMood}
                    onChange={e => setRefMood(e.target.value as any)}
                    className="w-full px-3 py-2 bg-bg-elevated border border-white/5 rounded-lg text-xs text-text-primary focus:outline-none focus:border-accent-muted font-mono"
                  >
                    <option value="grounded">Grounded</option>
                    <option value="thoughtful">Thoughtful</option>
                    <option value="resting">Resting & Recharging</option>
                    <option value="energized">Energized</option>
                    <option value="curious">Curious</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-mono uppercase text-text-muted mb-1">Journal Entry</label>
                <textarea
                  rows={3}
                  required
                  value={refContent}
                  onChange={e => setRefContent(e.target.value)}
                  placeholder="Write freely. No metrics, no judgment..."
                  className="w-full px-3 py-2 bg-bg-elevated border border-white/5 rounded-lg text-xs text-text-primary focus:outline-none focus:border-accent-muted"
                />
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowAddRef(false)}
                  className="px-3 py-1.5 rounded-lg text-xs text-text-muted hover:text-text-primary"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-1.5 rounded-lg bg-accent-muted hover:bg-accent-muted-hover text-bg-main text-xs font-semibold"
                >
                  Save Reflection
                </button>
              </div>
            </form>
          )}

          {/* Reflections List */}
          <div className="space-y-4">
            {myWhy.reflections.map(ref => (
              <div
                key={ref.id}
                className="p-5 rounded-xl bg-bg-secondary border border-white/5 space-y-2 hover:border-white/10 transition-all"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold text-text-primary">{ref.title}</span>
                    {ref.mood && (
                      <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-bg-elevated text-text-muted capitalize">
                        {ref.mood}
                      </span>
                    )}
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-mono text-text-muted">{ref.date}</span>
                    <button
                      onClick={() => deleteReflection(ref.id)}
                      className="text-text-muted hover:text-accent-warm p-1"
                      title="Remove"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
                <p className="text-xs text-text-secondary leading-relaxed pt-1">{ref.content}</p>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
};
