import './Achievements.css';

const BADGES = [
  {
    id: 1,
    name: 'Pembaca Pintar',
    desc: 'Lengkapkan 5 buku cerita',
    icon: 'auto_stories',
    color: 'var(--color-tertiary)',
    colorLight: 'var(--color-tertiary-fixed)',
    earned: true,
  },
  {
    id: 2,
    name: 'Pencinta Huruf',
    desc: 'Kuasai 20 huruf',
    icon: 'spellcheck',
    color: 'var(--color-primary)',
    colorLight: 'var(--color-primary-fixed)',
    earned: true,
  },
  {
    id: 3,
    name: 'Bintang Emas',
    desc: 'Kumpul 100 bintang',
    icon: 'workspace_premium',
    color: 'var(--color-secondary)',
    colorLight: 'var(--color-secondary-fixed)',
    earned: true,
  },
  {
    id: 4,
    name: 'Penjelajah',
    desc: 'Lawati semua 3 dunia',
    icon: 'explore',
    color: 'var(--color-primary)',
    colorLight: 'var(--color-primary-fixed)',
    earned: true,
  },
  {
    id: 5,
    name: 'Raja Nombor',
    desc: 'Lengkapkan Dunia Nombor',
    icon: 'emoji_events',
    color: 'var(--color-tertiary)',
    colorLight: 'var(--color-tertiary-fixed)',
    earned: true,
  },
  {
    id: 6,
    name: 'Kawan Haiwan',
    desc: 'Selesai 15 tahap Haiwan',
    icon: 'pets',
    color: 'var(--color-primary)',
    colorLight: 'var(--color-primary-fixed)',
    earned: false,
  },
];

export default function Achievements() {
  const earnedCount = BADGES.filter(b => b.earned).length;

  return (
    <section className="achievements chunky-card animate-fade-in-up delay-6" id="achievements">
      <div className="achievements__header">
        <div>
          <h2 className="text-headline-md" style={{ color: 'var(--color-primary)' }}>
            Pencapaian
          </h2>
          <p className="text-body-md" style={{ color: 'var(--color-on-surface-variant)' }}>
            Koleksi lencana pencapaian Adam
          </p>
        </div>
        <div className="achievements__counter">
          <span className="material-symbols-outlined filled" style={{ color: 'var(--color-secondary)', fontSize: '24px' }}>
            military_tech
          </span>
          <span className="text-body-lg" style={{ color: 'var(--color-primary)', fontWeight: 700 }}>
            {earnedCount}/{BADGES.length}
          </span>
        </div>
      </div>

      <div className="achievements__grid">
        {BADGES.map((badge, index) => (
          <div
            key={badge.id}
            className={`badge-card animate-scale-in ${!badge.earned ? 'badge-card--locked' : ''}`}
            style={{ animationDelay: `${0.6 + index * 0.08}s`, opacity: 0 }}
            id={`badge-${badge.id}`}
          >
            <div className="badge-card__icon" style={{ backgroundColor: badge.earned ? badge.colorLight : 'var(--color-surface-variant)' }}>
              <span
                className="material-symbols-outlined filled"
                style={{ fontSize: '32px', color: badge.earned ? badge.color : 'var(--color-outline)' }}
              >
                {badge.earned ? badge.icon : 'lock'}
              </span>
            </div>
            <h4 className="text-body-md badge-card__name">{badge.name}</h4>
            <p className="text-label-md badge-card__desc">{badge.desc}</p>
            {badge.earned && (
              <div className="badge-card__earned-tag text-label-md">
                <span className="material-symbols-outlined filled" style={{ fontSize: '12px' }}>verified</span>
                Dicapai
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
