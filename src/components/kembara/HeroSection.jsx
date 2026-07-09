import './HeroSection.css';

const AVATAR_URL = 'https://lh3.googleusercontent.com/aida-public/AB6AXuA0CdVtW8YX30zE6CZLK6pkfmi6tzNRz39_ym3TFDJxnNpS4Qnq_SzYuWyvqOANuwNO-gh1ftL6dhBYPUUnugElUEfPpSswlbISe4f2JmnVmxUXgTi2OoWg-ziDWU-3gMLYhfWUvK2bkqI3OIqgxT1QBVUhKJJPDTMe72vXFfFTHOUF0u_vGEi5_h8LFmySE7jeIPcvizycBbgqG7w9GRlPTWY85W__8Z67yz1gvpYZnWAmWRWKu2z4';

export default function HeroSection() {
  return (
    <section className="hero animate-fade-in-up" id="kembara-hero">
      <div className="hero__bg-pattern" aria-hidden="true">
        <div className="hero__circle hero__circle--1"></div>
        <div className="hero__circle hero__circle--2"></div>
        <div className="hero__circle hero__circle--3"></div>
      </div>

      <div className="hero__content">
        <div className="hero__text">
          <p className="hero__greeting text-body-lg">Selamat datang kembali! 👋</p>
          <h1 className="hero__title text-headline-lg">
            Hai, <span className="hero__name">Adam</span>!
          </h1>
          <p className="hero__subtitle text-body-md">
            Jom sambung pengembaraan hari ini. Dunia yang menakjubkan menanti!
          </p>
        </div>

        <div className="hero__avatar-wrapper">
          <img src={AVATAR_URL} alt="Avatar Adam" className="hero__avatar" />
          <div className="hero__stars-badge">
            <span className="material-symbols-outlined filled" style={{ color: 'var(--color-secondary)', fontSize: '18px' }}>star</span>
            <span className="text-label-lg" style={{ color: 'var(--color-secondary)' }}>142</span>
          </div>
        </div>
      </div>

      <div className="hero__streak-bar">
        <div className="hero__streak-item">
          <span className="material-symbols-outlined filled" style={{ color: 'var(--color-secondary)', fontSize: '20px' }}>local_fire_department</span>
          <span className="text-body-md" style={{ fontWeight: 700 }}>Streak 5 hari!</span>
        </div>
        <div className="hero__streak-days">
          {['I', 'S', 'R', 'K', 'J', 'S', 'A'].map((day, i) => (
            <div
              key={day + i}
              className={`hero__day-dot ${i < 5 ? 'hero__day-dot--done' : ''} ${i === 4 ? 'hero__day-dot--today' : ''}`}
              title={day}
            >
              <span className="text-label-md">{day}</span>
              {i < 5 && (
                <span className="material-symbols-outlined filled hero__day-check">check</span>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
