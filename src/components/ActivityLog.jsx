import './ActivityLog.css';

const ACTIVITIES = [
  {
    id: 1,
    icon: 'check_circle',
    iconColor: 'var(--color-secondary)',
    iconBg: 'var(--color-secondary-fixed)',
    title: 'Tamat Tahap: Monyet Mengira',
    subtitle: 'Dunia Haiwan • 3 Bintang',
    time: 'Hari Ini, 3:45 PM',
  },
  {
    id: 2,
    icon: 'extension',
    iconColor: 'var(--color-primary)',
    iconBg: 'var(--color-primary-fixed)',
    title: 'Main: Teka-teki Abjad',
    subtitle: 'Latihan Bebas • 15 Minit',
    time: 'Hari Ini, 3:20 PM',
  },
  {
    id: 3,
    icon: 'emoji_events',
    iconColor: 'var(--color-tertiary)',
    iconBg: 'var(--color-tertiary-fixed)',
    title: 'Pencapaian: Pembaca Pintar',
    subtitle: 'Lengkapkan 5 buku cerita.',
    time: 'Semalam',
  },
];

export default function ActivityLog() {
  return (
    <div className="activity-log chunky-card animate-fade-in-up delay-6" id="activity-log">
      <h2 className="activity-log__title text-headline-md">Aktiviti Terkini</h2>

      <div className="activity-log__list">
        {ACTIVITIES.map((activity, index) => (
          <div
            key={activity.id}
            className={`activity-log__item animate-slide-in-right`}
            style={{ animationDelay: `${0.6 + index * 0.1}s` }}
            id={`activity-item-${activity.id}`}
          >
            <div className="activity-log__item-icon" style={{ backgroundColor: activity.iconBg }}>
              <span
                className="material-symbols-outlined filled"
                style={{ color: activity.iconColor }}
              >
                {activity.icon}
              </span>
            </div>
            <div className="activity-log__item-content">
              <h4 className="text-body-lg" style={{ color: 'var(--color-on-surface)' }}>
                {activity.title}
              </h4>
              <p className="text-body-md" style={{ color: 'var(--color-on-surface-variant)' }}>
                {activity.subtitle}
              </p>
            </div>
            <span className="activity-log__item-time text-body-md">{activity.time}</span>
          </div>
        ))}
      </div>

      <button className="activity-log__view-all text-body-md" id="btn-view-all-activity">
        Lihat Semua Aktiviti
        <span className="material-symbols-outlined" style={{ fontSize: '14px' }}>arrow_forward</span>
      </button>
    </div>
  );
}
