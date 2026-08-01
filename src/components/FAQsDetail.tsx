
import { Lang } from '../types';
import { translations } from '../data/translations';

interface FAQsDetailProps {
  lang: Lang;
}

export default function FAQsDetail({ lang }: FAQsDetailProps) {
  const trans = translations[lang];

  const faqGroup1 = [
    { q: trans.faq_q1, a: trans.faq_a1 },
    { q: trans.faq_q2, a: trans.faq_a2 },
    { q: trans.faq_q3, a: trans.faq_a3 },
    { q: trans.faq_q4, a: trans.faq_a4 }
  ];

  const faqGroup2 = [
    { q: trans.faq_q5, a: trans.faq_a5 },
    { q: trans.faq_q6, a: trans.faq_a6 },
    { q: trans.faq_q7, a: trans.faq_a7 },
    { q: trans.faq_q8, a: trans.faq_a8 }
  ];

  return (
    <section className="sec" id="faq">
      <div className="container">
        <div className="sec-header">
          <span className="sec-tag">{trans.nav_faq}</span>
          <h2>{trans.faq_title}</h2>
          <p>{trans.faq_subtitle}</p>
        </div>

        <div className="faq-grid">
          <div className="faq-column">
            {faqGroup1.map((item, idx) => (
              <div key={idx} className="faq-card">
                <h4>
                  <i className="bi bi-question-circle" style={{ marginInlineEnd: '0.5rem', color: 'var(--primary)' }}></i>
                  {item.q}
                </h4>
                <p>{item.a}</p>
              </div>
            ))}
          </div>

          <div className="faq-column">
            {faqGroup2.map((item, idx) => (
              <div key={idx} className="faq-card">
                <h4>
                  <i className="bi bi-question-circle" style={{ marginInlineEnd: '0.5rem', color: 'var(--primary)' }}></i>
                  {item.q}
                </h4>
                <p>{item.a}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
