import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import AnimatedFolder from '../components/AnimatedFolder';
import './LandingPage.css';

const FEATURES = [
  {
    title: '100% Selamat',
    desc: 'Tiada iklan, tiada pembelian tersembunyi. Ruang digital yang dijamin selamat untuk anak anda.',
    icon: 'verified_user',
    color: 'var(--color-primary)',
    bg: 'var(--color-primary-fixed)'
  },
  {
    title: 'Pembelajaran Interaktif',
    desc: 'Modul direka khas oleh pakar pendidikan untuk merangsang minda dan kreativiti.',
    icon: 'extension',
    color: 'var(--color-secondary)',
    bg: 'var(--color-secondary-fixed)'
  },
  {
    title: 'Pemantauan Ibu Bapa',
    desc: 'Pantau kemajuan anak anda dan tetapkan had masa bermain terus dari telefon anda.',
    icon: 'monitoring',
    color: 'var(--color-tertiary)',
    bg: 'var(--color-tertiary-fixed)'
  }
];

const CURRICULUM = [
  {
    title: 'Matematik Asas',
    desc: 'Pengenalan kepada nombor, bentuk, dan operasi mudah.',
    icon: 'calculate',
    color: 'var(--color-tertiary)',
    bg: 'var(--color-tertiary-fixed)'
  },
  {
    title: 'Membaca & ABC',
    desc: 'Mengenal huruf dan latihan membaca awal.',
    icon: 'menu_book',
    color: 'var(--color-secondary)',
    bg: 'var(--color-secondary-fixed)'
  },
  {
    title: 'Seni & Kreativiti',
    desc: 'Melukis, mewarna, dan merangsang imaginasi.',
    icon: 'palette',
    color: 'var(--color-primary)',
    bg: 'var(--color-primary-fixed)'
  }
];

const TESTIMONIALS = [
  {
    name: 'Puan Aisyah',
    role: 'Ibu kepada 2 anak',
    text: 'CeriaQuest adalah penyelamat! Anak saya Adam kini sangat lancar membaca ABC dan selalu teruja untuk belajar.',
    avatar: 'A'
  },
  {
    name: 'Encik Rahman',
    role: 'Bapa kepada Sarah (5 thn)',
    text: 'Aplikasi yang sangat selamat. Saya tidak perlu risau tentang iklan atau kandungan yang tidak sesuai.',
    avatar: 'R'
  }
];

const STEPS = [
  { num: '1', title: 'Daftar', desc: 'Cipta akaun percuma untuk ibu bapa.' },
  { num: '2', title: 'Main', desc: 'Anak mula meneroka dunia pembelajaran.' },
  { num: '3', title: 'Pantau', desc: 'Lihat laporan kemajuan mereka.' }
];

// Animation variants
const staggerContainer = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.08 }
  }
};

const staggerItem = {
  hidden: { opacity: 0, y: 20, rotate: -5 },
  show: { opacity: 1, y: 0, rotate: 0, transition: { type: "spring", stiffness: 300, damping: 20 } }
};

const scrollReveal = {
  hidden: { opacity: 0, y: 50 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, type: "spring", bounce: 0.4 } }
};

export default function LandingPage() {
  const [isHoveringCta, setIsHoveringCta] = useState(false);
  const headlineWords = "Belajar Sambil Bermain dengan CeriaQuest!".split(" ");

  return (
    <main className="landing-page">
      {/* Hero Section */}
      <section className="landing-hero">
        <div className="landing-hero__content">
          <motion.span 
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ type: "spring", bounce: 0.6, delay: 0.2 }}
            className="landing-badge text-label-lg"
          >
            Aplikasi Pendidikan #1
          </motion.span>
          
          <motion.h1 
            variants={staggerContainer} 
            initial="hidden" 
            animate="show" 
            className="text-display-lg" 
            style={{ color: 'var(--color-primary)', margin: '16px 0 24px', display: 'flex', flexWrap: 'wrap', gap: '12px' }}
          >
            {headlineWords.map((word, i) => (
              <motion.span key={i} variants={staggerItem}>{word}</motion.span>
            ))}
          </motion.h1>

          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
            className="text-body-lg" 
            style={{ color: 'var(--color-on-surface-variant)', marginBottom: '40px' }}
          >
            Bantu anak anda menguasai ABC, 123 dan banyak lagi melalui pengembaraan interaktif yang menyeronokkan.
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.0 }}
            className="landing-hero__actions"
          >
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Link 
                to="/mula-percuma" 
                className="chunky-btn text-body-lg" 
                style={{ padding: '16px 32px', backgroundColor: 'var(--color-primary)', color: 'white', display: 'inline-block' }}
                onMouseEnter={() => setIsHoveringCta(true)}
                onMouseLeave={() => setIsHoveringCta(false)}
              >
                Mula Percuma Sekarang
              </Link>
            </motion.div>
            <p className="text-label-md" style={{ color: 'var(--color-outline)' }}>
              * Percubaan 7 hari secara percuma.
            </p>
          </motion.div>
        </div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.8, rotate: -10 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ type: "spring", bounce: 0.5, delay: 0.4 }}
          className="landing-hero__illustration" 
          style={{ position: 'relative' }}
        >
          {/* Floating magical elements */}
          <motion.div 
            animate={{ y: [0, -20, 0], rotate: [-15, 10, -15] }} 
            transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
            className="floating-element float-1 text-display-sm" style={{ color: 'var(--color-primary)' }}
          >A</motion.div>
          <motion.div 
            animate={{ y: [0, -20, 0], rotate: [10, -5, 10] }} 
            transition={{ repeat: Infinity, duration: 5, delay: 1, ease: "easeInOut" }}
            className="floating-element float-2 text-display-sm" style={{ color: 'var(--color-secondary)' }}
          >2</motion.div>
          <motion.div 
            animate={{ y: [0, -20, 0], rotate: [20, 0, 20] }} 
            transition={{ repeat: Infinity, duration: 6, delay: 2, ease: "easeInOut" }}
            className="floating-element float-3 text-display-sm" style={{ color: 'var(--color-tertiary)' }}
          >B</motion.div>
          <motion.div 
            animate={{ y: [0, -20, 0], rotate: [-10, 5, -10] }} 
            transition={{ repeat: Infinity, duration: 4.5, delay: 0.5, ease: "easeInOut" }}
            className="floating-element float-4 text-display-sm" style={{ color: 'var(--color-error)' }}
          >+</motion.div>
          
          <motion.img 
            src={isHoveringCta ? "/ceri-cta.png" : "/ceri-hero.png"} 
            alt="Ceri Mascot" 
            className="hero-mascot"
            animate={{ y: [0, -15, 0] }}
            transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
            style={{ width: '100%', maxWidth: '400px', objectFit: 'contain' }}
          />
        </motion.div>
      </section>

      {/* Features Section */}
      <motion.section 
        variants={scrollReveal}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-100px" }}
        className="landing-features"
      >
        <div className="section-header">
          <h2 className="text-headline-lg" style={{ color: 'var(--color-primary)' }}>Kenapa Pilih CeriaQuest?</h2>
          <p className="text-body-lg" style={{ color: 'var(--color-on-surface-variant)' }}>Kelebihan utama aplikasi kami</p>
        </div>
        <div className="features-grid">
          {FEATURES.map((feat, i) => (
            <motion.div 
              key={i} 
              whileHover={{ y: -12, scale: 1.02 }}
              transition={{ type: "spring", stiffness: 400, damping: 10 }}
              className="feature-card chunky-card"
            >
              <div className="feature-icon" style={{ backgroundColor: feat.bg, color: feat.color }}>
                <span className="material-symbols-outlined filled" style={{ fontSize: '40px' }}>{feat.icon}</span>
              </div>
              <h3 className="text-headline-sm" style={{ color: 'var(--color-on-surface)', margin: '16px 0 8px' }}>{feat.title}</h3>
              <p className="text-body-md" style={{ color: 'var(--color-on-surface-variant)' }}>{feat.desc}</p>
            </motion.div>
          ))}
        </div>
      </motion.section>

      {/* Curriculum Section */}
      <motion.section 
        variants={scrollReveal}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-100px" }}
        className="landing-curriculum"
      >
        <div className="section-header">
          <h2 className="text-headline-lg" style={{ color: 'var(--color-secondary)' }}>Apa Yang Mereka Pelajari?</h2>
          <p className="text-body-lg" style={{ color: 'var(--color-on-surface-variant)' }}>Merangkumi pelbagai subjek penting</p>
        </div>
        <div className="features-grid">
          {CURRICULUM.map((feat, i) => (
            <motion.div 
              key={i} 
              whileHover={{ y: -12, scale: 1.02, rotate: i % 2 === 0 ? 2 : -2 }}
              transition={{ type: "spring", stiffness: 400, damping: 10 }}
              className="feature-card chunky-card" 
              style={{ alignItems: 'center', textAlign: 'center' }}
            >
              <div className="feature-icon" style={{ backgroundColor: feat.bg, color: feat.color, borderRadius: '50%' }}>
                <span className="material-symbols-outlined filled" style={{ fontSize: '40px' }}>{feat.icon}</span>
              </div>
              <h3 className="text-headline-sm" style={{ color: 'var(--color-on-surface)', margin: '16px 0 8px' }}>{feat.title}</h3>
              <p className="text-body-md" style={{ color: 'var(--color-on-surface-variant)' }}>{feat.desc}</p>
            </motion.div>
          ))}
        </div>
      </motion.section>

      {/* How it Works Section */}
      <motion.section 
        variants={scrollReveal}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-100px" }}
        className="landing-how-it-works"
      >
        <div className="section-header">
          <h2 className="text-headline-lg" style={{ color: 'var(--color-primary)' }}>Cara Ia Berfungsi</h2>
        </div>
        <div className="steps-container">
          {STEPS.map((step, i) => (
            <motion.div 
              key={i} 
              whileHover={{ scale: 1.05 }}
              className="step-item"
            >
              <div className="step-circle chunky-card">
                <span className="text-display-md" style={{ color: 'var(--color-primary)' }}>{step.num}</span>
              </div>
              <h4 className="text-body-lg" style={{ color: 'var(--color-on-surface)', fontWeight: 800 }}>{step.title}</h4>
              <p className="text-body-md" style={{ color: 'var(--color-on-surface-variant)' }}>{step.desc}</p>
            </motion.div>
          ))}
        </div>
      </motion.section>

      {/* Game Preview Folder Section */}
      <motion.section 
        variants={scrollReveal}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-100px" }}
        className="landing-game-preview"
        style={{ padding: '40px 0', textAlign: 'center' }}
      >
        <div className="section-header">
          <h2 className="text-headline-lg" style={{ color: 'var(--color-error)' }}>Cuba Main Sekarang!</h2>
          <p className="text-body-lg" style={{ color: 'var(--color-on-surface-variant)' }}>Klik folder di bawah untuk mencuba permainan Kembara CeriaQuest.</p>
        </div>
        <AnimatedFolder />
      </motion.section>

      {/* Testimonials Section */}
      <motion.section 
        variants={scrollReveal}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-100px" }}
        className="landing-testimonials"
      >
        <div className="section-header">
          <h2 className="text-headline-lg" style={{ color: 'var(--color-tertiary)' }}>Kata Ibu Bapa</h2>
        </div>
        <div className="testimonials-grid">
          {TESTIMONIALS.map((review, i) => (
            <motion.div 
              key={i} 
              whileHover={{ y: -8, scale: 1.02 }}
              transition={{ type: "spring", stiffness: 400, damping: 10 }}
              className="testimonial-card chunky-card"
            >
              <div className="testimonial-stars" style={{ color: '#FFB300', marginBottom: '16px' }}>
                ⭐⭐⭐⭐⭐
              </div>
              <p className="text-body-lg" style={{ color: 'var(--color-on-surface)', fontStyle: 'italic', marginBottom: '24px' }}>
                "{review.text}"
              </p>
              <div className="testimonial-author">
                <div className="testimonial-avatar" style={{ backgroundColor: 'var(--color-tertiary-fixed)', color: 'var(--color-tertiary)' }}>
                  {review.avatar}
                </div>
                <div>
                  <h4 className="text-body-md" style={{ fontWeight: 700, color: 'var(--color-on-surface)' }}>{review.name}</h4>
                  <p className="text-label-md" style={{ color: 'var(--color-on-surface-variant)' }}>{review.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.section>

      {/* Bottom CTA */}
      <motion.section 
        variants={scrollReveal}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-100px" }}
        className="landing-cta chunky-card"
      >
        <div className="landing-cta__content">
          <h2 className="text-display-sm" style={{ color: 'white', marginBottom: '16px' }}>
            Sedia untuk pengembaraan?
          </h2>
          <p className="text-body-lg" style={{ color: 'rgba(255,255,255,0.8)', marginBottom: '32px' }}>
            Sertai ribuan ibu bapa lain yang telah mempercayai CeriaQuest hari ini.
          </p>
          <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} style={{ display: 'inline-block' }}>
            <Link to="/mula-percuma" className="chunky-btn text-body-lg" style={{ backgroundColor: 'white', color: 'var(--color-primary)', padding: '16px 40px', display: 'inline-block' }}>
              Daftar Percuma
            </Link>
          </motion.div>
        </div>
        <motion.div 
          animate={{ rotate: [-10, -5, -10], y: [40, 30, 40] }}
          transition={{ repeat: Infinity, duration: 6, ease: "easeInOut" }}
          className="landing-cta__decoration"
        >
          <img 
            src="/ceri-cta.png" 
            alt="Ceri Mascot" 
            style={{ height: '300px', objectFit: 'contain', opacity: 0.9 }}
          />
        </motion.div>
      </motion.section>
    </main>
  );
}
