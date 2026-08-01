
import { Lang } from '../types';
import { translations } from '../data/translations';

interface BlogProps {
  lang: Lang;
}

export default function Blog({ lang }: BlogProps) {
  const trans = translations[lang];

  const blogPosts = [
    {
      id: 1,
      title: {
        ar: 'زيادة متابعين انستقرام 2026: الدليل الشامل',
        en: 'Grow Instagram Followers in 2026: Complete Guide'
      },
      excerpt: {
        ar: 'تعرف على أفضل الطرق والنصائح المجربة لزيادة عدد متابعيك على منصة انستغرام بشكل طبيعي وآمن في عام 2026.',
        en: 'Discover the best tested methods and tips to increase your Instagram followers naturally and safely in 2026.'
      },
      icon: 'bi-instagram',
      gradient: 'linear-gradient(135deg, #a7f3d0, #059669)'
    },
    {
      id: 2,
      title: {
        ar: 'موقع زيادة متابعين انستقرام 2026: كيف تختار الأفضل',
        en: 'Instagram Growth Sites 2026: How to Choose the Best'
      },
      excerpt: {
        ar: 'كيف تحدد السيرفر الأنسب والموثوق لحسابك الشخصي أو تجاري؟ نقارن في هذه المقالة أهم العوامل لاختيارك.',
        en: 'How do you determine the most suitable and reliable SMM panel for your account? We compare the main factors.'
      },
      icon: 'bi-shield-check',
      gradient: 'linear-gradient(135deg, #a7f3d0, #059669)'
    },
    {
      id: 3,
      title: {
        ar: 'إنشاء موقع بيع متابعين 2026: الدليل الشامل من الصفر للربح',
        en: 'Start an SMM Reseller Site in 2026: A to Z Profit Guide'
      },
      excerpt: {
        ar: 'دليلك المتكامل خطوة بخطوة لإنشاء متجر SMM خاص بك والبدء في تحقيق الأرباح وربط الخدمات تلقائياً.',
        en: 'Your step-by-step guide to starting your SMM store, generating profits, and automatically linking SMM API services.'
      },
      icon: 'bi-wallet2',
      gradient: 'linear-gradient(135deg, #a7f3d0, #059669)'
    }
  ];

  return (
    <section className="sec">
      <div className="container">
        <div className="sec-header">
          <span className="sec-tag">{trans.nav_blog}</span>
          <h2>{lang === 'ar' ? 'أخبار ونصائح التسويق الرقمي' : 'Digital Marketing Blog & Guides'}</h2>
          <p>{lang === 'ar' ? 'اقرأ آخر الاستراتيجيات والنصائح من فريقنا لتنمية حساباتك على وسائل التواصل الاجتماعي.' : 'Read the latest strategies and tips from our team to grow your social media accounts.'}</p>
        </div>

        <div className="features-grid">
          {blogPosts.map((post) => (
            <div key={post.id} className="feature-card" style={{ padding: 0, overflow: 'hidden' }}>
              <div
                style={{
                  height: '180px',
                  background: post.gradient,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: 'white',
                  fontSize: '3rem'
                }}
              >
                <i className={`bi ${post.icon}`}></i>
              </div>
              <div style={{ padding: '1.5rem' }}>
                <h4 style={{ fontSize: '1.1rem', marginBottom: '0.75rem' }}>{post.title[lang]}</h4>
                <p style={{ fontSize: '0.85rem', marginBottom: '1rem', lineHeight: '1.5' }}>{post.excerpt[lang]}</p>
                <a
                  href="#"
                  style={{
                    fontSize: '0.85rem',
                    fontWeight: 700,
                    color: 'var(--primary)',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.25rem'
                  }}
                  onClick={(e) => e.preventDefault()}
                >
                  {lang === 'ar' ? 'اقرأ المزيد' : 'Read More'}{' '}
                  <i className={`bi ${lang === 'ar' ? 'bi-chevron-left' : 'bi-chevron-right'}`}></i>
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
