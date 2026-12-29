import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { PhaseId } from '../../types';
import { 
  Settings, 
  Save, 
  Database, 
  Download, 
  Upload, 
  RotateCcw, 
  CheckCircle2, 
  AlertTriangle, 
  ShieldCheck, 
  FileCode, 
  User, 
  Clock, 
  Sparkles,
  ExternalLink
} from 'lucide-react';
import { SchemaViewerModal } from './SchemaViewerModal';

export const SettingsView: React.FC = () => {
  const { 
    settings, 
    updateSettings, 
    testSupabaseConfig, 
    supabaseStatus, 
    supabaseMessage,
    exportDataJSON, 
    importDataJSON, 
    resetToDefaults,
    skills,
    dsaProblems,
    projects,
    studySessions,
    resources
  } = useApp();

  const [schemaModalOpen, setSchemaModalOpen] = useState(false);
  const [userName, setUserName] = useState(settings.user_name);
  const [currentPhase, setCurrentPhase] = useState<PhaseId>(settings.current_phase);
  const [weeklyTarget, setWeeklyTarget] = useState(settings.weekly_target_hours);
  const [allocDsa, setAllocDsa] = useState(settings.subject_allocation.dsa);
  const [allocJava, setAllocJava] = useState(settings.subject_allocation.java);
  const [allocSql, setAllocSql] = useState(settings.subject_allocation.sql);
  const [allocProjects, setAllocProjects] = useState(settings.subject_allocation.projects);

  const [supabaseUrl, setSupabaseUrl] = useState(settings.supabase_url || '');
  const [supabaseKey, setSupabaseKey] = useState(settings.supabase_anon_key || '');
  const [testingConnection, setTestingConnection] = useState(false);

  // File import ref
  const fileInputRef = React.useRef<HTMLInputElement | null>(null);

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    updateSettings({
      user_name: userName,
      current_phase: currentPhase,
      weekly_target_hours: Number(weeklyTarget),
      subject_allocation: {
        dsa: Number(allocDsa),
        java: Number(allocJava),
        sql: Number(allocSql),
        projects: Number(allocProjects)
      }
    });
  };

  const handleTestSupabase = async () => {
    setTestingConnection(true);
    await testSupabaseConfig(supabaseUrl.trim(), supabaseKey.trim());
    updateSettings({
      supabase_url: supabaseUrl.trim(),
      supabase_anon_key: supabaseKey.trim(),
      use_supabase: true
    });
    setTestingConnection(false);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      const content = event.target?.result as string;
      if (!content) return;

      if (window.confirm('Importing this backup will restore your curriculum progress. Do you wish to proceed? Existing unbacked data will be updated.')) {
        importDataJSON(content);
      }
    };
    reader.readAsText(file);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const handleReset = () => {
    if (window.confirm('Reset all progress to default curriculum state? This will clear local storage modifications.')) {
      resetToDefaults();
    }
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto pb-12">
      {/* Header */}
      <div className="p-6 rounded-xl bg-surface-900 border border-slate-800">
        <div className="flex items-center gap-2">
          <Settings className="w-5 h-5 text-brand-400" />
          <h2 className="text-lg font-bold text-white">System Settings & Data Persistence</h2>
        </div>
        <p className="text-xs text-slate-400 mt-1 max-w-2xl leading-relaxed">
          Configure personal study targets, link your Supabase PostgreSQL database with Row Level Security, 
          and export or restore full JSON backups.
        </p>
      </div>

      {/* Grid: Profile & Study Targets */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Profile & Target Goals */}
        <form onSubmit={handleSaveProfile} className="p-6 rounded-xl bg-surface-900 border border-slate-800 space-y-4">
          <div className="flex items-center gap-2 border-b border-slate-800 pb-3">
            <User className="w-4 h-4 text-brand-400" />
            <h3 className="text-sm font-bold text-white">Profile & Learning Phase</h3>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1 font-mono">
              Your Name
            </label>
            <input
              type="text"
              value={userName}
              onChange={e => setUserName(e.target.value)}
              className="w-full px-3.5 py-2 bg-surface-950 border border-slate-800 rounded-lg text-xs text-slate-100 focus:outline-none focus:border-brand-500"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1 font-mono">
              Current Active Learning Phase
            </label>
            <select
              value={currentPhase}
              onChange={e => setCurrentPhase(e.target.value as PhaseId)}
              className="w-full px-3 py-2 bg-surface-950 border border-slate-800 rounded-lg text-xs text-slate-100 focus:outline-none focus:border-brand-500 font-mono"
            >
              <option value="phase-1">Phase 1: Core Software Engineering</option>
              <option value="phase-2">Phase 2: Backend Engineering</option>
              <option value="phase-3">Phase 3: Cloud and Infrastructure</option>
              <option value="phase-4">Phase 4: Applied AI Engineering</option>
              <option value="phase-5">Phase 5: Forward Deployed Engineering</option>
            </select>
          </div>

          {/* Weekly Target Hours & Allocations */}
          <div className="pt-2 border-t border-slate-800/80 space-y-3">
            <div className="flex items-center justify-between">
              <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider font-mono">
                Weekly Study Target (Hours)
              </label>
              <input
                type="number"
                min="1"
                max="80"
                value={weeklyTarget}
                onChange={e => setWeeklyTarget(parseFloat(e.target.value) || 8)}
                className="w-20 px-2 py-1 bg-surface-950 border border-slate-800 rounded text-xs text-slate-100 text-center font-mono font-bold"
              />
            </div>

            <div className="space-y-2">
              <span className="text-[11px] font-mono uppercase text-slate-400 block font-semibold">
                Planned Weekly Subject Allocations (Hours)
              </span>

              <div className="grid grid-cols-2 gap-2 text-xs font-mono">
                <div className="p-2.5 rounded bg-surface-950 border border-slate-800 flex items-center justify-between">
                  <span className="text-slate-300">DSA:</span>
                  <input
                    type="number"
                    min="0"
                    step="0.5"
                    value={allocDsa}
                    onChange={e => setAllocDsa(parseFloat(e.target.value) || 0)}
                    className="w-12 bg-transparent text-right font-bold text-white focus:outline-none"
                  />
                </div>

                <div className="p-2.5 rounded bg-surface-950 border border-slate-800 flex items-center justify-between">
                  <span className="text-slate-300">Java:</span>
                  <input
                    type="number"
                    min="0"
                    step="0.5"
                    value={allocJava}
                    onChange={e => setAllocJava(parseFloat(e.target.value) || 0)}
                    className="w-12 bg-transparent text-right font-bold text-white focus:outline-none"
                  />
                </div>

                <div className="p-2.5 rounded bg-surface-950 border border-slate-800 flex items-center justify-between">
                  <span className="text-slate-300">SQL/DBMS:</span>
                  <input
                    type="number"
                    min="0"
                    step="0.5"
                    value={allocSql}
                    onChange={e => setAllocSql(parseFloat(e.target.value) || 0)}
                    className="w-12 bg-transparent text-right font-bold text-white focus:outline-none"
                  />
                </div>

                <div className="p-2.5 rounded bg-surface-950 border border-slate-800 flex items-center justify-between">
                  <span className="text-slate-300">Projects:</span>
                  <input
                    type="number"
                    min="0"
                    step="0.5"
                    value={allocProjects}
                    onChange={e => setAllocProjects(parseFloat(e.target.value) || 0)}
                    className="w-12 bg-transparent text-right font-bold text-white focus:outline-none"
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="pt-2 flex justify-end">
            <button
              type="submit"
              className="px-5 py-2 rounded-lg text-xs font-semibold bg-brand-600 hover:bg-brand-500 text-white flex items-center gap-1.5 shadow-md shadow-brand-500/20"
            >
              <Save className="w-3.5 h-3.5" /> Save Target Settings
            </button>
          </div>
        </form>

        {/* Supabase PostgreSQL Configuration */}
        <div className="p-6 rounded-xl bg-surface-900 border border-slate-800 space-y-4 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <div className="flex items-center gap-2">
                <Database className="w-4 h-4 text-emerald-400" />
                <h3 className="text-sm font-bold text-white">Supabase PostgreSQL Integration</h3>
              </div>
              <span className={`text-[10px] font-mono px-2 py-0.5 rounded border font-semibold ${
                supabaseStatus === 'connected' ? 'bg-emerald-500/15 text-emerald-400 border-emerald-500/30' : 'bg-slate-800 text-slate-400 border-slate-700'
              }`}>
                {supabaseStatus === 'connected' ? 'Connected' : 'Offline / Local Storage'}
              </span>
            </div>

            <p className="text-xs text-slate-400 mt-2 leading-relaxed">
              ASCEND operates seamlessly out-of-the-box with immediate browser persistence. Connect your personal Supabase project to sync data across devices.
            </p>

            <div className="space-y-3 mt-4">
              <div>
                <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1 font-mono">
                  Supabase Project URL
                </label>
                <input
                  type="text"
                  value={supabaseUrl}
                  onChange={e => setSupabaseUrl(e.target.value)}
                  placeholder="https://xyzcompany.supabase.co"
                  className="w-full px-3.5 py-2 bg-surface-950 border border-slate-800 rounded-lg text-xs text-slate-100 placeholder:text-slate-600 focus:outline-none focus:border-brand-500 font-mono"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1 font-mono">
                  Supabase Anon Key
                </label>
                <input
                  type="password"
                  value={supabaseKey}
                  onChange={e => setSupabaseKey(e.target.value)}
                  placeholder="eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
                  className="w-full px-3.5 py-2 bg-surface-950 border border-slate-800 rounded-lg text-xs text-slate-100 placeholder:text-slate-600 focus:outline-none focus:border-brand-500 font-mono"
                />
              </div>

              {supabaseMessage && (
                <div className={`p-2.5 rounded-lg text-xs font-mono ${
                  supabaseStatus === 'connected' ? 'bg-emerald-500/10 text-emerald-300 border border-emerald-500/20' : supabaseStatus === 'error' ? 'bg-rose-500/10 text-rose-300 border border-rose-500/20' : 'bg-surface-950 text-slate-400'
                }`}>
                  {supabaseMessage}
                </div>
              )}
            </div>
          </div>

          <div className="pt-3 border-t border-slate-800/80 flex items-center justify-between gap-2">
            <button
              type="button"
              onClick={() => setSchemaModalOpen(true)}
              className="px-3 py-1.5 rounded-lg bg-surface-950 hover:bg-slate-800 border border-slate-800 text-slate-300 hover:text-white text-xs font-mono flex items-center gap-1.5 transition-colors"
            >
              <FileCode className="w-3.5 h-3.5 text-brand-400" /> View SQL Migration
            </button>

            <button
              type="button"
              onClick={handleTestSupabase}
              disabled={testingConnection || !supabaseUrl || !supabaseKey}
              className="px-4 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 disabled:opacity-50 text-white text-xs font-semibold flex items-center gap-1.5 transition-all"
            >
              {testingConnection ? 'Testing...' : 'Test & Connect'}
            </button>
          </div>
        </div>
      </div>

      {/* Data Backup & Disaster Recovery */}
      <div className="p-6 rounded-xl bg-surface-900 border border-slate-800 space-y-4">
        <div className="border-b border-slate-800 pb-3">
          <h3 className="text-sm font-bold text-white flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-brand-400" />
            Data Safety, Backup & Disaster Recovery
          </h3>
          <p className="text-xs text-slate-400 mt-0.5">
            Keep full ownership of your career data. Export timestamped JSON archives at any time.
          </p>
        </div>

        {/* Current Data Entity Counts */}
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-2 text-xs font-mono">
          <div className="p-2.5 rounded bg-surface-950 border border-slate-800 text-center">
            <span className="text-slate-400 block text-[10px]">Tracked Skills</span>
            <span className="text-sm font-bold text-white">{skills.length}</span>
          </div>
          <div className="p-2.5 rounded bg-surface-950 border border-slate-800 text-center">
            <span className="text-slate-400 block text-[10px]">DSA Problems</span>
            <span className="text-sm font-bold text-white">{dsaProblems.length}</span>
          </div>
          <div className="p-2.5 rounded bg-surface-950 border border-slate-800 text-center">
            <span className="text-slate-400 block text-[10px]">Projects</span>
            <span className="text-sm font-bold text-white">{projects.length}</span>
          </div>
          <div className="p-2.5 rounded bg-surface-950 border border-slate-800 text-center">
            <span className="text-slate-400 block text-[10px]">Study Sessions</span>
            <span className="text-sm font-bold text-white">{studySessions.length}</span>
          </div>
          <div className="p-2.5 rounded bg-surface-950 border border-slate-800 text-center col-span-2 sm:col-span-1">
            <span className="text-slate-400 block text-[10px]">Resources</span>
            <span className="text-sm font-bold text-white">{resources.length}</span>
          </div>
        </div>

        {/* Export / Import Buttons */}
        <div className="flex flex-wrap items-center gap-3 pt-2">
          <button
            onClick={exportDataJSON}
            className="px-4 py-2 rounded-lg bg-surface-950 hover:bg-slate-800 border border-slate-800 text-slate-200 text-xs font-semibold flex items-center gap-2 transition-colors"
          >
            <Download className="w-4 h-4 text-brand-400" /> Export Backup JSON
          </button>

          <div>
            <input
              type="file"
              ref={fileInputRef}
              accept=".json"
              onChange={handleFileChange}
              className="hidden"
              id="backup-file-input"
            />
            <label
              htmlFor="backup-file-input"
              className="px-4 py-2 rounded-lg bg-surface-950 hover:bg-slate-800 border border-slate-800 text-slate-200 text-xs font-semibold flex items-center gap-2 transition-colors cursor-pointer inline-flex"
            >
              <Upload className="w-4 h-4 text-emerald-400" /> Restore from JSON Backup
            </label>
          </div>

          <button
            onClick={handleReset}
            className="px-4 py-2 rounded-lg bg-rose-950/20 hover:bg-rose-950/40 border border-rose-900/40 text-rose-300 text-xs font-medium flex items-center gap-1.5 transition-colors ml-auto"
          >
            <RotateCcw className="w-3.5 h-3.5" /> Reset Curriculum Defaults
          </button>
        </div>
      </div>

      <SchemaViewerModal
        isOpen={schemaModalOpen}
        onClose={() => setSchemaModalOpen(false)}
      />
    </div>
  );
};
