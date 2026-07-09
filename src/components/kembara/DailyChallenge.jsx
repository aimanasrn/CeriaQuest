import './DailyChallenge.css';

export default function DailyChallenge() {
  return (
    <div className="daily-challenge chunky-card animate-fade-in-up delay-4" id="daily-challenge">
      <div className="daily-challenge__glow" aria-hidden="true"></div>

      <div className="daily-challenge__icon-wrapper">
        <span className="material-symbols-outlined filled" style={{ fontSize: '40px', color: 'var(--color-secondary)' }}>
          bolt
        </span>
      </div>

      <h3 className="text-headline-md" style={{ color: 'var(--color-on-surface)' }}>
        Cabaran Harian
      </h3>

      <p className="text-body-md" style={{ color: 'var(--color-on-surface-variant)', textAlign: 'center' }}>
        Selesaikan 3 tahap hari ini untuk mendapat bonus bintang!
      </p>

      <div className="daily-challenge__progress">
        <div className="daily-challenge__dots">
          <div className="daily-challenge__dot daily-challenge__dot--done">
            <span className="material-symbols-outlined filled" style={{ fontSize: '18px', color: 'white' }}>check</span>
          </div>
          <div className="daily-challenge__connector daily-challenge__connector--done"></div>
          <div className="daily-challenge__dot daily-challenge__dot--done">
            <span className="material-symbols-outlined filled" style={{ fontSize: '18px', color: 'white' }}>check</span>
          </div>
          <div className="daily-challenge__connector"></div>
          <div className="daily-challenge__dot daily-challenge__dot--current">
            <span className="text-label-lg" style={{ color: 'var(--color-secondary)' }}>3</span>
          </div>
        </div>
        <span className="text-label-md" style={{ color: 'var(--color-on-surface-variant)', marginTop: '8px' }}>
          2 / 3 selesai
        </span>
      </div>

      <div className="daily-challenge__reward">
        <span className="material-symbols-outlined filled" style={{ fontSize: '20px', color: 'var(--color-secondary)' }}>star</span>
        <span className="text-body-md" style={{ color: 'var(--color-secondary)', fontWeight: 700 }}>
          +25 Bintang Bonus
        </span>
      </div>

      <div className="daily-challenge__timer">
        <span className="material-symbols-outlined" style={{ fontSize: '16px', color: 'var(--color-outline)' }}>schedule</span>
        <span className="text-label-md" style={{ color: 'var(--color-outline)' }}>Tamat dalam 8 jam</span>
      </div>
    </div>
  );
}
