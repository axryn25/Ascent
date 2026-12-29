import React, { useState } from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { Sidebar } from './components/layout/Sidebar';
import { Header } from './components/layout/Header';
import { ToastContainer } from './components/layout/ToastContainer';
import { SkillModal } from './components/skills/SkillModal';
import { FocusModeModal } from './components/focus/FocusModeModal';

// Views
import { DashboardView } from './components/dashboard/DashboardView';
import { MyWhyView } from './components/why/MyWhyView';
import { LifeTracksView } from './components/tracks/LifeTracksView';
import { RoadmapView } from './components/roadmap/RoadmapView';
import { SkillInventoryView } from './components/skills/SkillInventoryView';
import { DSATrackerView } from './components/dsa/DSATrackerView';
import { ProjectsView } from './components/projects/ProjectsView';
import { WeeklyPlannerView } from './components/planner/WeeklyPlannerView';
import { ResourcesView } from './components/resources/ResourcesView';
import { CareerReadinessView } from './components/readiness/CareerReadinessView';
import { WeeklyReviewView } from './components/review/WeeklyReviewView';
import { SettingsView } from './components/settings/SettingsView';

const MainLayout: React.FC = () => {
  const { activeSection } = useApp();
  const [mobileOpen, setMobileOpen] = useState(false);

  const renderActiveSection = () => {
    switch (activeSection) {
      case 'dashboard': return <DashboardView />;
      case 'why': return <MyWhyView />;
      case 'tracks': return <LifeTracksView />;
      case 'roadmap': return <RoadmapView />;
      case 'skills': return <SkillInventoryView />;
      case 'dsa': return <DSATrackerView />;
      case 'projects': return <ProjectsView />;
      case 'planner': return <WeeklyPlannerView />;
      case 'resources': return <ResourcesView />;
      case 'readiness': return <CareerReadinessView />;
      case 'reviews': return <WeeklyReviewView />;
      case 'settings': return <SettingsView />;
      default: return <DashboardView />;
    }
  };

  return (
    <div className="min-h-screen bg-bg-main text-text-primary flex">
      {/* Sidebar navigation */}
      <Sidebar mobileOpen={mobileOpen} setMobileOpen={setMobileOpen} />

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0 lg:pl-64">
        <Header onOpenMobileMenu={() => setMobileOpen(true)} />
        <main className="flex-1 p-4 lg:p-8 overflow-y-auto">
          {renderActiveSection()}
        </main>
      </div>

      {/* Global Interactive Modals */}
      <SkillModal />
      <FocusModeModal />
      <ToastContainer />
    </div>
  );
};

export function App() {
  return (
    <AppProvider>
      <MainLayout />
    </AppProvider>
  );
}

export default App;
