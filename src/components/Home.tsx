import React, { useState, useEffect } from 'react';
import { Page, Lang } from '../types';
import { translations } from '../data/translations';

interface HomeProps {
  lang: Lang;
  setPage: (page: Page) => void;
}

export default function Home({ lang, setPage }: HomeProps) {
  const trans = translations[lang];

  // Stats Counters state
  const [ordersCount, setOrdersCount] = useState(455129);
  const [usersCount, setUsersCount] = useState(134670);

  // Increment counters dynamically in the background to simulate real-time transactions
  useEffect(() => {
    const ordersInterval = setInterval(() => {
      setOrdersCount((prev) => prev + Math.floor(Math.random() * 5) + 2);
    }, 4000);

    const usersInterval = setInterval(() => {
      if (Math.random() > 0.4) {
        setUsersCount((prev) => prev + 1);
      }
    }, 8000);

    return () => {
      clearInterval(ordersInterval);
      clearInterval(usersInterval);
    };
  }, []);

  const formatNumber = (num: number) => {
    return new Intl.NumberFormat('en-US').format(num);
  };

  const faqItems = [
    { q: trans.faq_q1, a: trans.faq_a1 },
    { q: trans.faq_q2, a: trans.faq_a2 },
    { q: trans.faq_q3, a: trans.faq_a3 },
    { q: trans.faq_q4, a: trans.faq_a4 },
    { q: trans.faq_q5, a: trans.faq_a5 },
    { q: trans.faq_q6, a: trans.faq_a6 },
    { q: trans.faq_q7, a: trans.faq_a7 },
    { q: trans.faq_q8, a: trans.faq_a8 }
  ];

  return (
    <>
      {/* Hero Section */}
      <section className="hero-sec" id="hero">
        <div className="container hero-grid">
          <div className="hero-content">
            <div className="hero-badge-wrap">
              <span className="dot"></span>
              <span>{trans.hero_badge}</span>
            </div>

            <h1 dangerouslySetInnerHTML={{ __html: trans.hero_title }} />
            <p className="subtitle">{trans.hero_subtitle}</p>

            <div className="hero-actions-wrap">
              <a href="#" className="btn btn-primary btn-lg" onClick={(e) => { e.preventDefault(); setPage('dashboard'); }}>
                {trans.hero_cta_start} <i className="bi bi-arrow-left-right"></i>
              </a>
              <a href="#" className="btn btn-secondary btn-lg" onClick={(e) => { e.preventDefault(); setPage('services'); }}>
                {trans.hero_cta_services}
              </a>
            </div>

            <div className="hero-trust-list">
              <div className="hero-trust-item">
                <i className="bi bi-check-circle-fill"></i> <span>{trans.hero_trust_1}</span>
              </div>
              <div className="hero-trust-item">
                <i className="bi bi-check-circle-fill"></i> <span>{trans.hero_trust_2}</span>
              </div>
              <div className="hero-trust-item">
                <i className="bi bi-check-circle-fill"></i> <span>{trans.hero_trust_3}</span>
              </div>
            </div>
          </div>

          <div className="hero-orbit-wrap">
            <div className="orbit-ring"></div>
            <div className="orbit-ring r2"></div>
            <div className="orbit-card">
              <div className="orbit-center">
                <i className="bi bi-broadcast"></i>
              </div>
              <span className="orbit-icon o1"><i className="bi bi-heart-fill"></i></span>
              <span className="orbit-icon o2"><i className="bi bi-chat-dots-fill"></i></span>
              <span className="orbit-icon o3"><i className="bi bi-eye-fill"></i></span>
              <span className="orbit-icon o4"><i className="bi bi-share-fill"></i></span>
              <span className="orbit-icon o5"><i className="bi bi-bookmark-star-fill"></i></span>
              <span className="orbit-icon o6"><i className="bi bi-stars"></i></span>

              <span className="orbit-platform p1"><i className="bi bi-instagram"></i></span>
              <span className="orbit-platform p2"><i className="bi bi-tiktok"></i></span>
              <span className="orbit-platform p3"><i className="bi bi-youtube"></i></span>
              <span className="orbit-platform p4"><i className="bi bi-twitter-x"></i></span>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section style={{ padding: '0 0 4rem' }}>
        <div className="container">
          <div className="stats">
            <div className="stat-card">
              <div className="num">{formatNumber(ordersCount)}+</div>
              <div className="lbl">{trans.stat_orders}</div>
            </div>
            <div className="stat-card">
              <div className="num">{formatNumber(usersCount)}+</div>
              <div className="lbl">{trans.stat_users}</div>
            </div>
            <div className="stat-card">
              <div className="num">800+</div>
              <div className="lbl">{trans.stat_services}</div>
            </div>
            <div className="stat-card">
              <div className="num">99.9%</div>
              <div className="lbl">{trans.stat_uptime}</div>
            </div>
          </div>
        </div>
      </section>

      {/* Payment Gateways Marquee */}
      <section className="pg-section">
        <div className="container">
          <div className="pg-head">
            <div className="pg-eyebrow">{trans.pg_eyebrow}</div>
            <h3 className="pg-title" dangerouslySetInnerHTML={{ __html: trans.pg_title }} />
            <p className="pg-sub">{trans.pg_sub}</p>
          </div>
        </div>

        <div className="pg-marquee" dir="ltr">
          <div className="pg-track animate-pg-scroll">
            {/* Set 1 */}
            <div className="pg-item">
              <div className="pg-logo-box"><span className="pg-mono" style={{ background: '#635bff' }}>S</span></div>
              <span className="pg-name">Stripe</span>
            </div>
            <div className="pg-item">
              <div className="pg-logo-box"><span className="pg-mono" style={{ background: '#003087' }}>P</span></div>
              <span className="pg-name">PayPal</span>
            </div>
            <div className="pg-item">
              <span className="pg-mono" style={{ background: '#10b981' }}>C</span>
              <span className="pg-name">Cryptomus</span>
            </div>
            <div className="pg-item">
              <div className="pg-logo-box"><span className="pg-mono" style={{ background: '#0052ff' }}>C</span></div>
              <span className="pg-name">Coinbase</span>
            </div>
            <div className="pg-item">
              <span className="pg-mono" style={{ background: '#059669' }}>C</span>
              <span className="pg-name">CoinPayments</span>
            </div>
            <div className="pg-item">
              <div className="pg-logo-box"><span className="pg-mono" style={{ background: '#f3ba2f' }}>B</span></div>
              <span className="pg-name">Binance Pay</span>
            </div>
            <div className="pg-item">
              <span className="pg-mono" style={{ background: '#3b82f6' }}>O</span>
              <span className="pg-name">OPay</span>
            </div>
            <div className="pg-item">
              <span className="pg-mono" style={{ background: '#ef4444' }}>P</span>
              <span className="pg-name">Payop</span>
            </div>
            <div className="pg-item">
              <span className="pg-mono" style={{ background: '#f59e0b' }}>P</span>
              <span className="pg-name">PayTR</span>
            </div>
            <div className="pg-item">
              <span className="pg-mono" style={{ background: '#8b5cf6' }}>Y</span>
              <span className="pg-name">YouCan Pay</span>
            </div>
            <div className="pg-item">
              <span className="pg-mono" style={{ background: '#ec4899' }}>C</span>
              <span className="pg-name">Cardinity</span>
            </div>
            <div className="pg-item">
              <span className="pg-mono" style={{ background: '#10b981' }}>M</span>
              <span className="pg-name">MyFatoorah</span>
            </div>
            <div className="pg-item">
              <div className="pg-logo-box"><span className="pg-mono" style={{ background: '#ff4800' }}>P</span></div>
              <span className="pg-name">Payoneer</span>
            </div>
            <div className="pg-item">
              <div className="pg-logo-box"><span className="pg-mono" style={{ background: '#000000' }}>S</span></div>
              <span className="pg-name">Square</span>
            </div>
            <div className="pg-item">
              <span className="pg-mono" style={{ background: '#059669' }}>B</span>
              <span className="pg-name">Bank Transfer</span>
            </div>

            {/* Set 2 (duplicates for loop) */}
            <div className="pg-item">
              <div className="pg-logo-box"><span className="pg-mono" style={{ background: '#635bff' }}>S</span></div>
              <span className="pg-name">Stripe</span>
            </div>
            <div className="pg-item">
              <div className="pg-logo-box"><span className="pg-mono" style={{ background: '#003087' }}>P</span></div>
              <span className="pg-name">PayPal</span>
            </div>
            <div className="pg-item">
              <span className="pg-mono" style={{ background: '#10b981' }}>C</span>
              <span className="pg-name">Cryptomus</span>
            </div>
            <div className="pg-item">
              <div className="pg-logo-box"><span className="pg-mono" style={{ background: '#0052ff' }}>C</span></div>
              <span className="pg-name">Coinbase</span>
            </div>
            <div className="pg-item">
              <span className="pg-mono" style={{ background: '#059669' }}>C</span>
              <span className="pg-name">CoinPayments</span>
            </div>
            <div className="pg-item">
              <div className="pg-logo-box"><span className="pg-mono" style={{ background: '#f3ba2f' }}>B</span></div>
              <span className="pg-name">Binance Pay</span>
            </div>
          </div>
        </div>
      </section>

      {/* Platform Categories */}
      <section className="sec">
        <div className="container">
          <div className="sec-head">
            <div className="sec-eyebrow">
              {lang === 'ar' ? 'ترويج حسابات التواصل الاجتماعي' : 'Social Media Promotion'}
            </div>
            <h2
              dangerouslySetInnerHTML={{
                __html:
                  lang === 'ar'
                    ? 'نوفّر لك خدمات ترويج على <span className="accent-text">جميع المنصات</span>'
                    : 'We Provide Promotion Services for <span className="accent-text">All Platforms</span>'
              }}
            />
            <p>
              {lang === 'ar'
                ? 'ضاعف حضورك الرقمي وانمُ أسرع مع باقات ترويج متكاملة لكل شبكات التواصل الاجتماعي الشهيرة.'
                : 'Multiply your digital presence and grow faster with comprehensive packages for all popular social networks.'}
            </p>
          </div>

          <div className="plat-grid">
            <a className="plat-card" href="#" onClick={(e) => { e.preventDefault(); setPage('services'); }}>
              <div className="plat-card-ico" style={{ background: 'linear-gradient(135deg,#833ab4,#fd1d1d,#fcb045)' }}><i className="bi bi-camera-fill"></i></div>
              <h5>{trans.plat_images_title}</h5>
              <div className="from">{trans.price_starts_from} <b>$0.89</b>{trans.price_per_k}</div>
            </a>
            <a className="plat-card" href="#" onClick={(e) => { e.preventDefault(); setPage('services'); }}>
              <div className="plat-card-ico" style={{ background: 'linear-gradient(135deg,#25F4EE,#000,#FE2C55)' }}><i className="bi bi-music-note-beamed"></i></div>
              <h5>{trans.plat_shorts_title}</h5>
              <div className="from">{trans.price_starts_from} <b>$0.50</b>{trans.price_per_k}</div>
            </a>
            <a className="plat-card" href="#" onClick={(e) => { e.preventDefault(); setPage('services'); }}>
              <div className="plat-card-ico" style={{ background: 'linear-gradient(135deg,#53fc18,#00ff88)' }}><i className="bi bi-lightning-charge-fill"></i></div>
              <h5>{trans.plat_kick_title}</h5>
              <div className="from">{trans.price_starts_from} <b>$1.20</b>{trans.price_per_k}</div>
            </a>
            <a className="plat-card" href="#" onClick={(e) => { e.preventDefault(); setPage('services'); }}>
              <div className="plat-card-ico" style={{ background: '#1877f2' }}><i className="bi bi-people-fill"></i></div>
              <h5>{trans.plat_networks_title}</h5>
              <div className="from">{trans.price_starts_from} <b>$1.50</b>{trans.price_per_k}</div>
            </a>
            <a className="plat-card" href="#" onClick={(e) => { e.preventDefault(); setPage('services'); }}>
              <div className="plat-card-ico" style={{ background: '#0f1419' }}><i className="bi bi-chat-square-text-fill"></i></div>
              <h5>{trans.plat_micro_title}</h5>
              <div className="from">{trans.price_starts_from} <b>$2.00</b>{trans.price_per_k}</div>
            </a>
            <a className="plat-card" href="#" onClick={(e) => { e.preventDefault(); setPage('services'); }}>
              <div className="plat-card-ico" style={{ background: '#0088cc' }}><i className="bi bi-send-fill"></i></div>
              <h5>{trans.plat_channels_title}</h5>
              <div className="from">{trans.price_starts_from} <b>$0.80</b>{trans.price_per_k}</div>
            </a>
            <a className="plat-card" href="#" onClick={(e) => { e.preventDefault(); setPage('services'); }}>
              <div className="plat-card-ico" style={{ background: '#1db954' }}><i className="bi bi-soundwave"></i></div>
              <h5>{trans.plat_audio_title}</h5>
              <div className="from">{trans.price_starts_from} <b>$1.00</b>{trans.price_per_k}</div>
            </a>
            <a className="plat-card" href="#" onClick={(e) => { e.preventDefault(); setPage('services'); }}>
              <div className="plat-card-ico" style={{ background: '#9146ff' }}><i className="bi bi-broadcast"></i></div>
              <h5>{trans.plat_live_title}</h5>
              <div className="from">{trans.price_starts_from} <b>$1.50</b>{trans.price_per_k}</div>
            </a>
          </div>
        </div>
      </section>

      {/* Growth Section */}
      <section className="sec growth-sec">
        <div className="orbs">
          <div className="orb orb-1"></div>
          <div className="orb orb-3"></div>
        </div>
        <div className="container">
          <div className="growth-grid">
            <div className="growth-text">
              <div className="sec-eyebrow">
                <i className="bi bi-graph-up-arrow"></i> {trans.growth_eyebrow}
              </div>
              <h2 dangerouslySetInnerHTML={{ __html: trans.growth_title }} />
              <p className="growth-lead">{trans.growth_lead}</p>

              <ul className="growth-list">
                <li>
                  <div className="growth-list-ico"><i className="bi bi-rocket-takeoff-fill"></i></div>
                  <div>
                    <strong>{trans.growth_item_1_title}</strong>
                    <span>{trans.growth_item_1_desc}</span>
                  </div>
                </li>
                <li>
                  <div className="growth-list-ico"><i className="bi bi-stars"></i></div>
                  <div>
                    <strong>{trans.growth_item_2_title}</strong>
                    <span>{trans.growth_item_2_desc}</span>
                  </div>
                </li>
                <li>
                  <div className="growth-list-ico"><i className="bi bi-people-fill"></i></div>
                  <div>
                    <strong>{trans.growth_item_3_title}</strong>
                    <span>{trans.growth_item_3_desc}</span>
                  </div>
                </li>
                <li>
                  <div className="growth-list-ico"><i className="bi bi-cash-stack"></i></div>
                  <div>
                    <strong>{trans.growth_item_4_title}</strong>
                    <span>{trans.growth_item_4_desc}</span>
                  </div>
                </li>
              </ul>

              <div className="hero-actions" style={{ marginTop: '2rem' }}>
                <a href="#" className="btn btn-primary btn-lg" onClick={(e) => { e.preventDefault(); setPage('dashboard'); }}>
                  {trans.cta_btn} <i className="bi bi-arrow-left-right"></i>
                </a>
                <a href="#" className="btn btn-secondary btn-lg" onClick={(e) => { e.preventDefault(); setPage('services'); }}>
                  {trans.hero_cta_services}
                </a>
              </div>
            </div>

            {/* Growth Visual Widget */}
            <div className="growth-visual">
              <div className="growth-chart-widget">
                <div className="gc-widget-header">
                  <div className="gc-widget-title-group">
                    <span className="gc-widget-badge">
                      <span className="gc-pulse-dot"></span> {lang === 'ar' ? 'مباشر' : 'Live'}
                    </span>
                    <h4 className="gc-widget-title">{lang === 'ar' ? 'مؤشر نمو الحساب' : 'Account Analytics'}</h4>
                  </div>
                  <div className="gc-widget-controls">
                    <span className="gc-widget-select">
                      {lang === 'ar' ? 'آخر 6 أشهر' : 'Last 6 Months'} <i className="bi bi-chevron-down"></i>
                    </span>
                  </div>
                </div>

                <div className="gc-widget-body">
                  <div className="gc-y-axis">
                    <span>20K</span>
                    <span>15K</span>
                    <span>10K</span>
                    <span>5K</span>
                    <span>0</span>
                  </div>

                  <div className="gc-plot-area">
                    <div className="gc-gridlines">
                      <div className="gc-gridline"></div>
                      <div className="gc-gridline"></div>
                      <div className="gc-gridline"></div>
                      <div className="gc-gridline"></div>
                      <div className="gc-gridline"></div>
                    </div>

                    <svg className="gc-svg-trend" viewBox="0 0 100 100" preserveAspectRatio="none">
                      <defs>
                        <linearGradient id="chartGradient" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0%" stopColor="var(--primary)" stopOpacity="0.22" />
                          <stop offset="100%" stopColor="var(--primary)" stopOpacity="0" />
                        </linearGradient>
                      </defs>
                      <path d="M 8.3 65 C 16 58, 17 50, 25 50 C 33 50, 33 58, 41.6 58 C 50 58, 50 35, 58.3 35 C 66 35, 67 20, 75 20 C 83 20, 83 5, 91.6 5 L 91.6 100 L 8.3 100 Z" fill="url(#chartGradient)" />
                      <path d="M 8.3 65 C 16 58, 17 50, 25 50 C 33 50, 33 58, 41.6 58 C 50 58, 50 35, 58.3 35 C 66 35, 67 20, 75 20 C 83 20, 83 5, 91.6 5" fill="none" stroke="var(--primary)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>

                    <div className="gc-bars-container">
                      <div className="gc-bar" style={{ '--h': '35%', '--d': '0s' } as React.CSSProperties}>
                        <span className="bar-label">{lang === 'ar' ? 'يناير' : 'Jan'}</span>
                        <div className="gc-tooltip">
                          <span className="tooltip-val">+5,340</span>
                          <span className="tooltip-lbl">{lang === 'ar' ? 'متابع جديد' : 'New Followers'}</span>
                          <span className="tooltip-sub">{lang === 'ar' ? 'التفاعل: 4.2%' : 'Engagement: 4.2%'}</span>
                        </div>
                      </div>
                      <div className="gc-bar" style={{ '--h': '50%', '--d': '.1s' } as React.CSSProperties}>
                        <span className="bar-label">{lang === 'ar' ? 'فبراير' : 'Feb'}</span>
                        <div className="gc-tooltip">
                          <span className="tooltip-val">+7,450</span>
                          <span className="tooltip-lbl">{lang === 'ar' ? 'متابع جديد' : 'New Followers'}</span>
                          <span className="tooltip-sub">{lang === 'ar' ? 'التفاعل: 5.1%' : 'Engagement: 5.1%'}</span>
                        </div>
                      </div>
                      <div className="gc-bar" style={{ '--h': '42%', '--d': '.2s' } as React.CSSProperties}>
                        <span className="bar-label">{lang === 'ar' ? 'مارس' : 'Mar'}</span>
                        <div className="gc-tooltip">
                          <span className="tooltip-val">+6,290</span>
                          <span className="tooltip-lbl">{lang === 'ar' ? 'متابع جديد' : 'New Followers'}</span>
                          <span className="tooltip-sub">{lang === 'ar' ? 'التفاعل: 4.8%' : 'Engagement: 4.8%'}</span>
                        </div>
                      </div>
                      <div className="gc-bar" style={{ '--h': '65%', '--d': '.3s' } as React.CSSProperties}>
                        <span className="bar-label">{lang === 'ar' ? 'أبريل' : 'Apr'}</span>
                        <div className="gc-tooltip">
                          <span className="tooltip-val">+9,810</span>
                          <span className="tooltip-lbl">{lang === 'ar' ? 'متابع جديد' : 'New Followers'}</span>
                          <span className="tooltip-sub">{lang === 'ar' ? 'التفاعل: 6.3%' : 'Engagement: 6.3%'}</span>
                        </div>
                      </div>
                      <div className="gc-bar" style={{ '--h': '80%', '--d': '.4s' } as React.CSSProperties}>
                        <span className="bar-label">{lang === 'ar' ? 'مايو' : 'May'}</span>
                        <div className="gc-tooltip">
                          <span className="tooltip-val">+12,300</span>
                          <span className="tooltip-lbl">{lang === 'ar' ? 'متابع جديد' : 'New Followers'}</span>
                          <span className="tooltip-sub">{lang === 'ar' ? 'التفاعل: 7.2%' : 'Engagement: 7.2%'}</span>
                        </div>
                      </div>
                      <div className="gc-bar highlight" style={{ '--h': '95%', '--d': '.5s' } as React.CSSProperties}>
                        <span className="bar-label">{lang === 'ar' ? 'يونيو' : 'Jun'}</span>
                        <div className="gc-tooltip">
                          <span className="tooltip-val">+15,200</span>
                          <span className="tooltip-lbl">{lang === 'ar' ? 'متابع جديد' : 'New Followers'}</span>
                          <span className="tooltip-sub">{lang === 'ar' ? 'التفاعل: 8.9%' : 'Engagement: 8.9%'}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="gc-float gc-float-1">
                  <div className="gc-float-ico" style={{ background: 'linear-gradient(135deg,#10b981,#059669)' }}><i className="bi bi-arrow-up-right"></i></div>
                  <div>
                    <div className="gc-float-label">{trans.growth_month_growth}</div>
                    <div className="gc-float-value">+247%</div>
                  </div>
                </div>
                <div className="gc-float gc-float-2">
                  <div className="gc-float-ico" style={{ background: 'linear-gradient(135deg,#6366f1,#4f46e5)' }}><i className="bi bi-people-fill"></i></div>
                  <div>
                    <div className="gc-float-label">{trans.growth_new_followers}</div>
                    <div className="gc-float-value">+15.2K</div>
                  </div>
                </div>
                <div className="gc-float gc-float-3">
                  <div className="gc-float-ico" style={{ background: 'linear-gradient(135deg,#06b6d4,#0891b2)' }}><i className="bi bi-heart-fill"></i></div>
                  <div>
                    <div className="gc-float-label">{trans.growth_engagement}</div>
                    <div className="gc-float-value">+89%</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="sec">
        <div className="container">
          <div className="sec-head">
            <div className="sec-eyebrow">{trans.why_eyebrow}</div>
            <h2>{trans.why_title}</h2>
            <p>{trans.why_sub}</p>
          </div>
          <div className="feat-grid">
            <div className="feat-card">
              <div className="feat-ico"><i className="bi bi-lightning-charge-fill"></i></div>
              <h5>{trans.why_1_title}</h5>
              <p>{trans.why_1_desc}</p>
            </div>
            <div className="feat-card">
              <div className="feat-ico"><i className="bi bi-shield-check"></i></div>
              <h5>{trans.why_2_title}</h5>
              <p>{trans.why_2_desc}</p>
            </div>
            <div className="feat-card highlighted-feat">
              <div className="feat-ico"><i className="bi bi-heart-fill"></i></div>
              <h5>{trans.why_3_title}</h5>
              <p>{trans.why_3_desc}</p>
            </div>
            <div className="feat-card">
              <div className="feat-ico"><i className="bi bi-cash-coin"></i></div>
              <h5>{trans.why_4_title}</h5>
              <p>{trans.why_4_desc}</p>
            </div>
            <div className="feat-card">
              <div className="feat-ico"><i className="bi bi-headset"></i></div>
              <h5>{trans.why_5_title}</h5>
              <p>{trans.why_5_desc}</p>
            </div>
            <div className="feat-card">
              <div className="feat-ico"><i className="bi bi-code-slash"></i></div>
              <h5>{trans.why_6_title}</h5>
              <p>{trans.why_6_desc}</p>
            </div>
            <div className="feat-card">
              <div className="feat-ico"><i className="bi bi-credit-card-2-front"></i></div>
              <h5>{trans.why_7_title}</h5>
              <p>{trans.why_7_desc}</p>
            </div>
          </div>
        </div>
      </section>

      {/* How it Works */}
      <section className="sec" style={{ background: 'rgba(255,255,255,.02)' }}>
        <div className="container">
          <div className="sec-head">
            <div className="sec-eyebrow">{trans.steps_subtitle}</div>
            <h2>{trans.steps_title}</h2>
            <p>{trans.steps_subtitle}</p>
          </div>
          <div className="steps-grid">
            <div className="step-card">
              <span className="step-number">{trans.step_1_num}</span>
              <h4>{trans.step_1_title}</h4>
              <p>{trans.step_1_desc}</p>
            </div>
            <div className="step-card">
              <span className="step-number">{trans.step_2_num}</span>
              <h4>{trans.step_2_title}</h4>
              <p>{trans.step_2_desc}</p>
            </div>
            <div className="step-card">
              <span className="step-number">{trans.step_3_num}</span>
              <h4>{trans.step_3_title}</h4>
              <p>{trans.step_3_desc}</p>
            </div>
            <div className="step-card">
              <span className="step-number">{trans.step_4_num}</span>
              <h4>{trans.step_4_title}</h4>
              <p>{trans.step_4_desc}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="sec">
        <div className="container">
          <div className="sec-head">
            <div className="sec-eyebrow">{trans.tst_eyebrow}</div>
            <h2>{trans.tst_title}</h2>
            <p>{trans.tst_sub}</p>
          </div>
          <div className="tst-grid">
            <div className="tst-card">
              <div className="tst-stars">★★★★★</div>
              <p className="tst-text">{trans.tst_1_text}</p>
              <div className="tst-author">
                <div className="tst-avatar">{trans.tst_1_name ? trans.tst_1_name.charAt(0) : 'M'}</div>
                <div>
                  <p className="tst-author-name">{trans.tst_1_name}</p>
                  <p className="tst-author-role">{trans.tst_1_role}</p>
                </div>
              </div>
            </div>
            <div className="tst-card">
              <div className="tst-stars">★★★★★</div>
              <p className="tst-text">{trans.tst_2_text}</p>
              <div className="tst-author">
                <div className="tst-avatar">{trans.tst_2_name ? trans.tst_2_name.charAt(0) : 'S'}</div>
                <div>
                  <p className="tst-author-name">{trans.tst_2_name}</p>
                  <p className="tst-author-role">{trans.tst_2_role}</p>
                </div>
              </div>
            </div>
            <div className="tst-card">
              <div className="tst-stars">★★★★★</div>
              <p className="tst-text">{trans.tst_3_text}</p>
              <div className="tst-author">
                <div className="tst-avatar">{trans.tst_3_name ? trans.tst_3_name.charAt(0) : 'A'}</div>
                <div>
                  <p className="tst-author-name">{trans.tst_3_name}</p>
                  <p className="tst-author-role">{trans.tst_3_role}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Payment Strips */}
      <section className="sec" style={{ paddingTop: '2rem' }}>
        <div className="container">
          <div className="sec-head" style={{ marginBottom: '2rem' }}>
            <div className="sec-eyebrow">{trans.why_7_title}</div>
            <h2>14 {lang === 'ar' ? 'طريقة دفع' : 'Payment Methods'}</h2>
          </div>
          <div className="pay-strip">
            <div className="pay-item"><i className="bi bi-credit-card-2-front"></i> {lang === 'ar' ? 'فيزا' : 'Visa'}</div>
            <div className="pay-item"><i className="bi bi-credit-card"></i> {lang === 'ar' ? 'ماستركارد' : 'Mastercard'}</div>
            <div className="pay-item"><i className="bi bi-paypal"></i> {lang === 'ar' ? 'باي بال' : 'PayPal'}</div>
            <div className="pay-item"><i className="bi bi-currency-bitcoin"></i> {lang === 'ar' ? 'بيتكوين' : 'Bitcoin'}</div>
            <div className="pay-item"><i className="bi bi-coin"></i> USDT</div>
            <div className="pay-item"><i className="bi bi-bank"></i> {lang === 'ar' ? 'سترايب' : 'Stripe'}</div>
            <div className="pay-item"><i className="bi bi-wallet2"></i> {lang === 'ar' ? 'باينانس باي' : 'Binance Pay'}</div>
            <div className="pay-item"><i className="bi bi-cash-stack"></i> {lang === 'ar' ? 'كريبتوموس' : 'Cryptomus'}</div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="sec" id="faq" style={{ paddingBottom: '2rem' }}>
        <div className="container">
          <div className="sec-head">
            <div className="sec-eyebrow">{trans.faq_title}</div>
            <h2 dangerouslySetInnerHTML={{ __html: lang === 'ar' ? 'إجابات على <span className="accent-text">أكثر الأسئلة شيوعًا</span>' : 'Answers to <span className="accent-text">Most Common Questions</span>' }} />
            <p>{lang === 'ar' ? 'لم تجد إجابتك؟ تواصل مع دعمنا الفني على مدار الساعة.' : "Didn't find your answer? Contact our technical support 24/7."}</p>
          </div>
          <div className="faq-list" style={{ maxWidth: '820px', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '.75rem' }}>
            {faqItems.map((item, index) => (
              <details key={index} className="faq-item" open={index === 0}>
                <summary style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', cursor: 'pointer' }}>
                  <span className="faq-q-text">
                    <i className="bi bi-patch-question-fill"></i>
                    <span>{item.q}</span>
                  </span>
                  <i className="bi bi-chevron-down faq-chev"></i>
                </summary>
                <div className="faq-a-content" style={{ marginTop: '0.75rem' }}>
                  {item.a}
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="sec" style={{ paddingTop: '2rem' }}>
        <div className="container">
          <div className="cta">
            <h2>{trans.cta_title}</h2>
            <p>{trans.cta_lead}</p>
            <a href="#" className="btn btn-lg" onClick={(e) => { e.preventDefault(); setPage('dashboard'); }}>
              {trans.cta_btn} <i className="bi bi-arrow-left-right"></i>
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
