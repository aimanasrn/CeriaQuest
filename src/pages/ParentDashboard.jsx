import { useState } from 'react';
import DashboardHeader from '../components/DashboardHeader';
import StatCard from '../components/StatCard';
import WorldProgress from '../components/WorldProgress';
import ScreenTimeControl from '../components/ScreenTimeControl';
import ActivityLog from '../components/ActivityLog';

export default function ParentDashboard() {
  const [activeChild, setActiveChild] = useState('adam');

  return (
    <main className="page-container" id="main-content">
      {/* Header & Profile Switcher */}
      <DashboardHeader activeChild={activeChild} onSwitchChild={setActiveChild} />

      {/* Stats Grid */}
      <section className="stats-grid" id="stats-section" aria-label="Statistik pembelajaran">
        <StatCard
          icon="sort_by_alpha"
          iconColor="var(--color-secondary)"
          iconBg="var(--color-secondary-fixed)"
          label="Huruf Dikuasai"
          value="24"
          suffix="/26"
          animDelay="delay-1"
        />
        <StatCard
          icon="schedule"
          iconColor="var(--color-primary)"
          iconBg="var(--color-primary-fixed)"
          label="Masa Bermain"
          value="3.5"
          suffix="jam"
          animDelay="delay-2"
        />
        <StatCard
          icon="star"
          iconColor="var(--color-tertiary)"
          iconBg="var(--color-tertiary-fixed)"
          label="Bintang Dikumpul"
          value="142"
          animDelay="delay-3"
        />
      </section>

      {/* Progress & Controls Grid */}
      <section className="progress-grid" id="progress-section" aria-label="Kemajuan dan kawalan">
        <WorldProgress />
        <ScreenTimeControl />
      </section>

      {/* Activity Log */}
      <ActivityLog />
    </main>
  );
}
