import './Footer.css';

const FOOTER_LOGO_URL = 'https://lh3.googleusercontent.com/aida-public/AB6AXuBOCkKxBpJ_262jMwG3njFFiWG4kd8TRDW4djyXrat4nDB1qj9HgqWy5YpGHquGlGb6fqQpwN5KP4YRbrcNzWru3wkkmjclWouYoc-SS-bDPVgRCRcL5AYML2rxDKDeFNwm64WIAv5kCmgd0SVJJmf9MCbmW9jxrOc5vcIZy13axf9OdL2sByzq8iSKE8UVe-cTytsXCYMHphx1jkRh-vMqm0Pw9LgkmUG-81lMyLwwm1e-ZZsBfKeNulMm7__LjbYEdA';

const FOOTER_LINKS = [
  { label: 'Privasi', href: '#', bold: false },
  { label: 'Syarat', href: '#', bold: false },
  { label: 'Ibu Bapa', href: '#', bold: true },
];

export default function Footer() {
  return (
    <footer className="footer" id="main-footer">
      <img src={FOOTER_LOGO_URL} alt="CeriaQuest Logo" className="footer__logo" />

      <div className="footer__links">
        {FOOTER_LINKS.map((link) => (
          <a
            key={link.label}
            href={link.href}
            className={`footer__link text-body-md ${link.bold ? 'footer__link--bold' : ''}`}
            id={`footer-link-${link.label.toLowerCase()}`}
          >
            {link.label}
          </a>
        ))}
      </div>

      <span className="footer__copyright text-body-md">
        © 2024 CeriaQuest. Selamat &amp; Seronok.
      </span>
    </footer>
  );
}
