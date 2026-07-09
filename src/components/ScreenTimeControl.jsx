import { useState } from 'react';
import './ScreenTimeControl.css';

export default function ScreenTimeControl() {
  const [timeLimit, setTimeLimit] = useState(60);

  const handleSliderChange = (e) => {
    setTimeLimit(Number(e.target.value));
  };

  return (
    <div className="screen-time chunky-card animate-fade-in-up delay-5" id="screen-time-control">
      <div className="screen-time__content">
        <h2 className="screen-time__title text-headline-md">Kawalan Masa</h2>
        <p className="screen-time__desc text-body-md">Tetapkan had masa bermain harian.</p>

        <div className="screen-time__limit-row">
          <span className="text-body-lg" style={{ fontWeight: 700, color: 'var(--color-on-surface)' }}>
            Had Harian
          </span>
          <span className="screen-time__limit-badge text-body-lg">
            {timeLimit} minit
          </span>
        </div>

        <input
          type="range"
          min="15"
          max="120"
          step="15"
          value={timeLimit}
          onChange={handleSliderChange}
          className="screen-time__slider"
          id="time-limit-slider"
          aria-label="Had masa bermain harian"
        />

        <div className="screen-time__slider-labels">
          <span>15m</span>
          <span>120m</span>
        </div>
      </div>

      <button className="screen-time__save-btn chunky-btn text-body-lg" id="btn-save-settings">
        Simpan Tetapan
      </button>
    </div>
  );
}
