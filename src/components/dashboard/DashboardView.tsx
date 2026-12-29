import React from 'react';
import { WelcomeBanner } from './WelcomeBanner';
import { MetricCards } from './MetricCards';
import { PrimaryFocusCard } from './PrimaryFocusCard';
import { ContinueLearning } from './ContinueLearning';
import { TodayPriorities } from './TodayPriorities';
import { AccomplishmentsSection } from './AccomplishmentsSection';
import { LifeBalanceSummary } from './LifeBalanceSummary';
import { ProjectProgressCard } from './ProjectProgressCard';
import { DSASummaryCard } from './DSASummaryCard';
import { AnalyticsCharts } from './AnalyticsCharts';

export const DashboardView: React.FC = () => {
  return (
    <div className="space-y-6 max-w-7xl mx-auto pb-12">

      {/* 1. Warm Welcome Banner — Time-aware greeting + focus mode launcher */}
      <WelcomeBanner />

      {/* 2. Quick Metrics Row */}
      <MetricCards />

      {/* 3. Continue Where You Left Off */}
      <ContinueLearning />

      {/* 4. Primary Focus + Today's Priorities — dual column */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <PrimaryFocusCard />
        <TodayPriorities />
      </div>

      {/* 5. What Have I Accomplished — breakthroughs, creations, weekly cadence */}
      <AccomplishmentsSection />

      {/* 6. Projects + DSA in dual column */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <ProjectProgressCard />
        <DSASummaryCard />
      </div>

      {/* 7. Analytics Charts — weekly hours, subject mix, phase completion */}
      <AnalyticsCharts />

      {/* 8. Life Balance — Am I making room for the other things that matter? */}
      <LifeBalanceSummary />

    </div>
  );
};
