
import { Lang } from '../types';
import { translations } from '../data/translations';

interface ApiDocsProps {
  lang: Lang;
}

export default function ApiDocs({ lang }: ApiDocsProps) {
  const trans = translations[lang];

  return (
    <section className="sec">
      <div className="container">
        <div className="sec-header">
          <span className="sec-tag">{trans.nav_api}</span>
          <h2>{trans.api_title}</h2>
          <p>{trans.api_subtitle}</p>
        </div>

        <div className="api-card">
          <h4 style={{ marginBottom: '1rem' }}>
            <i className="bi bi-terminal-fill" style={{ color: 'var(--primary)', marginInlineEnd: '0.5rem' }}></i>
            {trans.api_start}
          </h4>
          <p>{trans.api_req_type}</p>

          <div className="api-code-block" style={{ direction: 'ltr', textAlign: 'left', margin: '1rem 0' }}>
            POST https://ad4tube.com/api/v2
          </div>

          <p>{trans.api_key_desc}</p>
        </div>
      </div>
    </section>
  );
}
