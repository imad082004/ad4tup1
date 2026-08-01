import React, { useState, useEffect, useMemo } from 'react';
import { Page, Lang } from '../types';
import { fetchServices, placeOrder, SmmService } from '../api';

interface DashboardProps {
  lang: Lang;
  setPage: (page: Page) => void;
}

export default function Dashboard({ lang, setPage }: DashboardProps) {
  // Navigation
  const [activeNav, setActiveNav] = useState('new_order');
  
  // API State
  const [allServices, setAllServices] = useState<SmmService[]>([]);
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  // Form State
  const [activePlatform, setActivePlatform] = useState('all');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [selectedServiceId, setSelectedServiceId] = useState('');
  const [link, setLink] = useState('');
  const [quantity, setQuantity] = useState('');

  // SMM Platform Definitions
  const platforms = [
    { id: 'all', icon: 'bi-grid-fill', name: 'الكل' },
    { id: 'instagram', icon: 'bi-instagram', name: 'انستغرام', color: '#E1306C' },
    { id: 'tiktok', icon: 'bi-tiktok', name: 'تيك توك', color: '#000000' },
    { id: 'youtube', icon: 'bi-youtube', name: 'يوتيوب', color: '#FF0000' },
    { id: 'facebook', icon: 'bi-facebook', name: 'فيسبوك', color: '#1877F2' },
    { id: 'twitter', icon: 'bi-twitter-x', name: 'تويتر / X', color: '#000000' },
    { id: 'telegram', icon: 'bi-telegram', name: 'تيليجرام', color: '#0088cc' },
    { id: 'spotify', icon: 'bi-spotify', name: 'سبوتيفاي', color: '#1DB954' },
    { id: 'linkedin', icon: 'bi-linkedin', name: 'لينكد إن', color: '#0077b5' },
    { id: 'website', icon: 'bi-globe', name: 'مواقع الويب', color: '#0052FF' },
  ];

  // Fetch Services on Mount
  useEffect(() => {
    fetchServices().then(data => {
      setAllServices(data);
      setLoading(false);
    });
  }, []);

  // Filter Services based on Platform
  const filteredServices = useMemo(() => {
    if (activePlatform === 'all') return allServices;
    
    // Very basic mapping based on platform name inside category or service name
    return allServices.filter(s => {
      const p = activePlatform.toLowerCase();
      const n = (s.name + ' ' + s.category).toLowerCase();
      
      if (p === 'instagram' && (n.includes('instagram') || n.includes('ig') || n.includes('انستغرام'))) return true;
      if (p === 'tiktok' && (n.includes('tiktok') || n.includes('تيك توك'))) return true;
      if (p === 'youtube' && (n.includes('youtube') || n.includes('يوتيوب'))) return true;
      if (p === 'facebook' && (n.includes('facebook') || n.includes('fb') || n.includes('فيسبوك'))) return true;
      if (p === 'twitter' && (n.includes('twitter') || n.includes('تويتر'))) return true;
      if (p === 'telegram' && (n.includes('telegram') || n.includes('تيليجرام'))) return true;
      if (p === 'spotify' && (n.includes('spotify') || n.includes('سبوتيفاي'))) return true;
      if (p === 'linkedin' && (n.includes('linkedin') || n.includes('لينكد'))) return true;
      if (p === 'website' && (n.includes('traffic') || n.includes('website') || n.includes('زيارات'))) return true;
      
      return false;
    });
  }, [allServices, activePlatform]);

  // Unique Categories from Filtered Services
  const categories = useMemo(() => {
    return Array.from(new Set(filteredServices.map(s => s.category)));
  }, [filteredServices]);

  // Reset category/service selection when platform/categories change
  useEffect(() => {
    if (categories.length > 0) {
      if (!categories.includes(selectedCategory)) {
        setSelectedCategory(categories[0]);
      }
    } else {
      setSelectedCategory('');
    }
  }, [categories, selectedCategory]);

  const availableServicesForCategory = useMemo(() => {
    return filteredServices.filter(s => s.category === selectedCategory);
  }, [filteredServices, selectedCategory]);

  useEffect(() => {
    if (availableServicesForCategory.length > 0) {
      if (!availableServicesForCategory.find(s => s.service === selectedServiceId)) {
        setSelectedServiceId(availableServicesForCategory[0].service);
      }
    } else {
      setSelectedServiceId('');
    }
  }, [availableServicesForCategory, selectedServiceId]);

  const handleOrder = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    setSuccessMsg('');
    
    if (!selectedServiceId || !link || !quantity) {
      setErrorMsg('الرجاء تعبئة جميع الحقول المطلوبة.');
      return;
    }
    
    const qty = parseInt(quantity);
    const srv = allServices.find(s => s.service === selectedServiceId);
    
    if (srv) {
      if (qty < parseInt(srv.min) || qty > parseInt(srv.max)) {
        setErrorMsg(`الكمية يجب أن تكون بين ${srv.min} و ${srv.max}`);
        return;
      }
    }

    setLoading(true);
    const res = await placeOrder(selectedServiceId, link, qty);
    setLoading(false);
    
    if (res.error) {
      setErrorMsg(res.error);
    } else {
      setSuccessMsg(`تم استلام طلبك بنجاح! رقم الطلب: ${res.order}`);
      setLink('');
      setQuantity('');
    }
  };

  const selectedServiceObj = allServices.find(s => s.service === selectedServiceId);
  const estimatedCost = selectedServiceObj && quantity ? ((parseInt(quantity) / 1000) * parseFloat(selectedServiceObj.rate)).toFixed(3) : '0.000';

  return (
    <div className="dash-layout" dir={lang === 'ar' ? 'rtl' : 'ltr'}>
       {/* CSS omitted for brevity, keeping existing styles from previous update */}
       <style dangerouslySetInnerHTML={{ __html: `
        :root {
          --dash-bg: #f4f6f9;
          --dash-surface: #ffffff;
          --dash-text: #2d3748;
          --dash-text-muted: #718096;
          --dash-primary: #5c67ff;
          --dash-primary-light: #eef0ff;
          --dash-border: #e2e8f0;
          --dash-radius: 16px;
        }
        body { background-color: var(--dash-bg); margin: 0; font-family: 'Tajawal', sans-serif; }
        .dash-layout { display: flex; min-height: 100vh; width: 100%; }
        .dash-sidebar { width: 260px; background-color: var(--dash-surface); border-inline-end: 1px solid var(--dash-border); display: flex; flex-direction: column; padding: 1.5rem 1rem; flex-shrink: 0; }
        .dash-logo { text-align: center; margin-bottom: 2.5rem; }
        .dash-logo img { max-width: 140px; }
        .dash-nav-section { margin-bottom: 2rem; }
        .dash-nav-title { font-size: 0.75rem; color: var(--dash-text-muted); font-weight: 700; padding: 0 1rem; margin-bottom: 0.75rem; }
        .dash-nav-link { display: flex; align-items: center; padding: 0.8rem 1rem; color: var(--dash-text); text-decoration: none; border-radius: 12px; margin-bottom: 0.25rem; font-weight: 600; font-size: 0.95rem; cursor: pointer; }
        .dash-nav-link i { font-size: 1.25rem; margin-inline-end: 0.75rem; color: var(--dash-text-muted); }
        .dash-nav-link:hover { background-color: #f8fafc; }
        .dash-nav-link.active { background-color: var(--dash-primary); color: white; }
        .dash-nav-link.active i { color: white; }
        .dash-main { flex: 1; display: flex; flex-direction: column; overflow-y: auto; position: relative; }
        .dash-header { display: flex; justify-content: space-between; align-items: center; padding: 1rem 2rem; background-color: var(--dash-surface); border-bottom: 1px solid var(--dash-border); position: sticky; top: 0; z-index: 10; }
        .dash-header-title h1 { margin: 0; font-size: 1.25rem; font-weight: 800; color: var(--dash-text); }
        .dash-header-title span { font-size: 0.85rem; color: var(--dash-text-muted); }
        .dash-header-actions { display: flex; align-items: center; gap: 1rem; }
        .balance-pill { display: flex; align-items: center; padding: 0.4rem 1rem; font-weight: 700; font-size: 0.9rem; border-radius: 50px; }
        .balance-pill i { margin-inline-end: 0.5rem; }
        .icon-btn { width: 40px; height: 40px; border-radius: 50%; border: 1px solid var(--dash-border); background-color: var(--dash-surface); display: flex; align-items: center; justify-content: center; cursor: pointer; }
        .dash-content-wrapper { padding: 2rem; display: flex; gap: 2rem; flex-wrap: wrap; }
        .dash-col-notes { width: 280px; background-color: var(--dash-primary-light); border-radius: var(--dash-radius); padding: 1.5rem; }
        .dash-col-form { flex: 1; min-width: 400px; background-color: var(--dash-surface); border-radius: var(--dash-radius); padding: 2rem; box-shadow: 0 4px 6px rgba(0,0,0,0.05); }
        .platforms-grid { display: flex; flex-wrap: wrap; gap: 1rem; margin-bottom: 2.5rem; }
        .platform-btn { display: flex; flex-direction: column; align-items: center; justify-content: center; width: calc(16.66% - 0.85rem); min-width: 70px; height: 80px; border-radius: 14px; border: 1px solid var(--dash-border); background-color: var(--dash-surface); cursor: pointer; gap: 0.5rem; }
        .platform-btn.active { border-color: var(--dash-primary); background-color: var(--dash-primary-light); box-shadow: 0 0 0 1px var(--dash-primary); }
        .platform-btn.active span { color: var(--dash-primary); }
        .form-group-dash { margin-bottom: 1.5rem; position: relative; }
        .form-select-dash, .form-input-dash { width: 100%; padding: 1rem 1.25rem; padding-inline-end: 2.5rem; border: 1px solid var(--dash-border); border-radius: 12px; font-size: 0.95rem; background-color: var(--dash-surface); outline: none; appearance: none; }
        .has-icon-left { padding-inline-start: 2.5rem; }
        .select-icon { position: absolute; top: 50%; transform: translateY(-50%); inset-inline-end: 1rem; color: var(--dash-text-muted); pointer-events: none; }
        .icon-left { position: absolute; top: 50%; transform: translateY(-50%); inset-inline-start: 1rem; color: var(--dash-text-muted); }
        @media (max-width: 1024px) { .dash-content-wrapper { flex-direction: column; } .dash-col-notes, .dash-col-form { width: 100%; min-width: 0; } }
        @media (max-width: 768px) { .dash-sidebar { display: none; } .platform-btn { width: calc(25% - 0.75rem); } }
       `}} />

      {/* Sidebar Navigation */}
      <aside className="dash-sidebar">
        <div className="dash-logo">
          <img src="image/logo.png" alt="Ad4Tube" onClick={() => setPage('home')} style={{ cursor: 'pointer' }} />
        </div>
        <div className="dash-nav-section">
          <div className="dash-nav-title">الرئيسية</div>
          <a className={`dash-nav-link ${activeNav === 'dashboard' ? 'active' : ''}`} onClick={() => setActiveNav('dashboard')}><i className="bi bi-columns-gap"></i> لوحة التحكم</a>
          <a className={`dash-nav-link ${activeNav === 'new_order' ? 'active' : ''}`} onClick={() => setActiveNav('new_order')}><i className="bi bi-plus-circle"></i> طلب جديد</a>
          <a className={`dash-nav-link ${activeNav === 'add_funds' ? 'active' : ''}`} onClick={() => setActiveNav('add_funds')}><i className="bi bi-wallet2"></i> إضافة رصيد</a>
          <a className={`dash-nav-link ${activeNav === 'services' ? 'active' : ''}`} onClick={() => { setActiveNav('services'); setPage('services'); }}><i className="bi bi-list-stars"></i> الخدمات</a>
        </div>
      </aside>

      {/* Main Content */}
      <main className="dash-main">
        <header className="dash-header">
          <div className="dash-header-title">
            <h1>إنشاء طلب جديد</h1>
            <span>Order &gt; Account</span>
          </div>
          <div className="dash-header-actions">
            <button className="balance-pill" style={{ color: '#10b981', border: '1px solid #10b98120', backgroundColor: '#10b98110' }}><i className="bi bi-plus-circle-fill"></i> $1.30</button>
            <div className="icon-btn" style={{ background: 'var(--dash-primary)', color: 'white', border: 'none' }}><i className="bi bi-person"></i></div>
          </div>
        </header>

        <div className="dash-content-wrapper">
          <aside className="dash-col-notes">
            <div style={{ display: 'flex', alignItems: 'center', fontWeight: 800, fontSize: '1.1rem', marginBottom: '1.5rem' }}>
              ملاحظات هامة <i className="bi bi-info-circle-fill" style={{ color: 'var(--dash-primary)', marginInlineStart: 'auto', fontSize: '1.5rem' }}></i>
            </div>
            <p style={{ fontWeight: 700, fontSize: '0.95rem', marginBottom: '1rem', color: 'var(--dash-text)' }}>يرجى قراءة التعليمات قبل إنشاء الطلب:</p>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
              <li style={{ position: 'relative', paddingInlineStart: '1.5rem', marginBottom: '1rem', fontSize: '0.9rem', lineHeight: 1.6 }}>تأكد أن حسابك <strong style={{ color: 'var(--dash-primary)' }}>عام</strong> وليس خاصاً.</li>
              <li style={{ position: 'relative', paddingInlineStart: '1.5rem', marginBottom: '1rem', fontSize: '0.9rem', lineHeight: 1.6 }}>لا تضع طلبات متعددة لنفس الرابط.</li>
            </ul>
          </aside>

          <div className="dash-col-form">
            <h2 style={{ margin: '0 0 2rem 0', fontSize: '1.5rem', fontWeight: 800 }}>إنشاء طلب جديد</h2>

            <div className="platforms-grid">
              {platforms.map(plat => (
                <div key={plat.id} className={`platform-btn ${activePlatform === plat.id ? 'active' : ''}`} onClick={() => setActivePlatform(plat.id)}>
                  <i className={`bi ${plat.icon}`} style={{ color: activePlatform === plat.id ? 'var(--dash-primary)' : plat.color, fontSize: '1.75rem' }}></i>
                  <span style={{ fontSize: '0.75rem', fontWeight: 700 }}>{plat.name}</span>
                </div>
              ))}
            </div>

            {loading && allServices.length === 0 ? (
              <div style={{ textAlign: 'center', padding: '2rem' }}>جاري تحميل الخدمات من API...</div>
            ) : (
              <form onSubmit={handleOrder}>
                {errorMsg && <div style={{ background: '#fef2f2', color: '#ef4444', padding: '1rem', borderRadius: '8px', marginBottom: '1rem', fontWeight: 600 }}>{errorMsg}</div>}
                {successMsg && <div style={{ background: '#ecfdf5', color: '#10b981', padding: '1rem', borderRadius: '8px', marginBottom: '1rem', fontWeight: 600 }}>{successMsg}</div>}

                <div className="form-group-dash">
                  <select className="form-select-dash" value={selectedCategory} onChange={(e) => setSelectedCategory(e.target.value)}>
                    <option value="">— اختر فئة —</option>
                    {categories.map(cat => <option key={cat} value={cat}>{cat}</option>)}
                  </select>
                  <i className="bi bi-grid-3x3-gap-fill select-icon"></i>
                </div>

                <div className="form-group-dash">
                  <select className="form-select-dash" value={selectedServiceId} onChange={(e) => setSelectedServiceId(e.target.value)}>
                    <option value="">— اختر الخدمة أولاً —</option>
                    {availableServicesForCategory.map(srv => (
                      <option key={srv.service} value={srv.service}>{srv.service} - {srv.name} (${srv.rate})</option>
                    ))}
                  </select>
                  <i className="bi bi-magic select-icon"></i>
                </div>
                
                {selectedServiceObj && (
                  <div style={{ background: 'var(--dash-primary-light)', padding: '0.75rem', borderRadius: '8px', marginBottom: '1.5rem', fontSize: '0.85rem' }}>
                    <strong>الحد الأدنى:</strong> {selectedServiceObj.min} | <strong>الحد الأقصى:</strong> {selectedServiceObj.max}
                  </div>
                )}

                <div className="form-group-dash">
                  <input type="url" className="form-input-dash has-icon-left" placeholder="https://..." dir="ltr" value={link} onChange={e => setLink(e.target.value)} />
                  <i className="bi bi-link-45deg icon-left"></i>
                </div>

                <div className="form-group-dash">
                  <input type="number" className="form-input-dash has-icon-left" placeholder="الكمية (مثال: 1000)" value={quantity} onChange={e => setQuantity(e.target.value)} />
                  <i className="bi bi-bar-chart-line-fill icon-left"></i>
                </div>
                
                {quantity && selectedServiceObj && (
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem', fontWeight: 800 }}>
                    <span>إجمالي التكلفة:</span>
                    <span style={{ color: 'var(--dash-primary)' }}>${estimatedCost}</span>
                  </div>
                )}
                
                <button type="submit" disabled={loading} className="btn btn-primary btn-lg" style={{ width: '100%', borderRadius: '12px', padding: '1rem', fontSize: '1.1rem' }}>
                  {loading ? 'جاري الإرسال...' : 'تأكيد الطلب'}
                </button>
              </form>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
