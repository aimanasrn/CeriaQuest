import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './Onboarding.css';

export default function Onboarding() {
  const [step, setStep] = useState(1);
  const navigate = useNavigate();

  const handleNext = (e) => {
    e.preventDefault();
    if (step === 1) {
      setStep(2);
    } else {
      // Complete registration and go to dashboard
      navigate('/kembara');
    }
  };

  return (
    <main className="page-container onboarding-page" id="onboarding-content">
      <div className="onboarding-card chunky-card animate-scale-in">
        <div className="onboarding-card__header">
          <h1 className="text-display-lg" style={{ color: 'var(--color-primary)', textAlign: 'center' }}>
            Sertai CeriaQuest!
          </h1>
          <div className="onboarding-steps">
            <div className={`step-indicator ${step >= 1 ? 'step-indicator--active' : ''}`}>1</div>
            <div className={`step-connector ${step >= 2 ? 'step-connector--active' : ''}`}></div>
            <div className={`step-indicator ${step >= 2 ? 'step-indicator--active' : ''}`}>2</div>
          </div>
        </div>

        <form onSubmit={handleNext} className="onboarding-form">
          {step === 1 ? (
            <div className="onboarding-step animate-fade-in-up">
              <h2 className="text-headline-md" style={{ color: 'var(--color-secondary)', marginBottom: '24px' }}>
                Maklumat Ibu Bapa
              </h2>
              
              <div className="form-group">
                <label htmlFor="email" className="text-body-lg">E-mel</label>
                <input 
                  type="email" 
                  id="email" 
                  className="form-input text-body-md" 
                  placeholder="contoh@emel.com" 
                  required 
                />
              </div>
              
              <div className="form-group">
                <label htmlFor="password" className="text-body-lg">Kata Laluan</label>
                <input 
                  type="password" 
                  id="password" 
                  className="form-input text-body-md" 
                  placeholder="Minimum 8 aksara" 
                  required 
                  minLength={8}
                />
              </div>
            </div>
          ) : (
            <div className="onboarding-step animate-fade-in-up">
              <h2 className="text-headline-md" style={{ color: 'var(--color-secondary)', marginBottom: '24px' }}>
                Maklumat Anak
              </h2>
              
              <div className="form-group">
                <label htmlFor="childName" className="text-body-lg">Nama Panggilan</label>
                <input 
                  type="text" 
                  id="childName" 
                  className="form-input text-body-md" 
                  placeholder="cth. Adam" 
                  required 
                />
              </div>
              
              <div className="form-group">
                <label htmlFor="childAge" className="text-body-lg">Umur</label>
                <select id="childAge" className="form-input text-body-md" required>
                  <option value="">Pilih Umur</option>
                  <option value="4">4 Tahun</option>
                  <option value="5">5 Tahun</option>
                  <option value="6">6 Tahun</option>
                  <option value="7">7 Tahun</option>
                  <option value="8">8 Tahun</option>
                </select>
              </div>
            </div>
          )}

          <div className="onboarding-actions">
            {step === 2 && (
              <button 
                type="button" 
                className="onboarding-btn onboarding-btn--secondary chunky-btn text-body-lg"
                onClick={() => setStep(1)}
              >
                Kembali
              </button>
            )}
            <button type="submit" className="onboarding-btn onboarding-btn--primary chunky-btn text-body-lg">
              {step === 1 ? 'Seterusnya' : 'Mula Main!'}
            </button>
          </div>
        </form>
      </div>
    </main>
  );
}
