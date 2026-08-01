
import { Page, Lang } from '../types';
import { translations } from '../data/translations';

interface FooterProps {
  lang: Lang;
  setPage: (page: Page) => void;
}

export default function Footer({ lang, setPage }: FooterProps) {
  const trans = translations[lang];
  const currentYear = new Date().getFullYear();

  const handleLinkClick = (targetPage: Page) => {
    setPage(targetPage);
  };

  return (
    <footer className="footer">
      <div className="container footer-top">
        <div className="footer-brand">
          <img src="image/logo.png" alt="Ad4Tube" className="logo-img" style={{ marginBottom: '1.25rem' }} />
          <p>{trans.footer_text}</p>
          <div className="social-links">
            <a href="#" className="social-link" aria-label="Facebook"><i className="bi bi-facebook"></i></a>
            <a href="#" className="social-link" aria-label="Instagram"><i className="bi bi-instagram"></i></a>
            <a href="#" className="social-link" aria-label="Twitter"><i className="bi bi-twitter-x"></i></a>
            <a href="#" className="social-link" aria-label="Telegram"><i className="bi bi-telegram"></i></a>
          </div>
        </div>

        <div className="footer-col">
          <h5>{trans.footer_links_company}</h5>
          <ul className="footer-list">
            <li><a href="#" onClick={(e) => { e.preventDefault(); handleLinkClick('home'); }}>{trans.nav_home}</a></li>
            <li><a href="#" onClick={(e) => { e.preventDefault(); handleLinkClick('services'); }}>{trans.nav_services}</a></li>
            <li><a href="#" onClick={(e) => { e.preventDefault(); handleLinkClick('faq'); }}>{trans.nav_faq}</a></li>
          </ul>
        </div>

        <div className="footer-col">
          <h5>{trans.footer_links_services}</h5>
          <ul className="footer-list">
            <li><a href="#" onClick={(e) => { e.preventDefault(); handleLinkClick('services'); }}>{trans.plat_images_title}</a></li>
            <li><a href="#" onClick={(e) => { e.preventDefault(); handleLinkClick('services'); }}>{trans.plat_shorts_title}</a></li>
            <li><a href="#" onClick={(e) => { e.preventDefault(); handleLinkClick('services'); }}>{trans.plat_kick_title}</a></li>
          </ul>
        </div>

        <div className="footer-col">
          <h5>{trans.footer_links_support}</h5>
          <ul className="footer-list">
            <li><a href="#" onClick={(e) => { e.preventDefault(); handleLinkClick('api'); }}>{trans.nav_api}</a></li>
            <li><a href="#" onClick={(e) => e.preventDefault()}>{trans.footer_terms}</a></li>
            <li><a href="#" onClick={(e) => e.preventDefault()}>{trans.footer_privacy}</a></li>
          </ul>
        </div>
      </div>

      <div className="container footer-bottom">
        <p>{trans.footer_copy ? trans.footer_copy.replace('%d', String(currentYear)) : `All rights reserved © ${currentYear} Ad4Tube.`}</p>
        <div className="footer-legal-links">
          <a href="#" onClick={(e) => e.preventDefault()}>{trans.footer_terms}</a>
          <a href="#" onClick={(e) => e.preventDefault()}>{trans.footer_privacy}</a>
        </div>
      </div>
    </footer>
  );
}
