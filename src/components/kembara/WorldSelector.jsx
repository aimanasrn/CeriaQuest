import { useState } from 'react';
import './WorldSelector.css';

const WORLDS = [
  {
    id: 'haiwan',
    name: 'Dunia Haiwan',
    description: 'Belajar huruf & nombor bersama haiwan!',
    icon: 'pets',
    color: 'var(--color-primary)',
    colorLight: 'var(--color-primary-fixed)',
    colorDark: 'var(--color-on-primary-fixed-variant)',
    progress: 85,
    levels: 20,
    completed: 17,
    locked: false,
  },
  {
    id: 'angkasa',
    name: 'Dunia Angkasa',
    description: 'Terokai planet & bintang di angkasa lepas!',
    icon: 'rocket',
    color: 'var(--color-secondary)',
    colorLight: 'var(--color-secondary-fixed)',
    colorDark: 'var(--color-on-secondary-fixed-variant)',
    progress: 40,
    levels: 20,
    completed: 8,
    locked: false,
  },
  {
    id: 'nombor',
    name: 'Dunia Nombor',
    description: 'Kuasai matematik dengan permainan seronok!',
    icon: '123',
    color: 'var(--color-tertiary)',
    colorLight: 'var(--color-tertiary-fixed)',
    colorDark: 'var(--color-on-tertiary-fixed-variant)',
    progress: 100,
    levels: 20,
    completed: 20,
    locked: false,
  },
  {
    id: 'lautan',
    name: 'Dunia Lautan',
    description: 'Selami dunia bawah laut yang ajaib!',
    icon: 'water',
    color: '#2196F3',
    colorLight: '#BBDEFB',
    colorDark: '#0D47A1',
    progress: 0,
    levels: 20,
    completed: 0,
    locked: true,
  },
];

export default function WorldSelector() {
  const [hoveredWorld, setHoveredWorld] = useState(null);

  return (
    <section className="world-selector animate-fade-in-up delay-1" id="world-selector">
      <div className="world-selector__header">
        <h2 className="text-headline-md" style={{ color: 'var(--color-primary)' }}>Pilih Dunia</h2>
        <p className="text-body-md" style={{ color: 'var(--color-on-surface-variant)' }}>
          Pilih dunia untuk mula pengembaraan!
        </p>
      </div>

      <div className="world-selector__grid">
        {WORLDS.map((world, index) => (
          <button
            key={world.id}
            className={`world-card chunky-card animate-scale-in ${world.locked ? 'world-card--locked' : ''}`}
            style={{ animationDelay: `${0.2 + index * 0.1}s`, opacity: 0 }}
            onMouseEnter={() => setHoveredWorld(world.id)}
            onMouseLeave={() => setHoveredWorld(null)}
            id={`world-card-${world.id}`}
            disabled={world.locked}
          >
            {world.locked && (
              <div className="world-card__lock-overlay">
                <span className="material-symbols-outlined filled" style={{ fontSize: '40px', color: 'var(--color-outline)' }}>lock</span>
                <span className="text-body-md" style={{ color: 'var(--color-outline)' }}>Akan Datang</span>
              </div>
            )}

            <div className="world-card__icon-circle" style={{ backgroundColor: world.colorLight }}>
              <span
                className="material-symbols-outlined filled"
                style={{ fontSize: '40px', color: world.color }}
              >
                {world.icon}
              </span>
            </div>

            <h3 className="world-card__name text-body-lg">{world.name}</h3>
            <p className="world-card__desc text-label-md">{world.description}</p>

            {!world.locked && (
              <>
                <div className="world-card__progress-track">
                  <div
                    className="world-card__progress-fill"
                    style={{ width: `${world.progress}%`, backgroundColor: world.color }}
                  ></div>
                </div>
                <div className="world-card__meta">
                  <span className="text-label-md" style={{ color: 'var(--color-on-surface-variant)' }}>
                    {world.completed}/{world.levels} tahap
                  </span>
                  {world.progress === 100 && (
                    <span className="world-card__complete-badge text-label-md">
                      <span className="material-symbols-outlined filled" style={{ fontSize: '14px' }}>verified</span>
                      Selesai!
                    </span>
                  )}
                </div>
              </>
            )}

            {!world.locked && hoveredWorld === world.id && (
              <div className="world-card__play-hint text-label-lg" style={{ backgroundColor: world.color }}>
                Main Sekarang →
              </div>
            )}
          </button>
        ))}
      </div>
    </section>
  );
}
