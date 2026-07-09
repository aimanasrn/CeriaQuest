import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './GameLevel.css';

const OPTIONS = [
  { id: 'A', letter: 'P', color: 'var(--color-tertiary)', bg: 'var(--color-tertiary-fixed)' },
  { id: 'B', letter: 'R', color: 'var(--color-primary)', bg: 'var(--color-primary-fixed)' }, // Correct answer
  { id: 'C', letter: 'S', color: 'var(--color-secondary)', bg: 'var(--color-secondary-fixed)' },
  { id: 'D', letter: 'Q', color: 'var(--color-outline)', bg: 'var(--color-surface-variant)' },
];

export default function GameLevel() {
  const navigate = useNavigate();
  const [selected, setSelected] = useState(null);
  const [showSuccess, setShowSuccess] = useState(false);

  const handleSelect = (option) => {
    if (selected) return;
    setSelected(option.id);
    
    if (option.letter === 'R') {
      setTimeout(() => setShowSuccess(true), 800);
    } else {
      setTimeout(() => setSelected(null), 1000); // Reset after wrong answer
    }
  };

  const handleExit = () => {
    navigate('/kembara');
  };

  return (
    <div className="game-level">
      <div className="game-level__header">
        <button className="game-level__exit-btn" onClick={handleExit} aria-label="Keluar">
          <span className="material-symbols-outlined filled">close</span>
        </button>
        <div className="game-level__progress-bar">
          <div className="game-level__progress-fill" style={{ width: '40%' }}></div>
        </div>
        <div className="game-level__score">
          <span className="material-symbols-outlined filled" style={{ color: 'var(--color-secondary)' }}>star</span>
          <span className="text-body-lg" style={{ color: 'var(--color-on-surface)', fontWeight: 800 }}>142</span>
        </div>
      </div>

      <div className="game-level__content animate-fade-in-up">
        <div className="game-level__question-box chunky-card">
          <h1 className="text-headline-lg" style={{ color: 'var(--color-primary)', textAlign: 'center', marginBottom: '24px' }}>
            Pilih huruf awalan untuk:
          </h1>
          <div className="game-level__image-wrapper">
            <span className="material-symbols-outlined filled" style={{ fontSize: '120px', color: 'var(--color-primary)' }}>
              cruelty_free
            </span>
            <h2 className="text-display-lg" style={{ color: 'var(--color-on-surface)', marginTop: '16px' }}>
              _ R N A B
            </h2>
          </div>
        </div>

        <div className="game-level__options">
          {OPTIONS.map((option, index) => {
            const isSelected = selected === option.id;
            const isCorrect = option.letter === 'R';
            
            let stateClass = '';
            if (isSelected) {
              stateClass = isCorrect ? 'game-option--correct' : 'game-option--wrong';
            } else if (selected && isCorrect) {
              stateClass = 'game-option--disabled';
            }

            return (
              <button
                key={option.id}
                className={`game-option chunky-card animate-scale-in ${stateClass}`}
                style={{ 
                  animationDelay: `${0.2 + index * 0.1}s`,
                  '--opt-color': option.color,
                  '--opt-bg': option.bg
                }}
                onClick={() => handleSelect(option)}
                disabled={selected !== null}
              >
                <span className="text-display-lg">{option.letter}</span>
                {isSelected && (
                  <div className="game-option__feedback">
                    <span className="material-symbols-outlined filled">
                      {isCorrect ? 'check_circle' : 'cancel'}
                    </span>
                  </div>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {showSuccess && (
        <div className="game-modal-overlay">
          <div className="game-modal chunky-card animate-scale-in">
            <div className="game-modal__icon">
              <span className="material-symbols-outlined filled" style={{ fontSize: '64px', color: 'var(--color-primary)' }}>
                star
              </span>
            </div>
            <h2 className="text-display-lg" style={{ color: 'var(--color-primary)', margin: '16px 0' }}>
              Tahniah!
            </h2>
            <p className="text-headline-md" style={{ color: 'var(--color-on-surface-variant)', marginBottom: '32px' }}>
              R untuk Arnab!
            </p>
            <button className="chunky-btn text-body-lg" style={{ width: '100%', padding: '16px', backgroundColor: 'var(--color-primary)', color: 'white', borderRadius: 'var(--radius-default)' }} onClick={handleExit}>
              Seterusnya
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
