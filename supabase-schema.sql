-- ==============================================================================
-- PROJECT ASCEND — SUPABASE POSTGRESQL SCHEMA WITH ROW LEVEL SECURITY (RLS)
-- Run this script in the Supabase Dashboard -> SQL Editor
-- ==============================================================================

-- 1. Skills Inventory Table
CREATE TABLE IF NOT EXISTS public.ascend_skills (
    id TEXT PRIMARY KEY,
    user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE DEFAULT auth.uid(),
    skill_name TEXT NOT NULL,
    parent_module TEXT NOT NULL,
    phase_id TEXT NOT NULL,
    description TEXT,
    learning_status TEXT NOT NULL DEFAULT 'Not Started',
    proficiency INTEGER NOT NULL DEFAULT 1 CHECK (proficiency BETWEEN 1 AND 5),
    priority TEXT NOT NULL DEFAULT 'Medium',
    difficulty TEXT NOT NULL DEFAULT 'Beginner',
    resources JSONB DEFAULT '[]'::jsonb,
    notes TEXT DEFAULT '',
    date_started DATE,
    date_completed DATE,
    last_practised_date DATE,
    confidence_level INTEGER DEFAULT 1,
    practical_application_status TEXT DEFAULT 'Theoretical only',
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 2. DSA Practice Tracker Table
CREATE TABLE IF NOT EXISTS public.ascend_dsa_problems (
    id TEXT PRIMARY KEY,
    user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE DEFAULT auth.uid(),
    problem_name TEXT NOT NULL,
    platform TEXT NOT NULL,
    problem_url TEXT,
    topic TEXT NOT NULL,
    difficulty TEXT NOT NULL,
    date_attempted DATE NOT NULL DEFAULT CURRENT_DATE,
    solved_independently BOOLEAN NOT NULL DEFAULT true,
    needed_hints BOOLEAN NOT NULL DEFAULT false,
    needed_solution BOOLEAN NOT NULL DEFAULT false,
    time_taken INTEGER NOT NULL DEFAULT 0,
    time_complexity TEXT DEFAULT '',
    space_complexity TEXT DEFAULT '',
    personal_notes TEXT DEFAULT '',
    revision_date DATE,
    needs_revision BOOLEAN NOT NULL DEFAULT false,
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 3. Projects Table
CREATE TABLE IF NOT EXISTS public.ascend_projects (
    id TEXT PRIMARY KEY,
    user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE DEFAULT auth.uid(),
    title TEXT NOT NULL,
    description TEXT,
    technology_stack JSONB DEFAULT '[]'::jsonb,
    github_url TEXT,
    status TEXT NOT NULL DEFAULT 'In Progress',
    start_date DATE NOT NULL,
    completion_date DATE,
    milestones JSONB DEFAULT '[]'::jsonb,
    tasks JSONB DEFAULT '[]'::jsonb,
    skills_demonstrated JSONB DEFAULT '[]'::jsonb,
    documentation_links JSONB DEFAULT '[]'::jsonb,
    deployment_url TEXT,
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 4. Study Sessions Table
CREATE TABLE IF NOT EXISTS public.ascend_study_sessions (
    id TEXT PRIMARY KEY,
    user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE DEFAULT auth.uid(),
    date DATE NOT NULL DEFAULT CURRENT_DATE,
    subject TEXT NOT NULL,
    duration_minutes INTEGER NOT NULL,
    notes TEXT DEFAULT '',
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 5. Resource Library Table
CREATE TABLE IF NOT EXISTS public.ascend_resources (
    id TEXT PRIMARY KEY,
    user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE DEFAULT auth.uid(),
    title TEXT NOT NULL,
    url TEXT NOT NULL,
    platform TEXT NOT NULL,
    associated_skill TEXT,
    resource_type TEXT NOT NULL,
    pricing TEXT NOT NULL DEFAULT 'Free',
    completion_status TEXT NOT NULL DEFAULT 'Not Started',
    personal_notes TEXT DEFAULT '',
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 6. Today's Priorities Table
CREATE TABLE IF NOT EXISTS public.ascend_today_priorities (
    id TEXT PRIMARY KEY,
    user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE DEFAULT auth.uid(),
    title TEXT NOT NULL,
    category TEXT NOT NULL,
    completed BOOLEAN NOT NULL DEFAULT false,
    linked_type TEXT,
    linked_id TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 7. Weekly Goals Table
CREATE TABLE IF NOT EXISTS public.ascend_weekly_goals (
    id TEXT PRIMARY KEY,
    user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE DEFAULT auth.uid(),
    text TEXT NOT NULL,
    completed BOOLEAN NOT NULL DEFAULT false,
    category TEXT NOT NULL,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 8. Weekly Reviews Table
CREATE TABLE IF NOT EXISTS public.ascend_weekly_reviews (
    id TEXT PRIMARY KEY,
    user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE DEFAULT auth.uid(),
    week_start DATE NOT NULL,
    hours_studied NUMERIC NOT NULL DEFAULT 0,
    skills_improved JSONB DEFAULT '[]'::jsonb,
    problems_solved INTEGER NOT NULL DEFAULT 0,
    projects_progressed JSONB DEFAULT '[]'::jsonb,
    difficulties_encountered TEXT DEFAULT '',
    topics_needing_revision JSONB DEFAULT '[]'::jsonb,
    goals_next_week JSONB DEFAULT '[]'::jsonb,
    reflections TEXT DEFAULT '',
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 9. App Settings Table
CREATE TABLE IF NOT EXISTS public.ascend_settings (
    user_id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE DEFAULT auth.uid(),
    user_name TEXT NOT NULL DEFAULT 'Student',
    target_roles JSONB DEFAULT '[]'::jsonb,
    current_phase TEXT NOT NULL DEFAULT 'phase-1',
    weekly_target_hours NUMERIC NOT NULL DEFAULT 8,
    subject_allocation JSONB DEFAULT '{"dsa":3,"java":2,"sql":2,"projects":1}'::jsonb,
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- ==============================================================================
-- ENABLE ROW LEVEL SECURITY (RLS) FOR ALL TABLES
-- ==============================================================================
ALTER TABLE public.ascend_skills ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.ascend_dsa_problems ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.ascend_projects ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.ascend_study_sessions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.ascend_resources ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.ascend_today_priorities ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.ascend_weekly_goals ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.ascend_weekly_reviews ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.ascend_settings ENABLE ROW LEVEL SECURITY;

-- ==============================================================================
-- RLS ACCESS POLICIES (Users can only see & modify their own rows)
-- ==============================================================================
CREATE POLICY "Users can manage own skills" ON public.ascend_skills FOR ALL USING (auth.uid() = user_id);
CREATE POLICY "Users can manage own dsa problems" ON public.ascend_dsa_problems FOR ALL USING (auth.uid() = user_id);
CREATE POLICY "Users can manage own projects" ON public.ascend_projects FOR ALL USING (auth.uid() = user_id);
CREATE POLICY "Users can manage own sessions" ON public.ascend_study_sessions FOR ALL USING (auth.uid() = user_id);
CREATE POLICY "Users can manage own resources" ON public.ascend_resources FOR ALL USING (auth.uid() = user_id);
CREATE POLICY "Users can manage own priorities" ON public.ascend_today_priorities FOR ALL USING (auth.uid() = user_id);
CREATE POLICY "Users can manage own goals" ON public.ascend_weekly_goals FOR ALL USING (auth.uid() = user_id);
CREATE POLICY "Users can manage own reviews" ON public.ascend_weekly_reviews FOR ALL USING (auth.uid() = user_id);
CREATE POLICY "Users can manage own settings" ON public.ascend_settings FOR ALL USING (auth.uid() = user_id);

-- ==============================================================================
-- PERFORMANCE INDEXES
-- ==============================================================================
CREATE INDEX IF NOT EXISTS idx_ascend_skills_user_phase ON public.ascend_skills(user_id, phase_id);
CREATE INDEX IF NOT EXISTS idx_ascend_skills_status ON public.ascend_skills(user_id, learning_status);
CREATE INDEX IF NOT EXISTS idx_ascend_dsa_user_topic ON public.ascend_dsa_problems(user_id, topic);
CREATE INDEX IF NOT EXISTS idx_ascend_dsa_revision ON public.ascend_dsa_problems(user_id, needs_revision);
CREATE INDEX IF NOT EXISTS idx_ascend_sessions_user_date ON public.ascend_study_sessions(user_id, date);
CREATE INDEX IF NOT EXISTS idx_ascend_projects_user ON public.ascend_projects(user_id, status);
