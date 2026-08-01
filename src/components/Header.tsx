import { useState } from 'react';
import { Page, Lang } from '../types';
import { translations } from '../data/translations';

interface HeaderProps {
  lang: Lang;
  page: Page;
  setPage: (page: Page) => void;
  toggleLang: () => void;
}

export default function Header({ lang, page, setPage, toggleLang }: HeaderProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const trans = translations[lang];

  const handleNavClick = (targetPage: Page) => {
    setPage(targetPage);
    setIsMobileMenuOpen(false);
  };

  const navLinks: { page: Page; label: string }[] = [
    { page: 'home', label: trans.nav_home },
    { page: 'services', label: trans.nav_services },
    { page: 'resellers', label: trans.nav_resellers },
    { page: 'api', label: trans.nav_api },
    { page: 'blog', label: trans.nav_blog },
    { page: 'faq', label: trans.nav_faq },
    { page: 'contact', label: trans.nav_contact }
  ];

  return (
    <header className="header">
      <div className="container nav-wrapper">
        <a
          href="#"
          className="logo"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick('home');
          }}
        >
          <img src="image/logo.png" alt="Ad4Tube" className="logo-img" />
        </a>

        <nav className={`nav-menu ${isMobileMenuOpen ? 'active' : ''}`}>
          {navLinks.map((link) => (
            <a
              key={link.page}
              href="#"
              className={`nav-link ${page === link.page ? 'active' : ''}`}
              onClick={(e) => {
                e.preventDefault();
                handleNavClick(link.page);
              }}
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="nav-actions">
          <button className="lang-toggle" id="langToggle" onClick={toggleLang}>
            <i className="bi bi-translate"></i>
            <span>{lang === 'ar' ? 'English' : 'العربية'}</span>
          </button>

          {/* Login maps to Dashboard mockup */}
          <a
            href="#"
            className="btn btn-secondary"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('dashboard');
            }}
          >
            {trans.nav_login}
          </a>
          <a
            href="#"
            className="btn btn-primary"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('dashboard');
            }}
          >
            {trans.nav_signup}
          </a>

          <button
            className="mobile-menu-btn"
            aria-label="Toggle Menu"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            <i className="bi bi-list"></i>
          </button>
        </div>
      </div>
    </header>
  );
}
