import { Link } from 'react-router-dom';
import './CurrentAdventure.css';

export default function CurrentAdventure() {
  return (
    <div className="current-adventure chunky-card animate-fade-in-up delay-3" id="current-adventure">
      <div className="current-adventure__header">
        <div className="current-adventure__badge">
          <span className="material-symbols-outlined filled" style={{ color: 'var(--color-primary)', fontSize: '20px' }}>play_circle</span>
          <span className="text-label-lg" style={{ color: 'var(--color-primary)' }}>Sedang Bermain</span>
        </div>
        <span className="text-label-md" style={{ color: 'var(--color-outline)' }}>Dunia Haiwan</span>
      </div>

      <div className="current-adventure__content">
        <div className="current-adventure__icon-wrapper">
          <span className="material-symbols-outlined filled" style={{ fontSize: '56px', color: 'var(--color-primary)' }}>
            cruelty_free
          </span>
        </div>

        <div className="current-adventure__info">
          <h3 className="text-headline-md" style={{ color: 'var(--color-on-surface)', marginBottom: '4px' }}>
            Tahap 18: Arnab Melompat
          </h3>
          <p className="text-body-md" style={{ color: 'var(--color-on-surface-variant)', marginBottom: '16px' }}>
            Bantu arnab melompat ke huruf yang betul! Belajar huruf Q dan R.
          </p>

          <div className="current-adventure__stats">
            <div className="current-adventure__stat">
              <span className="material-symbols-outlined filled" style={{ fontSize: '18px', color: 'var(--color-secondary)' }}>star</span>
              <span className="text-label-md">Sasaran: 3 Bintang</span>
            </div>
            <div className="current-adventure__stat">
              <span className="material-symbols-outlined filled" style={{ fontSize: '18px', color: 'var(--color-outline)' }}>timer</span>
              <span className="text-label-md">~5 minit</span>
            </div>
            <div className="current-adventure__stat">
              <span className="material-symbols-outlined filled" style={{ fontSize: '18px', color: 'var(--color-primary)' }}>trending_up</span>
              <span className="text-label-md">Sederhana</span>
            </div>
          </div>
        </div>
      </div>

      <Link to="/main/tahap-18" className="current-adventure__play-btn chunky-btn text-body-lg" id="btn-continue-play">
        <span className="material-symbols-outlined filled" style={{ fontSize: '24px' }}>play_arrow</span>
        Sambung Main
      </Link>
    </div>
  );
}
