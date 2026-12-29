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
  MyWhyData,
  LifeTrack
} from '../types';
import { 
  INITIAL_PHASES, 
  INITIAL_SKILLS, 
  INITIAL_DSA_PROBLEMS, 
  INITIAL_PROJECTS, 
  INITIAL_STUDY_SESSIONS, 
  INITIAL_RESOURCES, 
  INITIAL_TODAY_PRIORITIES, 
  INITIAL_WEEKLY_GOALS, 
  INITIAL_WEEKLY_REVIEWS, 
  DEFAULT_SETTINGS,
  INITIAL_MY_WHY,
  INITIAL_LIFE_TRACKS
} from './seedData';

const STORAGE_KEYS = {
  SKILLS: 'ascend_skills_v1',
  DSA: 'ascend_dsa_v1',
  PROJECTS: 'ascend_projects_v1',
  SESSIONS: 'ascend_sessions_v1',
  RESOURCES: 'ascend_resources_v1',
  PRIORITIES: 'ascend_priorities_v1',
  GOALS: 'ascend_goals_v1',
  REVIEWS: 'ascend_reviews_v1',
  SETTINGS: 'ascend_settings_v1',
  PHASES: 'ascend_phases_v1',
  MY_WHY: 'ascend_my_why_v1',
  LIFE_TRACKS: 'ascend_life_tracks_v1'
};

export interface AppDataStore {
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
}

export function loadLocalData(): AppDataStore {
  try {
    const rawSkills = localStorage.getItem(STORAGE_KEYS.SKILLS);
    const rawDsa = localStorage.getItem(STORAGE_KEYS.DSA);
    const rawProjects = localStorage.getItem(STORAGE_KEYS.PROJECTS);
    const rawSessions = localStorage.getItem(STORAGE_KEYS.SESSIONS);
    const rawResources = localStorage.getItem(STORAGE_KEYS.RESOURCES);
    const rawPriorities = localStorage.getItem(STORAGE_KEYS.PRIORITIES);
    const rawGoals = localStorage.getItem(STORAGE_KEYS.GOALS);
    const rawReviews = localStorage.getItem(STORAGE_KEYS.REVIEWS);
    const rawSettings = localStorage.getItem(STORAGE_KEYS.SETTINGS);
    const rawPhases = localStorage.getItem(STORAGE_KEYS.PHASES);
    const rawMyWhy = localStorage.getItem(STORAGE_KEYS.MY_WHY);
    const rawLifeTracks = localStorage.getItem(STORAGE_KEYS.LIFE_TRACKS);

    return {
      skills: rawSkills ? JSON.parse(rawSkills) : INITIAL_SKILLS,
      dsaProblems: rawDsa ? JSON.parse(rawDsa) : INITIAL_DSA_PROBLEMS,
      projects: rawProjects ? JSON.parse(rawProjects) : INITIAL_PROJECTS,
      studySessions: rawSessions ? JSON.parse(rawSessions) : INITIAL_STUDY_SESSIONS,
      resources: rawResources ? JSON.parse(rawResources) : INITIAL_RESOURCES,
      todayPriorities: rawPriorities ? JSON.parse(rawPriorities) : INITIAL_TODAY_PRIORITIES,
      weeklyGoals: rawGoals ? JSON.parse(rawGoals) : INITIAL_WEEKLY_GOALS,
      weeklyReviews: rawReviews ? JSON.parse(rawReviews) : INITIAL_WEEKLY_REVIEWS,
      settings: rawSettings ? { ...DEFAULT_SETTINGS, ...JSON.parse(rawSettings) } : DEFAULT_SETTINGS,
      phases: rawPhases ? JSON.parse(rawPhases) : INITIAL_PHASES,
      myWhy: rawMyWhy ? JSON.parse(rawMyWhy) : INITIAL_MY_WHY,
      lifeTracks: rawLifeTracks ? JSON.parse(rawLifeTracks) : INITIAL_LIFE_TRACKS
    };
  } catch (err) {
    console.error('Error loading local storage data:', err);
    return {
      skills: INITIAL_SKILLS,
      dsaProblems: INITIAL_DSA_PROBLEMS,
      projects: INITIAL_PROJECTS,
      studySessions: INITIAL_STUDY_SESSIONS,
      resources: INITIAL_RESOURCES,
      todayPriorities: INITIAL_TODAY_PRIORITIES,
      weeklyGoals: INITIAL_WEEKLY_GOALS,
      weeklyReviews: INITIAL_WEEKLY_REVIEWS,
      settings: DEFAULT_SETTINGS,
      phases: INITIAL_PHASES,
      myWhy: INITIAL_MY_WHY,
      lifeTracks: INITIAL_LIFE_TRACKS
    };
  }
}

export function saveLocalData(store: Partial<AppDataStore>): void {
  try {
    if (store.skills) localStorage.setItem(STORAGE_KEYS.SKILLS, JSON.stringify(store.skills));
    if (store.dsaProblems) localStorage.setItem(STORAGE_KEYS.DSA, JSON.stringify(store.dsaProblems));
    if (store.projects) localStorage.setItem(STORAGE_KEYS.PROJECTS, JSON.stringify(store.projects));
    if (store.studySessions) localStorage.setItem(STORAGE_KEYS.SESSIONS, JSON.stringify(store.studySessions));
    if (store.resources) localStorage.setItem(STORAGE_KEYS.RESOURCES, JSON.stringify(store.resources));
    if (store.todayPriorities) localStorage.setItem(STORAGE_KEYS.PRIORITIES, JSON.stringify(store.todayPriorities));
    if (store.weeklyGoals) localStorage.setItem(STORAGE_KEYS.GOALS, JSON.stringify(store.weeklyGoals));
    if (store.weeklyReviews) localStorage.setItem(STORAGE_KEYS.REVIEWS, JSON.stringify(store.weeklyReviews));
    if (store.settings) localStorage.setItem(STORAGE_KEYS.SETTINGS, JSON.stringify(store.settings));
    if (store.phases) localStorage.setItem(STORAGE_KEYS.PHASES, JSON.stringify(store.phases));
    if (store.myWhy) localStorage.setItem(STORAGE_KEYS.MY_WHY, JSON.stringify(store.myWhy));
    if (store.lifeTracks) localStorage.setItem(STORAGE_KEYS.LIFE_TRACKS, JSON.stringify(store.lifeTracks));
  } catch (err) {
    console.error('Error saving local storage data:', err);
  }
}

export function exportBackupJSON(data: AppDataStore): void {
  const exportPayload = {
    app: 'ASCEND',
    philosophy: 'Progress Without Punishment',
    version: '2.0.0',
    exportedAt: new Date().toISOString(),
    data
  };

  const blob = new Blob([JSON.stringify(exportPayload, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  const dateStr = new Date().toISOString().split('T')[0];
  anchor.href = url;
  anchor.download = `ascend-growth-backup-${dateStr}.json`;
  document.body.appendChild(anchor);
  anchor.click();
  document.body.removeChild(anchor);
  URL.revokeObjectURL(url);
}

export interface ImportValidationResult {
  valid: boolean;
  message: string;
  data?: AppDataStore;
  counts?: {
    skills: number;
    dsa: number;
    projects: number;
    sessions: number;
    resources: number;
    breakthroughs: number;
    tracks: number;
  };
}

export function validateBackupJSON(rawString: string): ImportValidationResult {
  try {
    const parsed = JSON.parse(rawString);
    if (!parsed || typeof parsed !== 'object') {
      return { valid: false, message: 'Invalid JSON file: Root object missing.' };
    }

    const payload = parsed.data || parsed;

    if (!payload.skills || !Array.isArray(payload.skills)) {
      return { valid: false, message: 'Invalid format: "skills" array is required.' };
    }

    const myWhy: MyWhyData = payload.myWhy || INITIAL_MY_WHY;
    const lifeTracks: LifeTrack[] = Array.isArray(payload.lifeTracks) ? payload.lifeTracks : INITIAL_LIFE_TRACKS;

    return {
      valid: true,
      message: 'Valid backup format detected.',
      data: {
        skills: payload.skills,
        dsaProblems: Array.isArray(payload.dsaProblems) ? payload.dsaProblems : [],
        projects: Array.isArray(payload.projects) ? payload.projects : [],
        studySessions: Array.isArray(payload.studySessions) ? payload.studySessions : [],
        resources: Array.isArray(payload.resources) ? payload.resources : [],
        todayPriorities: Array.isArray(payload.todayPriorities) ? payload.todayPriorities : [],
        weeklyGoals: Array.isArray(payload.weeklyGoals) ? payload.weeklyGoals : [],
        weeklyReviews: Array.isArray(payload.weeklyReviews) ? payload.weeklyReviews : [],
        settings: { ...DEFAULT_SETTINGS, ...(payload.settings || {}) },
        phases: Array.isArray(payload.phases) ? payload.phases : INITIAL_PHASES,
        myWhy,
        lifeTracks
      },
      counts: {
        skills: payload.skills.length,
        dsa: Array.isArray(payload.dsaProblems) ? payload.dsaProblems.length : 0,
        projects: Array.isArray(payload.projects) ? payload.projects.length : 0,
        sessions: Array.isArray(payload.studySessions) ? payload.studySessions.length : 0,
        resources: Array.isArray(payload.resources) ? payload.resources.length : 0,
        breakthroughs: myWhy.breakthroughs?.length || 0,
        tracks: lifeTracks.length
      }
    };
  } catch (err: any) {
    return { valid: false, message: `Parse error: ${err.message || 'Malformed JSON'}` };
  }
}
