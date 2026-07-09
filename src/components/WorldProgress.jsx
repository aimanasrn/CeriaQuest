import './WorldProgress.css';

const PROGRESS_DATA = [
  { name: 'Dunia Haiwan', percentage: 85, color: 'var(--color-primary)', icon: 'pets' },
  { name: 'Dunia Angkasa', percentage: 40, color: 'var(--color-secondary)', icon: 'rocket' },
  { name: 'Dunia Nombor', percentage: 100, color: 'var(--color-tertiary)', icon: '123' },
];

export default function WorldProgress() {
  return (
    <div className="world-progress chunky-card animate-fade-in-up delay-4" id="world-progress">
      <h2 className="world-progress__title text-headline-md">Kemajuan Dunia</h2>
      <div className="world-progress__list">
        {PROGRESS_DATA.map((world) => (
          <div key={world.name} className="world-progress__item">
            <div className="world-progress__item-header">
              <span className="text-body-md" style={{ color: 'var(--color-on-surface)' }}>
                {world.name}
              </span>
              <span className="text-body-md" style={{ color: world.color, fontWeight: 700 }}>
                {world.percentage}%
              </span>
            </div>
            <div className="world-progress__bar-track">
              <div
                className="world-progress__bar-fill animate-progress-fill"
                style={{ width: `${world.percentage}%`, backgroundColor: world.color }}
              >
                <span className="material-symbols-outlined filled world-progress__bar-icon">
                  {world.icon}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
