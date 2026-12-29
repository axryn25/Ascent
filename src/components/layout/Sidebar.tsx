import React from 'react';
import { useApp, NavigationSection } from '../../context/AppContext';
import { 
  LayoutDashboard, 
  Map, 
  Layers, 
  Code2, 
  FolderGit2, 
  CalendarCheck, 
  BookOpen, 
  Target, 
  FileText, 
  Settings,
  X,
  Sparkles,
  Compass,
  Heart
} from 'lucide-react';

interface SidebarProps {
  mobileOpen: boolean;
  setMobileOpen: (open: boolean) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ mobileOpen, setMobileOpen }) => {
  const { 
    activeSection, 
    setActiveSection, 
    activeDaysThisWeek,
    hoursThisWeek,
    overallCompletion, 
    settings 
  } = useApp();

  const navItems: { 
    id: NavigationSection; 
    label: string; 
    icon: React.ElementType; 
    badge?: string | number; 
    badgeColor?: string;
    group?: 'growth' | 'career' | 'system';
  }[] = [
    // Core
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard, group: 'growth' },
    { id: 'why', label: 'My Why', icon: Compass, group: 'growth' },
    { id: 'tracks', label: 'Life Tracks', icon: Heart, group: 'growth' },
    // Career development
    { id: 'roadmap', label: 'Learning Roadmap', icon: Map, badge: `${overallCompletion}%`, badgeColor: 'bg-accent-muted/20 text-accent-muted', group: 'career' },
    { id: 'skills', label: 'Skill Inventory', icon: Layers, group: 'career' },
    { id: 'dsa', label: 'DSA Practice', icon: Code2, group: 'career' },
    { id: 'projects', label: 'Projects', icon: FolderGit2, group: 'career' },
    // Planning & Resources
    { id: 'planner', label: 'Weekly Planner', icon: CalendarCheck, group: 'system' },
    { id: 'resources', label: 'Resources', icon: BookOpen, group: 'system' },
    { id: 'readiness', label: 'Career Readiness', icon: Target, group: 'system' },
    { id: 'reviews', label: 'Weekly Review', icon: FileText, group: 'system' },
    { id: 'settings', label: 'Settings', icon: Settings, group: 'system' },
  ];

  const handleNavClick = (id: NavigationSection) => {
    setActiveSection(id);
    setMobileOpen(false);
  };

  const GROUP_LABELS: Record<string, string> = {
    growth: 'Personal Growth',
    career: 'Career Development',
    system: 'Planning & System',
  };

  const groups = ['growth', 'career', 'system'] as const;

  return (
    <>
      {/* Mobile backdrop */}
      {mobileOpen && (
        <div 
          className="fixed inset-0 bg-black/70 backdrop-blur-sm z-40 lg:hidden"
          onClick={() => setMobileOpen(false)}
        />
      )}

      {/* Sidebar container */}
      <aside 
        className={`fixed top-0 bottom-0 left-0 z-40 w-64 bg-bg-secondary border-r border-slate-800/80 flex flex-col transition-transform duration-200 ease-in-out lg:translate-x-0 ${
          mobileOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        {/* Brand header */}
        <div className="p-5 border-b border-slate-800/60 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-accent-muted/20 flex items-center justify-center">
              <Sparkles className="w-5 h-5 text-accent-muted" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-bold text-base tracking-wider text-text-primary font-mono">ASCEND</span>
                <span className="text-[9px] font-mono px-1.5 py-0.5 rounded bg-accent-muted/20 text-accent-muted font-semibold uppercase border border-accent-muted/20">MVP</span>
              </div>
              <p className="text-[11px] text-text-secondary font-medium">Progress Without Punishment</p>
            </div>
          </div>
          <button 
            onClick={() => setMobileOpen(false)}
            className="p-1 rounded-md text-text-secondary hover:text-text-primary hover:bg-bg-elevated lg:hidden"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Target Role Pill */}
        <div className="px-4 py-3 bg-bg-main/40 border-b border-slate-800/40">
          <p className="text-[10px] uppercase font-mono tracking-wider text-text-secondary">Focus Path</p>
          <p className="text-xs font-semibold text-text-primary truncate mt-0.5">
            {settings.target_roles[0] || 'Software Engineer'}
          </p>
        </div>

        {/* Navigation list with groups */}
        <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-5">
          {groups.map(group => {
            const groupItems = navItems.filter(item => item.group === group);
            return (
              <div key={group}>
                <div className="px-2 mb-1">
                  <span className="text-[9px] uppercase font-mono tracking-widest text-slate-500 font-semibold">
                    {GROUP_LABELS[group]}
                  </span>
                </div>
                <div className="space-y-0.5">
                  {groupItems.map(item => {
                    const Icon = item.icon;
                    const isActive = activeSection === item.id;
                    return (
                      <button
                        key={item.id}
                        onClick={() => handleNavClick(item.id)}
                        className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-medium transition-colors ${
                          isActive 
                            ? 'bg-accent-muted/20 text-accent-muted border border-accent-muted/30 font-semibold' 
                            : 'text-text-secondary hover:bg-bg-elevated hover:text-text-primary'
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <Icon className={`w-4 h-4 ${isActive ? 'text-accent-muted' : 'text-slate-500'}`} />
                          <span>{item.label}</span>
                        </div>
                        {item.badge && (
                          <span className={`text-[10px] font-mono px-2 py-0.5 rounded-full ${
                            isActive ? 'bg-accent-muted/30 text-accent-muted font-bold' : item.badgeColor || 'bg-bg-elevated text-text-secondary'
                          }`}>
                            {item.badge}
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </nav>

        {/* Consistency & Cadence Footer */}
        <div className="p-4 border-t border-slate-800/60 bg-bg-main/30">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-medium text-text-secondary flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-accent-success" />
              Consistency & Cadence
            </span>
            <span className="text-xs font-bold font-mono text-accent-success">{activeDaysThisWeek} days</span>
          </div>
          <div className="w-full bg-slate-800 rounded-full h-1.5 overflow-hidden">
            <div 
              className="bg-accent-success h-full rounded-full transition-all duration-500"
              style={{ width: `${Math.min(100, (activeDaysThisWeek / 5) * 100)}%` }}
            />
          </div>
          <p className="text-[10px] text-text-secondary mt-2 font-mono flex items-center justify-between">
            <span>Rest honored</span>
            <span className="text-text-primary font-semibold">{hoursThisWeek}h / {settings.weekly_target_hours}h</span>
          </p>
        </div>
      </aside>
    </>
  );
};
