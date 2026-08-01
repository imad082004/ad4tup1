import { Page, Lang } from '../types';

interface ServicesDetailProps {
  lang: Lang;
  setPage: (page: Page) => void;
}

export default function ServicesDetail({ lang, setPage }: ServicesDetailProps) {
  return (
    <>
      {/* Page Head Header */}
      <section className="page-head">
        <div className="container">
          <div className="eyebrow">
            <i className="bi bi-grid-3x3-gap-fill" style={{ marginInlineEnd: '0.45rem' }}></i>
            {lang === 'ar' ? 'كتالوج الخدمات' : 'Services Catalog'}
          </div>
          <h1>
            {lang === 'ar' ? 'خدمات تسويق ' : 'Social Media '}
            <span className="grad">{lang === 'ar' ? 'وسائل التواصل الاجتماعي' : 'Marketing Services'}</span>
          </h1>
          <p>
            {lang === 'ar'
              ? 'نقدّم خدمات تسويق احترافية لحسابات وسائل التواصل الاجتماعي — متابعين، لايكات، مشاهدات، تفاعل، وأكثر من 800 خدمة لكل المنصات.'
              : 'We provide professional marketing services for social media accounts — followers, likes, views, engagement, and more than 800 services for all platforms.'}
          </p>
        </div>
      </section>

      {/* Services Lock Gate */}
      <section className="sec" style={{ paddingTop: '1.5rem' }}>
        <div className="container">
          <div className="svc-gate">
            <div className="svc-gate-icon">
              <i className="bi bi-lock-fill"></i>
            </div>
            <h2>
              {lang === 'ar' ? 'لعرض الخدمات ' : 'To View Services '}
              <span className="grad">{lang === 'ar' ? 'سجّل في الموقع' : 'Register on the Site'}</span>
            </h2>
            <p>
              {lang === 'ar'
                ? 'الوصول للكتالوج الكامل للخدمات والأسعار التفضيلية مخصّص للأعضاء المسجّلين. أنشئ حسابك مجّاناً في أقل من دقيقة وابدأ فوراً.'
                : 'Access to the full catalog of services and wholesale pricing is reserved for registered members. Create your account for free in less than a minute and start immediately.'}
            </p>
            <div className="svc-gate-actions">
              <a
                href="#"
                className="btn btn-primary btn-lg"
                onClick={(e) => {
                  e.preventDefault();
                  setPage('dashboard');
                }}
              >
                <i className="bi bi-person-plus-fill" style={{ marginInlineEnd: '0.45rem' }}></i>
                {lang === 'ar' ? 'إنشاء حساب مجّاني' : 'Create a Free Account'}{' '}
                <i className={`bi ${lang === 'ar' ? 'bi-arrow-left' : 'bi-arrow-right'}`} style={{ marginInlineStart: '0.45rem' }}></i>
              </a>
              <a
                href="#"
                className="btn btn-secondary btn-lg"
                onClick={(e) => {
                  e.preventDefault();
                  setPage('dashboard');
                }}
              >
                {lang === 'ar' ? 'لدي حساب بالفعل' : 'I already have an account'}
              </a>
            </div>
            <div className="svc-gate-perks">
              <div className="svc-perk">
                <i className="bi bi-check-circle-fill"></i> {lang === 'ar' ? 'أكثر من 800 خدمة' : 'Over 800 Services'}
              </div>
              <div className="svc-perk">
                <i className="bi bi-check-circle-fill"></i> {lang === 'ar' ? 'تسليم فوري' : 'Instant Delivery'}
              </div>
              <div className="svc-perk">
                <i className="bi bi-check-circle-fill"></i> {lang === 'ar' ? 'ضمان تعويض 30 يوم' : '30-Day Guarantee'}
              </div>
              <div className="svc-perk">
                <i className="bi bi-check-circle-fill"></i> {lang === 'ar' ? 'دعم فني 24/7' : '24/7 Support'}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
