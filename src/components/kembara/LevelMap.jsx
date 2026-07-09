import './LevelMap.css';

const LEVELS = [
  { id: 1, name: 'Anjing Menyanyi', stars: 3, status: 'completed', icon: 'music_note' },
  { id: 2, name: 'Kucing Melukis', stars: 3, status: 'completed', icon: 'palette' },
  { id: 3, name: 'Burung Terbang', stars: 2, status: 'completed', icon: 'flutter' },
  { id: 4, name: 'Ikan Berenang', stars: 3, status: 'completed', icon: 'pool' },
  { id: 5, name: 'Gajah Membaca', stars: 3, status: 'completed', icon: 'menu_book' },
  { id: 6, name: 'Monyet Mengira', stars: 3, status: 'completed', icon: 'calculate' },
  { id: 7, name: 'Arnab Melompat', stars: 0, status: 'current', icon: 'cruelty_free' },
  { id: 8, name: 'Singa Perkasa', stars: 0, status: 'locked', icon: 'lock' },
  { id: 9, name: 'Zirafah Tinggi', stars: 0, status: 'locked', icon: 'lock' },
  { id: 10, name: 'Lumba-lumba Bijak', stars: 0, status: 'locked', icon: 'lock' },
];

function StarRating({ count }) {
  return (
    <div className="level-stars">
      {[1, 2, 3].map((s) => (
        <span
          key={s}
          className={`material-symbols-outlined ${s <= count ? 'filled' : ''} level-star`}
          style={{ color: s <= count ? 'var(--color-secondary)' : 'var(--color-surface-dim)', fontSize: '16px' }}
        >
          star
        </span>
      ))}
    </div>
  );
}

export default function LevelMap() {
  return (
    <section className="level-map chunky-card animate-fade-in-up delay-5" id="level-map">
      <div className="level-map__header">
        <h2 className="text-headline-md" style={{ color: 'var(--color-primary)' }}>
          Peta Tahap — Dunia Haiwan
        </h2>
        <p className="text-body-md" style={{ color: 'var(--color-on-surface-variant)' }}>
          Ikuti laluan untuk kuasai semua huruf!
        </p>
      </div>

      <div className="level-map__path">
        {LEVELS.map((level, index) => (
          <div key={level.id} className="level-map__item">
            {index > 0 && (
              <div className={`level-map__connector ${level.status === 'locked' ? 'level-map__connector--locked' : ''}`}></div>
            )}
            <button
              className={`level-node level-node--${level.status}`}
              id={`level-node-${level.id}`}
              disabled={level.status === 'locked'}
              title={level.name}
            >
              <div className="level-node__circle">
                <span className="material-symbols-outlined filled" style={{ fontSize: '24px' }}>
                  {level.status === 'locked' ? 'lock' : level.icon}
                </span>
              </div>
              {level.status === 'current' && (
                <div className="level-node__pulse" aria-hidden="true"></div>
              )}
            </button>
            <span className={`level-node__label text-label-md ${level.status === 'locked' ? 'level-node__label--locked' : ''}`}>
              {level.name}
            </span>
            {level.status === 'completed' && <StarRating count={level.stars} />}
            {level.status === 'current' && (
              <span className="level-node__current-tag text-label-md">Di sini!</span>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
