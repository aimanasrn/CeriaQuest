import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import LandingPage from './pages/LandingPage';
import ParentDashboard from './pages/ParentDashboard';
import Kembara from './pages/Kembara';
import Bantuan from './pages/Bantuan';
import Onboarding from './pages/Onboarding';
import GameLevel from './pages/GameLevel';
import './App.css';

export default function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/mula-percuma" element={<Onboarding />} />
        <Route path="/kembara" element={<Kembara />} />
        <Route path="/ibu-bapa" element={<ParentDashboard />} />
        <Route path="/bantuan" element={<Bantuan />} />
        <Route path="/main/:levelId" element={<GameLevel />} />
      </Routes>

      <Footer />
    </BrowserRouter>
  );
}
