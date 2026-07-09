import './StatCard.css';

export default function StatCard({ icon, iconColor, iconBg, label, value, suffix, animDelay }) {
  return (
    <div className={`stat-card chunky-card animate-scale-in ${animDelay || ''}`}>
      <div className="stat-card__icon-wrapper" style={{ backgroundColor: iconBg }}>
        <span
          className="material-symbols-outlined filled stat-card__icon"
          style={{ color: iconColor, fontSize: '36px' }}
        >
          {icon}
        </span>
      </div>
      <h3 className="stat-card__label text-body-lg">{label}</h3>
      <p className="stat-card__value text-display-lg">
        {value}
        {suffix && <span className="stat-card__suffix text-headline-md">{suffix}</span>}
      </p>
    </div>
  );
}
