# Project ASCEND — Personal Engineering Career Tracker

A comprehensive personal learning management, skill tracking, DSA practice, project management, and career preparation platform designed for a Computer Science undergraduate systematically developing the skills to become:

1. A professional Software Engineer (initially targeting Backend Development).
2. An Applied AI Engineer.
3. A Forward Deployed Engineer (FDE).

---

## Architecture & Technology Stack

- **Frontend**: React 18 + TypeScript + Vite.
- **Styling**: Tailwind CSS (dark-mode first, minimal, responsive typography and controls).
- **Icons**: Lucide (`lucide-react`).
- **Charts & Data Visualizations**: Recharts.
- **Backend & Database**: Supabase PostgreSQL with Row Level Security (RLS) policies.
- **Persistence & Offline Fallback**: Dual-layer architecture:
  - Immediate local storage persistence: zero blank screens or setup roadblocks.
  - Seamless Supabase cloud sync with 1-click connection check and live status indicator.
  - Full PostgreSQL DDL migration script with RLS included in `supabase-schema.sql` and viewable in Settings.
  - Timestamped JSON export and import for disaster recovery.

---

## Core Sections & Features

### 1. Dashboard (`src/components/dashboard/`)
- Central overview of career development:
  - Overall roadmap completion (%)
  - Current learning phase
  - Total cumulative study hours
  - Weekly study-hour target (default 8h, adjustable in settings) and hours studied this week
  - Current daily learning streak
  - Active learning topics count
  - Visual analytics charts:
    - Weekly study hours (bar chart)
    - Subject mix allocation (donut chart)
    - Phase completion breakdown (horizontal bar chart)
    - 14-day cumulative study activity (area chart)
  - **Continue Learning**: Surfaces the next incomplete topic in your active phase with a 1-click jump into practice.
  - **Today's Priorities**: Interactive daily checklist with categories and links to curriculum topics.
  - **Project Velocity**: Summary of active projects with milestone progress.
  - **DSA Rigor Summary**: Independent vs hint vs solution breakdown.

### 2. Learning Roadmap (`src/components/roadmap/RoadmapView.tsx`)
- Structured across 5 major phases:
  - **Phase 1: Core Software Engineering** (Java Programming, DSA, SQL & DBMS, CS Fundamentals, Developer Tools).
  - **Phase 2: Backend Engineering** (Web Protocols, Spring Framework & Spring Boot, Security & Validation, Testing & Patterns).
  - **Phase 3: Cloud and Infrastructure** (Linux & Containers, Cloud Platforms & CI/CD, Distributed Systems & Caching).
  - **Phase 4: Applied AI Engineering** (Python for AI, Embeddings & Vectors, LLM Engineering, RAG Pipelines, Autonomous AI Agents, AI Production).
  - **Phase 5: Forward Deployed Engineering** (Technical Discovery & Specs, Rapid Prototyping & System Integration, Cloud Deployment & Business Impact).
- Interactive collapsible module accordions with quick status toggles and direct skill detail modal triggers.

### 3. Skill Inventory System (`src/components/skills/`)
- Tracks every individual learning topic with:
  - Parent module & phase
  - Learning status: *Not Started | Learning | Practising | Needs Revision | Completed*
  - Priority: *High | Medium | Low*
  - Difficulty: *Beginner | Intermediate | Advanced*
  - Practical application tier: *Theoretical only | Toy project / Exercises | Applied in Major Project | Production-grade*
  - **Independent 1 to 5 Proficiency Scale**:
    1. *Unfamiliar*
    2. *Basic understanding*
    3. *Can implement with references*
    4. *Can implement independently*
    5. *Can explain, optimize, and apply in real projects*
  - Independent proficiency is decoupled from completion status (finishing a tutorial doesn't equal mastery).
  - Multi-dimensional filters (search, phase, status, proficiency, application tier, priority).

### 4. DSA Practice Tracker (`src/components/dsa/`)
- Tracks:
  - Problem name, platform (LeetCode, Codeforces, HackerRank, NeetCode, Custom), URL
  - Topic, difficulty (Easy, Medium, Hard)
  - Derivation honesty:
    - Solved 100% Independently
    - Needed Hints
    - Needed Solution (strictly disqualified from independent status)
  - Time taken (minutes), time complexity, space complexity
  - Personal algorithmic notes & edge cases
  - **Spaced Repetition Revision Queue**: Dedicated tab for problems marked or due for revision.
  - **Topic-wise Success Rate**: Objective calculation of independent solving capability per topic.

### 5. Project Management (`src/components/projects/`)
- Preloaded with the three flagship capstone projects:
  1. **Sentinel** — Real-Time Incident Detection and Monitoring System (Spring Boot 3, PostgreSQL, Docker, REST API, JUnit 5).
  2. **Emergency Location Search** — R-Tree Implementation in Java (from scratch, JMH benchmarks, 2D bounding boxes).
  3. **Enterprise AI Knowledge Assistant** — Spring Boot + Python + PostgreSQL + pgvector + RAG + Google Gemini API.
- Milestone progress bars with due dates and checkboxes.
- Linkage to demonstrated curriculum skills.
- Architecture RFC and documentation attachments.
- Add, edit, and track custom projects.

### 6. Weekly Study Planner (`src/components/planner/`)
- Target: 8 hours/week (configurable).
- Planned vs actual comparison:
  - DSA: 3 hours planned
  - Java: 2 hours planned
  - SQL/DBMS: 2 hours planned
  - Projects & Revision: 1 hour planned
- Add study sessions manually or use the **Live Study Focus Timer** from the top bar.
- Weekly goals checklist.
- Compassionate tracking: does not punish missed hours; provides clear weekly adjustments.

### 7. Resource Library (`src/components/resources/`)
- Catalog of high-signal learning assets:
  - Documentation, Books, Courses, Videos, Articles, Practice Platforms, Project References.
  - Filtering by type, pricing (Free/Paid), completion status, and platform.
  - Direct links to associated curriculum skills.

### 8. Career Readiness Matrix (`src/components/readiness/CareerReadinessView.tsx`)
- 9 Core Engineering Competencies evaluated on 0–100% scale:
  - Java Proficiency, DSA Rigor, SQL & DBMS, Backend Architecture, Cloud & Infra, Applied AI, FDE Capabilities, Project Portfolio, Technical Communication.
- Configurable readiness evaluation for 5 target career roles:
  1. SWE Internship Applications
  2. Entry-Level Software Engineer
  3. Backend Software Engineer
  4. Applied AI Engineer
  5. Forward Deployed Engineer (FDE)
- Actionable Gap Analysis: shows exact required skills below threshold, missing independent DSA count, and missing project proof-of-work.

### 9. Weekly Review (`src/components/review/WeeklyReviewView.tsx`)
- Retrospective logging:
  - Hours studied & problems solved
  - Week-over-week trajectory delta (+/- hours, +/- solved problems)
  - Skills improved, projects progressed
  - Difficulties & blockers encountered
  - Topics flagged for spaced repetition
  - Commitments for next week

### 10. Settings & Data Safety (`src/components/settings/`)
- Supabase configuration (URL & Anon Key) with live ping test.
- View & copy complete PostgreSQL schema with Row Level Security.
- Export full JSON backup (`ascend-career-backup-YYYY-MM-DD.json`).
- Restore backup with format validation and safety confirmation dialog.

---

## Running the Application Locally

```bash
cd /Users/vrishin/Documents/CODE/Ascent

# Install dependencies (already completed)
npm install

# Run the local Vite dev server
npm run dev
```

Visit `http://localhost:5173/` in your browser.
To test production build:
```bash
npm run build
npm run preview
```
