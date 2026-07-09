import HeroSection from '../components/kembara/HeroSection';
import WorldSelector from '../components/kembara/WorldSelector';
import CurrentAdventure from '../components/kembara/CurrentAdventure';
import LevelMap from '../components/kembara/LevelMap';
import DailyChallenge from '../components/kembara/DailyChallenge';
import Achievements from '../components/kembara/Achievements';
import './Kembara.css';

export default function Kembara() {
  return (
    <main className="page-container kembara-page" id="kembara-content">
      <HeroSection />

      <WorldSelector />

      <section className="kembara-grid" aria-label="Pengembaraan semasa">
        <CurrentAdventure />
        <DailyChallenge />
      </section>

      <LevelMap />

      <Achievements />
    </main>
  );
}
