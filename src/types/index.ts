export type PhaseId = 'phase-1' | 'phase-2' | 'phase-3' | 'phase-4' | 'phase-5';

export type LearningStatus = 
  | 'Not Started' 
  | 'Learning' 
  | 'Practising' 
  | 'Needs Revision' 
  | 'Completed';

export type ProficiencyLevel = 1 | 2 | 3 | 4 | 5;

export const PROFICIENCY_DESCRIPTIONS: Record<ProficiencyLevel, { label: string; desc: string }> = {
  1: { label: 'Unfamiliar', desc: 'No prior working knowledge or only heard of the concept.' },
  2: { label: 'Basic understanding', desc: 'Knows definitions and high-level syntax; needs guided tutorials.' },
  3: { label: 'Can implement with references', desc: 'Can build working code relying on docs/StackOverflow.' },
  4: { label: 'Can implement independently', desc: 'Writes correct, idiomatic code from memory and handles edge cases.' },
  5: { label: 'Can explain & optimize', desc: 'Can explain internals, design tradeoffs, optimize, and apply in major production projects.' }
};

export type Priority = 'High' | 'Medium' | 'Low';
export type Difficulty = 'Beginner' | 'Intermediate' | 'Advanced';
export type PracticalApplication = 
  | 'Theoretical only' 
  | 'Toy project / Exercises' 
  | 'Applied in Major Project' 
  | 'Production-grade';

export interface SkillSubtask {
  id: string;
  title: string;
  completed: boolean;
}

export interface Skill {
  id: string;
  skill_name: string;
  parent_module: string;
  phase_id: PhaseId;
  description: string;
  learning_status: LearningStatus;
  proficiency: ProficiencyLevel;
  priority: Priority;
  difficulty: Difficulty;
  resources: string[];
  notes: string;
  date_started?: string;
  date_completed?: string;
  last_practised_date?: string;
  confidence_level: number; // 1 to 5
  practical_application_status: PracticalApplication;
  subtasks?: SkillSubtask[]; // Step-by-step breakdown to make large topics manageable
}

export interface RoadmapModule {
  id: string;
  phase_id: PhaseId;
  name: string;
  description: string;
  skills: string[]; // skill ids
}

export interface RoadmapPhase {
  id: PhaseId;
  number: number;
  title: string;
  subtitle: string;
  description: string;
  targetRole: string;
  modules: RoadmapModule[];
}

export type PlatformType = 
  | 'LeetCode' 
  | 'Codeforces' 
  | 'HackerRank' 
  | 'GeeksforGeeks' 
  | 'NeetCode' 
  | 'Custom';

export type DSADifficulty = 'Easy' | 'Medium' | 'Hard';

export interface DSAProblem {
  id: string;
  problem_name: string;
  platform: PlatformType;
  problem_url: string;
  topic: string;
  difficulty: DSADifficulty;
  date_attempted: string;
  solved_independently: boolean;
  needed_hints: boolean;
  needed_solution: boolean;
  time_taken: number; // in minutes
  time_complexity: string;
  space_complexity: string;
  personal_notes: string;
  revision_date?: string;
  needs_revision: boolean;
}

export type StudySubject = 
  | 'DSA' 
  | 'Java' 
  | 'SQL/DBMS' 
  | 'Projects & Revision' 
  | 'Backend Engineering' 
  | 'Cloud & DevOps' 
  | 'Applied AI' 
  | 'FDE & Systems'
  | 'Rest & Mindful Reflection'
  | 'Creative & Hobbies';

export interface StudySession {
  id: string;
  date: string; // YYYY-MM-DD
  subject: StudySubject;
  duration_minutes: number;
  notes: string;
  createdAt: string;
}

export interface ProjectMilestone {
  id: string;
  title: string;
  completed: boolean;
  due_date?: string;
}

export interface ProjectTask {
  id: string;
  title: string;
  completed: boolean;
}

export type ProjectStatus = 'Backlog' | 'In Progress' | 'MVP Complete' | 'Production' | 'Paused';

export interface Project {
  id: string;
  title: string;
  description: string;
  technology_stack: string[];
  github_url: string;
  status: ProjectStatus;
  start_date: string;
  completion_date?: string;
  milestones: ProjectMilestone[];
  tasks: ProjectTask[];
  skills_demonstrated: string[]; // names of skills demonstrated
  documentation_links: { title: string; url: string }[];
  deployment_url?: string;
}

export type ResourceType = 
  | 'Documentation' 
  | 'Course' 
  | 'Video' 
  | 'Article' 
  | 'Book' 
  | 'Practice platform' 
  | 'Project reference';

export interface Resource {
  id: string;
  title: string;
  url: string;
  platform: string;
  associated_skill: string;
  resource_type: ResourceType;
  pricing: 'Free' | 'Paid';
  completion_status: 'Not Started' | 'In Progress' | 'Completed';
  personal_notes: string;
}

export interface WeeklyGoal {
  id: string;
  text: string;
  completed: boolean;
  category: StudySubject;
}

export interface WeeklyReview {
  id: string;
  week_start: string; // YYYY-MM-DD
  hours_studied: number;
  skills_improved: string[];
  problems_solved: number;
  projects_progressed: string[];
  difficulties_encountered: string;
  topics_needing_revision: string[];
  goals_next_week: string[];
  reflections: string;
  createdAt: string;
}

export interface TodayPriority {
  id: string;
  title: string;
  category: string;
  completed: boolean;
  linkedType?: 'skill' | 'dsa' | 'project' | 'study';
  linkedId?: string;
}

// ----------------------------------------------------
// SECTION: MY WHY (Progress Without Punishment)
// ----------------------------------------------------

export interface NorthStar {
  statement: string;
  core_values: string[];
  who_i_serve: string;
  vision_notes: string;
  updated_at: string;
}

export interface Breakthrough {
  id: string;
  title: string;
  topic: string;
  story: string; // The struggle and how it clicked
  takeaway: string;
  date: string;
}

export type CreationCategory = 
  | 'Code & Software' 
  | 'Writing & Essays' 
  | 'Systems & Tools' 
  | 'Game Prototype' 
  | 'Music & Creative' 
  | 'Other';

export interface Creation {
  id: string;
  title: string;
  category: CreationCategory;
  description: string;
  link?: string;
  date: string;
}

export interface ImpactEntry {
  id: string;
  title: string;
  story: string;
  beneficiary: string; // e.g. "Classmate who was stuck on JVM pointers"
  date: string;
}

export interface PersonalReflection {
  id: string;
  title: string;
  content: string;
  mood?: 'grounded' | 'energized' | 'resting' | 'thoughtful' | 'curious';
  date: string;
  tags: string[];
}

export interface MyWhyData {
  northStar: NorthStar;
  breakthroughs: Breakthrough[];
  creations: Creation[];
  impacts: ImpactEntry[];
  reflections: PersonalReflection[];
}

// ----------------------------------------------------
// SECTION: LIFE TRACKS (Flexible Ambition Tracking)
// ----------------------------------------------------

export type LifeTrackCategory = 
  | 'Career Development' 
  | 'University' 
  | 'Game Development' 
  | 'Music and Creativity' 
  | 'Fitness' 
  | 'Personal Interests';

export type TrackStatus = 'Active' | 'Paused' | 'Archived';

export interface TrackGoal {
  id: string;
  text: string;
  completed: boolean;
}

export interface LifeTrack {
  id: string;
  name: string;
  category: LifeTrackCategory;
  description: string;
  status: TrackStatus;
  accent_color: string;
  current_focus: string;
  goals: TrackGoal[];
  reflection_notes: string;
  updated_at: string;
}

// ----------------------------------------------------
// APPLICATION SETTINGS
// ----------------------------------------------------

export interface AppSettings {
  user_name: string;
  target_roles: string[];
  current_phase: PhaseId;
  hidden_phases: PhaseId[]; // Phases hidden to prevent intimidation
  weekly_target_hours: number;
  subject_allocation: {
    dsa: number;
    java: number;
    sql: number;
    projects: number;
  };
  primary_focus_skill_id?: string;
  primary_focus_custom?: string;
  life_balance_enabled: boolean;
  supabase_url: string;
  supabase_anon_key: string;
  use_supabase: boolean;
}
