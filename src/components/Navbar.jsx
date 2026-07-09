import { useState } from 'react';
import { NavLink } from 'react-router-dom';
import ProfileModal from './ProfileModal';
import './Navbar.css';

const LOGO_URL = '/logo-ceriaquest.png';
const PROFILE_URL = 'https://lh3.googleusercontent.com/aida-public/AB6AXuA0CdVtW8YX30zE6CZLK6pkfmi6tzNRz39_ym3TFDJxnNpS4Qnq_SzYuWyvqOANuwNO-gh1ftL6dhBYPUUnugElUEfPpSswlbISe4f2JmnVmxUXgTi2OoWg-ziDWU-3gMLYhfWUvK2bkqI3OIqgxT1QBVUhKJJPDTMe72vXFfFTHOUF0u_vGEi5_h8LFmySE7jeIPcvizycBbgqG7w9GRlPTWY85W__8Z67yz1gvpYZnWAmWRWKu2z4';

const NAV_LINKS = [
  { label: 'Kembara', to: '/kembara' },
  { label: 'Ibu Bapa', to: '/ibu-bapa' },
  { label: 'Bantuan', to: '/bantuan' },
];

export default function Navbar() {
  const [isProfileOpen, setIsProfileOpen] = useState(false);

  return (
    <>
      <nav className="navbar" id="main-navbar">
        <div className="navbar__logo">
          <NavLink to="/">
            <img src={LOGO_URL} alt="CeriaQuest Logo" className="navbar__logo-img" />
          </NavLink>
        </div>

        <div className="navbar__links">
          {NAV_LINKS.map((link) => (
            <NavLink
              key={link.label}
              to={link.to}
              className={({ isActive }) =>
                `navbar__link text-body-lg ${isActive ? 'navbar__link--active' : ''}`
              }
              id={`nav-link-${link.label.toLowerCase().replace(/\s/g, '-')}`}
            >
              {link.label}
            </NavLink>
          ))}
        </div>

        <div className="navbar__actions">
          <NavLink to="/mula-percuma" className="navbar__cta chunky-btn text-body-lg" id="btn-mula-percuma" style={{ display: 'inline-block', textAlign: 'center' }}>
            Mula Percuma
          </NavLink>
          <img
            src={PROFILE_URL}
            alt="Profil Pengguna"
            className="navbar__profile-img"
            id="profile-avatar"
            onClick={() => setIsProfileOpen(true)}
            style={{ cursor: 'pointer' }}
          />
        </div>
      </nav>
      
      <ProfileModal isOpen={isProfileOpen} onClose={() => setIsProfileOpen(false)} />
    </>
  );
}
