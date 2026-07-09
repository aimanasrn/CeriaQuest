import { useState } from 'react';
import './Bantuan.css';

const FAQS = [
  {
    id: 1,
    question: 'Bagaimana cara untuk menetapkan had masa bermain?',
    answer: 'Anda boleh pergi ke halaman "Ibu Bapa" dan skrol ke bahagian "Kawalan Masa". Di situ, anda boleh melaraskan had masa harian menggunakan pelungsur (slider) dan klik "Simpan Tetapan".',
    icon: 'schedule'
  },
  {
    id: 2,
    question: 'Bolehkah saya menambah profil untuk anak kedua?',
    answer: 'Ya! Di halaman "Ibu Bapa", klik butang tambah (+) di sebelah profil anak anda untuk mendaftar anak baharu. Setiap anak akan mempunyai kemajuan pengembaraan yang berasingan.',
    icon: 'group_add'
  },
  {
    id: 3,
    question: 'Anak saya tersekat pada satu tahap. Apa perlu buat?',
    answer: 'Setiap tahap direka untuk menyesuaikan diri dengan kelajuan pembelajaran anak anda. Jika mereka sering melakukan kesilapan, sistem akan memberikan petunjuk (hint) tambahan. Anda juga boleh bermain bersama mereka untuk memberikan bimbingan.',
    icon: 'psychology'
  },
  {
    id: 4,
    question: 'Adakah CeriaQuest selamat dan bebas iklan?',
    answer: 'Sudah tentu! Kami komited untuk menyediakan persekitaran digital yang 100% selamat untuk kanak-kanak. Tiada iklan pihak ketiga, tiada pembelian dalam aplikasi tanpa kebenaran ibu bapa, dan data anda dirahsiakan sepenuhnya.',
    icon: 'verified_user'
  }
];

export default function Bantuan() {
  const [openFaq, setOpenFaq] = useState(1);

  const toggleFaq = (id) => {
    setOpenFaq(openFaq === id ? null : id);
  };

  return (
    <main className="page-container bantuan-page" id="bantuan-content">
      {/* Help Header */}
      <section className="bantuan-header animate-fade-in-up" id="bantuan-header">
        <div className="bantuan-header__content">
          <h1 className="text-display-lg" style={{ color: 'var(--color-primary)' }}>Pusat Bantuan</h1>
          <p className="text-body-lg" style={{ color: 'var(--color-on-surface-variant)' }}>
            Bagaimana kami boleh membantu anda hari ini?
          </p>
        </div>
        <div className="bantuan-header__illustration">
          <span className="material-symbols-outlined filled" style={{ fontSize: '96px', color: 'var(--color-primary-fixed)' }}>
            support_agent
          </span>
        </div>
      </section>

      <div className="bantuan-grid">
        {/* FAQ Section */}
        <section className="faq-section animate-fade-in-up delay-1" id="faq-section">
          <h2 className="text-headline-md" style={{ color: 'var(--color-primary)', marginBottom: '24px' }}>
            Soalan Lazim (FAQ)
          </h2>
          <div className="faq-list">
            {FAQS.map((faq, index) => (
              <div 
                key={faq.id} 
                className={`faq-card chunky-card animate-scale-in ${openFaq === faq.id ? 'faq-card--open' : ''}`}
                style={{ animationDelay: `${0.2 + index * 0.1}s` }}
              >
                <button 
                  className="faq-card__header" 
                  onClick={() => toggleFaq(faq.id)}
                  aria-expanded={openFaq === faq.id}
                >
                  <div className="faq-card__icon-wrapper">
                    <span className="material-symbols-outlined filled" style={{ color: 'var(--color-primary)' }}>
                      {faq.icon}
                    </span>
                  </div>
                  <h3 className="text-body-lg" style={{ color: 'var(--color-on-surface)', textAlign: 'left', flex: 1 }}>
                    {faq.question}
                  </h3>
                  <span className="material-symbols-outlined faq-card__chevron" style={{ color: 'var(--color-outline)' }}>
                    expand_more
                  </span>
                </button>
                <div className="faq-card__body">
                  <p className="text-body-md" style={{ color: 'var(--color-on-surface-variant)' }}>
                    {faq.answer}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Contact Support */}
        <section className="contact-section animate-fade-in-up delay-4" id="contact-section">
          <div className="contact-card chunky-card">
            <h2 className="text-headline-md" style={{ color: 'var(--color-secondary)', marginBottom: '16px' }}>
              Masih perlukan bantuan?
            </h2>
            <p className="text-body-md" style={{ color: 'var(--color-on-surface-variant)', marginBottom: '32px' }}>
              Pasukan sokongan kami sedia membantu anda setiap hari dari jam 9 pagi hingga 6 petang.
            </p>
            
            <div className="contact-methods">
              <div className="contact-method">
                <div className="contact-method__icon">
                  <span className="material-symbols-outlined filled">email</span>
                </div>
                <div>
                  <h4 className="text-body-lg">E-mel Kami</h4>
                  <a href="mailto:sokongan@ceriaquest.my" className="text-body-md" style={{ color: 'var(--color-primary)', fontWeight: 700 }}>
                    sokongan@ceriaquest.my
                  </a>
                </div>
              </div>

              <div className="contact-method">
                <div className="contact-method__icon" style={{ backgroundColor: 'var(--color-secondary-fixed)', color: 'var(--color-secondary)' }}>
                  <span className="material-symbols-outlined filled">call</span>
                </div>
                <div>
                  <h4 className="text-body-lg">Hubungi Kami</h4>
                  <a href="tel:+60312345678" className="text-body-md" style={{ color: 'var(--color-secondary)', fontWeight: 700 }}>
                    +603 1234 5678
                  </a>
                </div>
              </div>
            </div>

            <button className="contact-btn chunky-btn text-body-lg">
              Hantar Mesej
            </button>
          </div>
        </section>
      </div>
    </main>
  );
}
