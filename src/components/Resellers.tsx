import { Page, Lang } from '../types';
import { translations } from '../data/translations';


interface ResellersProps {
  lang: Lang;
  setPage: (page: Page) => void;
}

export default function Resellers({ lang, setPage }: ResellersProps) {
  const trans = translations[lang];

  return (
    <section className="sec">
      <div className="container">
        <div className="sec-header">
          <span className="sec-tag">{trans.nav_resellers}</span>
          <h2>{trans.reseller_title}</h2>
          <p>{trans.reseller_subtitle}</p>
          <a
            href="#"
            className="btn btn-primary btn-lg"
            style={{ marginTop: '2rem' }}
            onClick={(e) => {
              e.preventDefault();
              setPage('dashboard');
            }}
          >
            {trans.reseller_btn}
          </a>
        </div>

        <h3 style={{ textAlign: 'center', marginBottom: '2.5rem' }}>{trans.reseller_why}</h3>

        <div className="features-grid">
          <div className="feature-card">
            <div className="feature-icon-box"><i className="bi bi-code-slash"></i></div>
            <h4>{lang === 'ar' ? 'بدون كود برمجي' : 'No Coding Required'}</h4>
            <p>
              {lang === 'ar'
                ? 'أطلق متجرك الخاص بالكامل دون الحاجة لأي خبرة أو كتابة سطر برمجيات واحد.'
                : 'Launch your own store completely without any experience or writing a single line of code.'}
            </p>
          </div>
          <div className="feature-card">
            <div className="feature-icon-box"><i className="bi bi-cpu"></i></div>
            <h4>{lang === 'ar' ? 'أتمتة كاملة للطلبات' : 'Fully Automated'}</h4>
            <p>
              {lang === 'ar'
                ? 'يتم تحويل الطلبات من متجرك إلى سيرفرنا تلقائياً دون أي تدخل يدوي منك.'
                : 'Orders are automatically transferred from your store to our server without manual intervention.'}
            </p>
          </div>
          <div className="feature-card">
            <div className="feature-icon-box"><i className="bi bi-palette"></i></div>
            <h4>{lang === 'ar' ? 'تصميم باسمك وشعارك' : 'White-Label Branding'}</h4>
            <p>
              {lang === 'ar'
                ? 'تحكم بالكامل في مظهر موقعك، واربط نطاقك الخاص (Domain) بكل سهولة.'
                : 'Fully control the appearance of your website, and bind your own custom domain easily.'}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
