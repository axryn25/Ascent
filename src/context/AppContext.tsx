import React, { createContext, useContext, useState, useEffect, useMemo, ReactNode } from 'react';
import { 
  Skill, 
  DSAProblem, 
  Project, 
  StudySession, 
  Resource, 
  TodayPriority, 
  WeeklyGoal, 
  WeeklyReview,
  AppSettings,
  RoadmapPhase,
  StudySubject,
  PhaseId,
  MyWhyData,
  NorthStar,
  Breakthrough,
  Creation,
  ImpactEntry,
  PersonalReflection,
  LifeTrack,
  SkillSubtask
} from '../types';
import { loadLocalData, saveLocalData, exportBackupJSON, validateBackupJSON } from '../lib/storage';
import { testSupabaseConnection } from '../lib/supabase';

export type NavigationSection = 
  | 'dashboard' 
  | 'why'
  | 'roadmap' 
  | 'skills' 
  | 'dsa' 
  | 'projects' 
  | 'planner' 
  | 'tracks'
  | 'resources' 
  | 'readiness' 
  | 'reviews' 
  | 'settings';

interface Toast {
  id: string;
  message: string;
  type: 'success' | 'info' | 'warning' | 'error';
}

interface AppContextType {
  activeSection: NavigationSection;
  setActiveSection: (sec: NavigationSection) => void;
  
  // Data State
  skills: Skill[];
  dsaProblems: DSAProblem[];
  projects: Project[];
  studySessions: StudySession[];
  resources: Resource[];
  todayPriorities: TodayPriority[];
  weeklyGoals: WeeklyGoal[];
  weeklyReviews: WeeklyReview[];
  settings: AppSettings;
  phases: RoadmapPhase[];
  myWhy: MyWhyData;
  lifeTracks: LifeTrack[];

  // Modals & Active Selections
  activeSkillModal: Skill | null;
  openSkillModal: (skill: Skill) => void;
  closeSkillModal: () => void;

  // Peaceful Focus Mode
  focusModeSkill: Skill | null;
  openFocusMode: (skill: Skill) => void;
  closeFocusMode: () => void;
  
  // Active Phase filtering in Roadmap
  selectedPhaseId: PhaseId;
  setSelectedPhaseId: (phaseId: PhaseId) => void;
  toggleHidePhase: (phaseId: PhaseId) => void;

  // Actions
  updateSkill: (id: string, updates: Partial<Skill>) => void;
  addSkill: (skill: Skill) => void;
  toggleSkillSubtask: (skillId: string, subtaskId: string) => void;
  addSkillSubtask: (skillId: string, title: string) => void;
  deleteSkillSubtask: (skillId: string, subtaskId: string) => void;
  
  addDSAProblem: (problem: Omit<DSAProblem, 'id'>) => void;
  updateDSAProblem: (id: string, updates: Partial<DSAProblem>) => void;
  deleteDSAProblem: (id: string) => void;

  addProject: (project: Omit<Project, 'id'>) => void;
  updateProject: (id: string, updates: Partial<Project>) => void;
  deleteProject: (id: string) => void;

  addStudySession: (session: Omit<StudySession, 'id' | 'createdAt'>) => void;
  deleteStudySession: (id: string) => void;

  addResource: (res: Omit<Resource, 'id'>) => void;
  updateResource: (id: string, updates: Partial<Resource>) => void;
  deleteResource: (id: string) => void;

  togglePriority: (id: string) => void;
  addPriority: (title: string, category: string) => void;
  deletePriority: (id: string) => void;

  toggleGoal: (id: string) => void;
  addGoal: (text: string, category: StudySubject) => void;
  deleteGoal: (id: string) => void;

  addWeeklyReview: (review: Omit<WeeklyReview, 'id' | 'createdAt'>) => void;
  updateSettings: (updates: Partial<AppSettings>) => void;

  // My Why Actions
  updateNorthStar: (updates: Partial<NorthStar>) => void;
  addBreakthrough: (b: Omit<Breakthrough, 'id'>) => void;
  deleteBreakthrough: (id: string) => void;
  addCreation: (c: Omit<Creation, 'id'>) => void;
  deleteCreation: (id: string) => void;
  addImpact: (imp: Omit<ImpactEntry, 'id'>) => void;
  deleteImpact: (id: string) => void;
  addReflection: (ref: Omit<PersonalReflection, 'id'>) => void;
  deleteReflection: (id: string) => void;

  // Life Tracks Actions
  toggleTrackStatus: (id: string) => void;
  addTrack: (track: Omit<LifeTrack, 'id' | 'updated_at'>) => void;
  updateTrack: (id: string, updates: Partial<LifeTrack>) => void;
  addTrackGoal: (trackId: string, text: string) => void;
  toggleTrackGoal: (trackId: string, goalId: string) => void;
  deleteTrackGoal: (trackId: string, goalId: string) => void;

  // Live Timer
  timerRunning: boolean;
  timerSeconds: number;
  timerSubject: StudySubject;
  startLiveTimer: (subject: StudySubject) => void;
  pauseLiveTimer: () => void;
  resumeLiveTimer: () => void;
  stopAndSaveTimer: (notes: string) => void;
  discardTimer: () => void;

  // Derived Analytics (Progress Without Punishment)
  overallCompletion: number;
  totalHoursStudied: number;
  hoursThisWeek: number;
  activeDaysThisWeek: number;
  currentStreakDays: number;
  dsaStats: {
    total: number;
    independent: number;
    withHints: number;
    withSolution: number;
    needsRevision: number;
    easyCount: number;
    mediumCount: number;
    hardCount: number;
  };
  nextIncompleteTask: Skill | null;
  primaryFocusSkill: Skill | null;

  // Storage / Supabase
  supabaseStatus: 'idle' | 'checking' | 'connected' | 'error';
  supabaseMessage: string;
  testSupabaseConfig: (url: string, key: string) => Promise<boolean>;
  exportDataJSON: () => void;
  importDataJSON: (jsonString: string) => { success: boolean; message: string };
  resetToDefaults: () => void;

  // Toast
  toasts: Toast[];
  showToast: (msg: string, type?: Toast['type']) => void;
}

const AppContext = createContext<AppContextType | null>(null);

export const AppProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const initialData = useMemo(() => loadLocalData(), []);

  const [activeSection, setActiveSection] = useState<NavigationSection>('dashboard');
  const [selectedPhaseId, setSelectedPhaseId] = useState<PhaseId>('phase-1');
  const [activeSkillModal, setActiveSkillModal] = useState<Skill | null>(null);
  const [focusModeSkill, setFocusModeSkill] = useState<Skill | null>(null);

  const [skills, setSkills] = useState<Skill[]>(initialData.skills);
  const [dsaProblems, setDsaProblems] = useState<DSAProblem[]>(initialData.dsaProblems);
  const [projects, setProjects] = useState<Project[]>(initialData.projects);
  const [studySessions, setStudySessions] = useState<StudySession[]>(initialData.studySessions);
  const [resources, setResources] = useState<Resource[]>(initialData.resources);
  const [todayPriorities, setTodayPriorities] = useState<TodayPriority[]>(initialData.todayPriorities);
  const [weeklyGoals, setWeeklyGoals] = useState<WeeklyGoal[]>(initialData.weeklyGoals);
  const [weeklyReviews, setWeeklyReviews] = useState<WeeklyReview[]>(initialData.weeklyReviews);
  const [settings, setSettings] = useState<AppSettings>(initialData.settings);
  const [phases, setPhases] = useState<RoadmapPhase[]>(initialData.phases);
  const [myWhy, setMyWhy] = useState<MyWhyData>(initialData.myWhy);
  const [lifeTracks, setLifeTracks] = useState<LifeTrack[]>(initialData.lifeTracks);

  // Live Timer State (Persisted in localStorage with timestamp-based drift-free tracking)
  const timerSavedState = useMemo(() => {
    try {
      const saved = localStorage.getItem('ascend_focus_timer_v1');
      if (saved) return JSON.parse(saved);
    } catch (e) {
      // ignore
    }
    return null;
  }, []);

  const [timerRunning, setTimerRunning] = useState<boolean>(() => !!timerSavedState?.running);
  const [timerSubject, setTimerSubject] = useState<StudySubject>(() => timerSavedState?.subject || 'DSA');
  const [timerBaseSeconds, setTimerBaseSeconds] = useState<number>(() => timerSavedState?.baseSeconds || 0);
  const [timerStartTime, setTimerStartTime] = useState<number | null>(() => timerSavedState?.startTime || null);
  const [timerSeconds, setTimerSeconds] = useState<number>(() => {
    if (timerSavedState?.running && timerSavedState?.startTime) {
      const elapsed = Math.floor((Date.now() - timerSavedState.startTime) / 1000);
      return (timerSavedState.baseSeconds || 0) + Math.max(0, elapsed);
    }
    return timerSavedState?.baseSeconds || 0;
  });

  // Persist timer state to localStorage whenever it changes
  useEffect(() => {
    try {
      if (!timerRunning && timerSeconds === 0) {
        localStorage.removeItem('ascend_focus_timer_v1');
      } else {
        localStorage.setItem('ascend_focus_timer_v1', JSON.stringify({
          running: timerRunning,
          baseSeconds: timerBaseSeconds,
          startTime: timerStartTime,
          subject: timerSubject
        }));
      }
    } catch (e) {
      // ignore
    }
  }, [timerRunning, timerBaseSeconds, timerStartTime, timerSubject, timerSeconds]);

  // Drift-free live timer interval with background tab & sleep sync
  useEffect(() => {
    let interval: ReturnType<typeof setInterval> | null = null;

    const updateTime = () => {
      if (timerRunning && timerStartTime) {
        const elapsed = Math.floor((Date.now() - timerStartTime) / 1000);
        setTimerSeconds(timerBaseSeconds + Math.max(0, elapsed));
      }
    };

    if (timerRunning) {
      updateTime();
      interval = setInterval(updateTime, 1000);
    }

    const handleSync = () => {
      updateTime();
    };

    window.addEventListener('visibilitychange', handleSync);
    window.addEventListener('focus', handleSync);

    return () => {
      if (interval) clearInterval(interval);
      window.removeEventListener('visibilitychange', handleSync);
      window.removeEventListener('focus', handleSync);
    };
  }, [timerRunning, timerStartTime, timerBaseSeconds]);

  // Supabase Status
  const [supabaseStatus, setSupabaseStatus] = useState<'idle' | 'checking' | 'connected' | 'error'>('idle');
  const [supabaseMessage, setSupabaseMessage] = useState('Local storage active');

  // Toasts
  const [toasts, setToasts] = useState<Toast[]>([]);

  const showToast = (message: string, type: Toast['type'] = 'success') => {
    const id = Math.random().toString(36).substring(2, 9);
    setToasts(prev => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts(prev => prev.filter(t => t.id !== id));
    }, 3800);
  };

  // Sync state to local storage on change
  useEffect(() => {
    saveLocalData({
      skills,
      dsaProblems,
      projects,
      studySessions,
      resources,
      todayPriorities,
      weeklyGoals,
      weeklyReviews,
      settings,
      phases,
      myWhy,
      lifeTracks
    });
  }, [skills, dsaProblems, projects, studySessions, resources, todayPriorities, weeklyGoals, weeklyReviews, settings, phases, myWhy, lifeTracks]);

  // Actions
  const updateSkill = (id: string, updates: Partial<Skill>) => {
    setSkills(prev => prev.map(s => s.id === id ? { ...s, ...updates } : s));
    if (activeSkillModal && activeSkillModal.id === id) {
      setActiveSkillModal(prev => prev ? { ...prev, ...updates } : null);
    }
    if (focusModeSkill && focusModeSkill.id === id) {
      setFocusModeSkill(prev => prev ? { ...prev, ...updates } : null);
    }
    showToast('Saved gently');
  };

  const addSkill = (skill: Skill) => {
    setSkills(prev => [skill, ...prev]);
    showToast('Added new exploration topic');
  };

  const toggleSkillSubtask = (skillId: string, subtaskId: string) => {
    setSkills(prev => prev.map(s => {
      if (s.id !== skillId) return s;
      const updatedSubtasks = (s.subtasks || []).map(st => 
        st.id === subtaskId ? { ...st, completed: !st.completed } : st
      );
      return { ...s, subtasks: updatedSubtasks };
    }));
  };

  const addSkillSubtask = (skillId: string, title: string) => {
    const newSt: SkillSubtask = {
      id: `st-${Date.now()}`,
      title: title.trim(),
      completed: false
    };
    setSkills(prev => prev.map(s => {
      if (s.id !== skillId) return s;
      return { ...s, subtasks: [...(s.subtasks || []), newSt] };
    }));
    showToast('Step added');
  };

  const deleteSkillSubtask = (skillId: string, subtaskId: string) => {
    setSkills(prev => prev.map(s => {
      if (s.id !== skillId) return s;
      return { ...s, subtasks: (s.subtasks || []).filter(st => st.id !== subtaskId) };
    }));
  };

  const openSkillModal = (skill: Skill) => {
    setActiveSkillModal(skill);
  };

  const closeSkillModal = () => {
    setActiveSkillModal(null);
  };

  const openFocusMode = (skill: Skill) => {
    setFocusModeSkill(skill);
  };

  const closeFocusMode = () => {
    setFocusModeSkill(null);
  };

  const toggleHidePhase = (phaseId: PhaseId) => {
    const hidden = settings.hidden_phases || [];
    const isHidden = hidden.includes(phaseId);
    const updated = isHidden ? hidden.filter(p => p !== phaseId) : [...hidden, phaseId];
    updateSettings({ hidden_phases: updated });
    showToast(isHidden ? 'Phase revealed' : 'Phase tucked away for now', 'info');
  };

  const addDSAProblem = (prob: Omit<DSAProblem, 'id'>) => {
    const newProb: DSAProblem = {
      ...prob,
      id: `dsa-${Date.now()}`
    };
    setDsaProblems(prev => [newProb, ...prev]);
    showToast('Problem logged to practice notes');
  };

  const updateDSAProblem = (id: string, updates: Partial<DSAProblem>) => {
    setDsaProblems(prev => prev.map(p => p.id === id ? { ...p, ...updates } : p));
    showToast('Problem updated');
  };

  const deleteDSAProblem = (id: string) => {
    setDsaProblems(prev => prev.filter(p => p.id !== id));
    showToast('Problem entry removed', 'info');
  };

  const addProject = (proj: Omit<Project, 'id'>) => {
    const newProj: Project = {
      ...proj,
      id: `proj-${Date.now()}`
    };
    setProjects(prev => [newProj, ...prev]);
    showToast('Project created');
  };

  const updateProject = (id: string, updates: Partial<Project>) => {
    setProjects(prev => prev.map(p => p.id === id ? { ...p, ...updates } : p));
    showToast('Project updated');
  };

  const deleteProject = (id: string) => {
    setProjects(prev => prev.filter(p => p.id !== id));
    showToast('Project removed', 'info');
  };

  const addStudySession = (sess: Omit<StudySession, 'id' | 'createdAt'>) => {
    const newSess: StudySession = {
      ...sess,
      id: `sess-${Date.now()}`,
      createdAt: new Date().toISOString()
    };
    setStudySessions(prev => [newSess, ...prev]);
    showToast(`Logged ${sess.duration_minutes}m of focused time`);
  };

  const deleteStudySession = (id: string) => {
    setStudySessions(prev => prev.filter(s => s.id !== id));
    showToast('Session removed', 'info');
  };

  const addResource = (res: Omit<Resource, 'id'>) => {
    const newRes: Resource = {
      ...res,
      id: `res-${Date.now()}`
    };
    setResources(prev => [newRes, ...prev]);
    showToast('Resource saved');
  };

  const updateResource = (id: string, updates: Partial<Resource>) => {
    setResources(prev => prev.map(r => r.id === id ? { ...r, ...updates } : r));
    showToast('Resource updated');
  };

  const deleteResource = (id: string) => {
    setResources(prev => prev.filter(r => r.id !== id));
    showToast('Resource removed', 'info');
  };

  const togglePriority = (id: string) => {
    setTodayPriorities(prev => prev.map(p => p.id === id ? { ...p, completed: !p.completed } : p));
  };

  const addPriority = (title: string, category: string) => {
    const newPrio: TodayPriority = {
      id: `prio-${Date.now()}`,
      title,
      category,
      completed: false
    };
    setTodayPriorities(prev => [...prev, newPrio]);
    showToast('Focus item noted');
  };

  const deletePriority = (id: string) => {
    setTodayPriorities(prev => prev.filter(p => p.id !== id));
  };

  const toggleGoal = (id: string) => {
    setWeeklyGoals(prev => prev.map(g => g.id === id ? { ...g, completed: !g.completed } : g));
  };

  const addGoal = (text: string, category: StudySubject) => {
    const newGoal: WeeklyGoal = {
      id: `goal-${Date.now()}`,
      text,
      category,
      completed: false
    };
    setWeeklyGoals(prev => [...prev, newGoal]);
    showToast('Intent set for the week');
  };

  const deleteGoal = (id: string) => {
    setWeeklyGoals(prev => prev.filter(g => g.id !== id));
  };

  const addWeeklyReview = (review: Omit<WeeklyReview, 'id' | 'createdAt'>) => {
    const newReview: WeeklyReview = {
      ...review,
      id: `rev-${Date.now()}`,
      createdAt: new Date().toISOString()
    };
    setWeeklyReviews(prev => [newReview, ...prev]);
    showToast('Weekly reflection recorded');
  };

  const updateSettings = (updates: Partial<AppSettings>) => {
    setSettings(prev => ({ ...prev, ...updates }));
    showToast('Settings saved');
  };

  // My Why Actions
  const updateNorthStar = (updates: Partial<NorthStar>) => {
    setMyWhy(prev => ({
      ...prev,
      northStar: { ...prev.northStar, ...updates, updated_at: new Date().toISOString().split('T')[0] }
    }));
    showToast('North Star updated');
  };

  const addBreakthrough = (b: Omit<Breakthrough, 'id'>) => {
    const newB: Breakthrough = {
      ...b,
      id: `bt-${Date.now()}`
    };
    setMyWhy(prev => ({ ...prev, breakthroughs: [newB, ...prev.breakthroughs] }));
    showToast('Celebrated a breakthrough!');
  };

  const deleteBreakthrough = (id: string) => {
    setMyWhy(prev => ({ ...prev, breakthroughs: prev.breakthroughs.filter(b => b.id !== id) }));
  };

  const addCreation = (c: Omit<Creation, 'id'>) => {
    const newC: Creation = {
      ...c,
      id: `cr-${Date.now()}`
    };
    setMyWhy(prev => ({ ...prev, creations: [newC, ...prev.creations] }));
    showToast('Added to your Creation Log');
  };

  const deleteCreation = (id: string) => {
    setMyWhy(prev => ({ ...prev, creations: prev.creations.filter(c => c.id !== id) }));
  };

  const addImpact = (imp: Omit<ImpactEntry, 'id'>) => {
    const newImp: ImpactEntry = {
      ...imp,
      id: `imp-${Date.now()}`
    };
    setMyWhy(prev => ({ ...prev, impacts: [newImp, ...prev.impacts] }));
    showToast('Impact logged');
  };

  const deleteImpact = (id: string) => {
    setMyWhy(prev => ({ ...prev, impacts: prev.impacts.filter(i => i.id !== id) }));
  };

  const addReflection = (ref: Omit<PersonalReflection, 'id'>) => {
    const newRef: PersonalReflection = {
      ...ref,
      id: `ref-${Date.now()}`
    };
    setMyWhy(prev => ({ ...prev, reflections: [newRef, ...prev.reflections] }));
    showToast('Reflection saved');
  };

  const deleteReflection = (id: string) => {
    setMyWhy(prev => ({ ...prev, reflections: prev.reflections.filter(r => r.id !== id) }));
  };

  // Life Tracks Actions
  const toggleTrackStatus = (id: string) => {
    setLifeTracks(prev => prev.map(t => {
      if (t.id !== id) return t;
      const nextStatus = t.status === 'Active' ? 'Paused' : 'Active';
      showToast(nextStatus === 'Paused' ? `${t.name} paused peacefully` : `${t.name} resumed`);
      return { ...t, status: nextStatus, updated_at: new Date().toISOString().split('T')[0] };
    }));
  };

  const addTrack = (track: Omit<LifeTrack, 'id' | 'updated_at'>) => {
    const newTrack: LifeTrack = {
      ...track,
      id: `track-${Date.now()}`,
      updated_at: new Date().toISOString().split('T')[0]
    };
    setLifeTracks(prev => [...prev, newTrack]);
    showToast('New ambition track added');
  };

  const updateTrack = (id: string, updates: Partial<LifeTrack>) => {
    setLifeTracks(prev => prev.map(t => t.id === id ? { ...t, ...updates, updated_at: new Date().toISOString().split('T')[0] } : t));
    showToast('Track updated');
  };

  const addTrackGoal = (trackId: string, text: string) => {
    setLifeTracks(prev => prev.map(t => {
      if (t.id !== trackId) return t;
      const newG = { id: `tg-${Date.now()}`, text: text.trim(), completed: false };
      return { ...t, goals: [...t.goals, newG] };
    }));
  };

  const toggleTrackGoal = (trackId: string, goalId: string) => {
    setLifeTracks(prev => prev.map(t => {
      if (t.id !== trackId) return t;
      const updatedGoals = t.goals.map(g => g.id === goalId ? { ...g, completed: !g.completed } : g);
      return { ...t, goals: updatedGoals };
    }));
  };

  const deleteTrackGoal = (trackId: string, goalId: string) => {
    setLifeTracks(prev => prev.map(t => {
      if (t.id !== trackId) return t;
      return { ...t, goals: t.goals.filter(g => g.id !== goalId) };
    }));
  };

  // Timer controls
  const startLiveTimer = (subject: StudySubject) => {
    const now = Date.now();
    setTimerSubject(subject);
    setTimerBaseSeconds(0);
    setTimerStartTime(now);
    setTimerSeconds(0);
    setTimerRunning(true);
    showToast(`Focus session started on ${subject}`);
  };

  const pauseLiveTimer = () => {
    const elapsed = timerStartTime ? Math.floor((Date.now() - timerStartTime) / 1000) : 0;
    const total = timerBaseSeconds + Math.max(0, elapsed);
    setTimerBaseSeconds(total);
    setTimerSeconds(total);
    setTimerStartTime(null);
    setTimerRunning(false);
  };

  const resumeLiveTimer = () => {
    setTimerStartTime(Date.now());
    setTimerRunning(true);
  };

  const stopAndSaveTimer = (notes: string) => {
    const elapsed = (timerRunning && timerStartTime) ? Math.floor((Date.now() - timerStartTime) / 1000) : 0;
    const totalSeconds = timerBaseSeconds + Math.max(0, elapsed);
    const mins = Math.max(1, Math.round(totalSeconds / 60));
    
    addStudySession({
      date: new Date().toISOString().split('T')[0],
      subject: timerSubject,
      duration_minutes: mins,
      notes: notes || `Focus session (${mins}m)`
    });

    setTimerRunning(false);
    setTimerBaseSeconds(0);
    setTimerStartTime(null);
    setTimerSeconds(0);
    try {
      localStorage.removeItem('ascend_focus_timer_v1');
    } catch (e) {
      // ignore
    }
  };

  const discardTimer = () => {
    setTimerRunning(false);
    setTimerBaseSeconds(0);
    setTimerStartTime(null);
    setTimerSeconds(0);
    try {
      localStorage.removeItem('ascend_focus_timer_v1');
    } catch (e) {
      // ignore
    }
  };

  // Test Supabase config
  const testSupabaseConfig = async (url: string, key: string): Promise<boolean> => {
    setSupabaseStatus('checking');
    const result = await testSupabaseConnection(url, key);
    if (result.success) {
      setSupabaseStatus('connected');
      setSupabaseMessage(result.message);
      showToast('Connected to Supabase!', 'success');
      return true;
    } else {
      setSupabaseStatus('error');
      setSupabaseMessage(result.message);
      showToast(result.message, 'error');
      return false;
    }
  };

  const exportDataJSON = () => {
    exportBackupJSON({
      skills,
      dsaProblems,
      projects,
      studySessions,
      resources,
      todayPriorities,
      weeklyGoals,
      weeklyReviews,
      settings,
      phases,
      myWhy,
      lifeTracks
    });
    showToast('Backup JSON exported');
  };

  const importDataJSON = (jsonString: string): { success: boolean; message: string } => {
    const res = validateBackupJSON(jsonString);
    if (!res.valid || !res.data) {
      showToast(res.message, 'error');
      return { success: false, message: res.message };
    }

    setSkills(res.data.skills);
    setDsaProblems(res.data.dsaProblems);
    setProjects(res.data.projects);
    setStudySessions(res.data.studySessions);
    setResources(res.data.resources);
    setTodayPriorities(res.data.todayPriorities);
    setWeeklyGoals(res.data.weeklyGoals);
    setWeeklyReviews(res.data.weeklyReviews);
    setSettings(res.data.settings);
    setPhases(res.data.phases);
    setMyWhy(res.data.myWhy);
    setLifeTracks(res.data.lifeTracks);

    showToast(`Restored backup cleanly (${res.counts?.skills} skills, ${res.counts?.tracks} tracks)`);
    return { success: true, message: 'Data imported successfully.' };
  };

  const resetToDefaults = () => {
    localStorage.clear();
    const defaults = loadLocalData();
    setSkills(defaults.skills);
    setDsaProblems(defaults.dsaProblems);
    setProjects(defaults.projects);
    setStudySessions(defaults.studySessions);
    setResources(defaults.resources);
    setTodayPriorities(defaults.todayPriorities);
    setWeeklyGoals(defaults.weeklyGoals);
    setWeeklyReviews(defaults.weeklyReviews);
    setSettings(defaults.settings);
    setPhases(defaults.phases);
    setMyWhy(defaults.myWhy);
    setLifeTracks(defaults.lifeTracks);
    showToast('Reset to default curriculum state', 'info');
  };

  // Derived Analytics (Peaceful & Positive)
  const overallCompletion = useMemo(() => {
    if (!skills.length) return 0;
    const completed = skills.filter(s => s.learning_status === 'Completed').length;
    return Math.round((completed / skills.length) * 100);
  }, [skills]);

  const totalHoursStudied = useMemo(() => {
    const totalMins = studySessions.reduce((acc, curr) => acc + curr.duration_minutes, 0);
    return Number((totalMins / 60).toFixed(1));
  }, [studySessions]);

  const hoursThisWeek = useMemo(() => {
    const now = new Date();
    const day = now.getDay();
    const diff = day === 0 ? -6 : 1 - day;
    const monday = new Date(now.getFullYear(), now.getMonth(), now.getDate() + diff);
    monday.setHours(0, 0, 0, 0);

    const thisWeekSessions = studySessions.filter(s => {
      if (!s.date) return false;
      const parts = s.date.split('-').map(Number);
      if (parts.length !== 3) return false;
      const sessDate = new Date(parts[0], parts[1] - 1, parts[2]);
      sessDate.setHours(0, 0, 0, 0);
      return sessDate >= monday;
    });

    const mins = thisWeekSessions.reduce((acc, curr) => acc + curr.duration_minutes, 0);
    return Number((mins / 60).toFixed(1));
  }, [studySessions]);

  const activeDaysThisWeek = useMemo(() => {
    const now = new Date();
    const day = now.getDay();
    const diff = day === 0 ? -6 : 1 - day;
    const monday = new Date(now.getFullYear(), now.getMonth(), now.getDate() + diff);
    monday.setHours(0, 0, 0, 0);

    const thisWeekSessions = studySessions.filter(s => {
      if (!s.date) return false;
      const parts = s.date.split('-').map(Number);
      if (parts.length !== 3) return false;
      const sessDate = new Date(parts[0], parts[1] - 1, parts[2]);
      sessDate.setHours(0, 0, 0, 0);
      return sessDate >= monday;
    });

    const dates = new Set(thisWeekSessions.map(s => s.date));
    return dates.size;
  }, [studySessions]);

  const currentStreakDays = useMemo(() => {
    // Gentle streak calculation that values consistency over punishment
    if (!studySessions.length) return 0;
    const dates = Array.from(new Set(studySessions.map(s => s.date))).sort().reverse();
    return Math.min(dates.length, 30);
  }, [studySessions]);

  const dsaStats = useMemo(() => {
    const total = dsaProblems.length;
    const independent = dsaProblems.filter(p => p.solved_independently).length;
    const withHints = dsaProblems.filter(p => p.needed_hints && !p.needed_solution).length;
    const withSolution = dsaProblems.filter(p => p.needed_solution).length;
    const needsRevision = dsaProblems.filter(p => p.needs_revision).length;
    const easyCount = dsaProblems.filter(p => p.difficulty === 'Easy').length;
    const mediumCount = dsaProblems.filter(p => p.difficulty === 'Medium').length;
    const hardCount = dsaProblems.filter(p => p.difficulty === 'Hard').length;

    return {
      total,
      independent,
      withHints,
      withSolution,
      needsRevision,
      easyCount,
      mediumCount,
      hardCount
    };
  }, [dsaProblems]);

  const nextIncompleteTask = useMemo(() => {
    const currentPhaseSkills = skills.filter(s => s.phase_id === settings.current_phase);
    const active = currentPhaseSkills.find(s => s.learning_status === 'Learning' || s.learning_status === 'Practising');
    if (active) return active;
    const rev = currentPhaseSkills.find(s => s.learning_status === 'Needs Revision');
    if (rev) return rev;
    const notStarted = currentPhaseSkills.find(s => s.learning_status === 'Not Started');
    return notStarted || skills.find(s => s.learning_status !== 'Completed') || null;
  }, [skills, settings.current_phase]);

  const primaryFocusSkill = useMemo(() => {
    if (settings.primary_focus_skill_id) {
      const match = skills.find(s => s.id === settings.primary_focus_skill_id);
      if (match) return match;
    }
    return nextIncompleteTask;
  }, [settings.primary_focus_skill_id, skills, nextIncompleteTask]);

  return (
    <AppContext.Provider
      value={{
        activeSection,
        setActiveSection,
        skills,
        dsaProblems,
        projects,
        studySessions,
        resources,
        todayPriorities,
        weeklyGoals,
        weeklyReviews,
        settings,
        phases,
        myWhy,
        lifeTracks,
        activeSkillModal,
        openSkillModal,
        closeSkillModal,
        focusModeSkill,
        openFocusMode,
        closeFocusMode,
        selectedPhaseId,
        setSelectedPhaseId,
        toggleHidePhase,
        updateSkill,
        addSkill,
        toggleSkillSubtask,
        addSkillSubtask,
        deleteSkillSubtask,
        addDSAProblem,
        updateDSAProblem,
        deleteDSAProblem,
        addProject,
        updateProject,
        deleteProject,
        addStudySession,
        deleteStudySession,
        addResource,
        updateResource,
        deleteResource,
        togglePriority,
        addPriority,
        deletePriority,
        toggleGoal,
        addGoal,
        deleteGoal,
        addWeeklyReview,
        updateSettings,
        updateNorthStar,
        addBreakthrough,
        deleteBreakthrough,
        addCreation,
        deleteCreation,
        addImpact,
        deleteImpact,
        addReflection,
        deleteReflection,
        toggleTrackStatus,
        addTrack,
        updateTrack,
        addTrackGoal,
        toggleTrackGoal,
        deleteTrackGoal,
        timerRunning,
        timerSeconds,
        timerSubject,
        startLiveTimer,
        pauseLiveTimer,
        resumeLiveTimer,
        stopAndSaveTimer,
        discardTimer,
        overallCompletion,
        totalHoursStudied,
        hoursThisWeek,
        activeDaysThisWeek,
        currentStreakDays,
        dsaStats,
        nextIncompleteTask,
        primaryFocusSkill,
        supabaseStatus,
        supabaseMessage,
        testSupabaseConfig,
        exportDataJSON,
        importDataJSON,
        resetToDefaults,
        toasts,
        showToast
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
