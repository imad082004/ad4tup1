import { useState } from 'react';
import { Lang } from '../types';
import { translations } from '../data/translations';

interface ContactProps {
  lang: Lang;
}

export default function Contact({ lang }: ContactProps) {
  const trans = translations[lang];
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !message) {
      alert(lang === 'ar' ? 'الرجاء ملء الحقول المطلوبة.' : 'Please fill in all required fields.');
      return;
    }
    // Simulation
    setSubmitted(true);
    setName('');
    setEmail('');
    setSubject('');
    setMessage('');
    setTimeout(() => {
      setSubmitted(false);
    }, 5000);
  };

  return (
    <section className="sec">
      <div className="container">
        <div className="sec-header">
          <span className="sec-tag">{trans.nav_contact}</span>
          <h2>{trans.contact_title}</h2>
          <p>{trans.contact_subtitle}</p>
        </div>

        <div className="contact-grid">
          <div className="contact-info-list">
            <div className="contact-item-card">
              <div className="contact-item-icon"><i className="bi bi-envelope"></i></div>
              <div className="contact-item-info">
                <h4>{trans.contact_email}</h4>
                <p><a href="mailto:support@ad4tube.com">support@ad4tube.com</a></p>
              </div>
            </div>

            <div className="contact-item-card">
              <div className="contact-item-icon"><i className="bi bi-chat-square-dots"></i></div>
              <div className="contact-item-info">
                <h4>{trans.contact_live_chat}</h4>
                <p>{trans.contact_live_chat_desc}</p>
              </div>
            </div>

            <div className="contact-item-card">
              <div className="contact-item-icon"><i className="bi bi-telegram"></i></div>
              <div className="contact-item-info">
                <h4>{trans.contact_telegram}</h4>
                <p><a href="#" onClick={(e) => e.preventDefault()}>@ad4tube_support</a></p>
              </div>
            </div>
          </div>

          <div className="contact-form-card">
            <h3>{trans.contact_send_msg}</h3>
            <p className="desc">{trans.contact_send_msg_desc}</p>

            {submitted ? (
              <div
                style={{
                  background: 'rgba(16, 185, 129, 0.1)',
                  border: '1px solid var(--primary)',
                  color: 'var(--primary)',
                  padding: '1rem',
                  borderRadius: 'var(--radius-md)',
                  marginBottom: '1rem',
                  textAlign: 'center',
                  fontSize: '0.9rem'
                }}
              >
                <i className="bi bi-check-circle-fill" style={{ marginInlineEnd: '0.5rem' }}></i>
                {lang === 'ar' ? 'تم إرسال رسالتك بنجاح! سنتصل بك قريباً.' : 'Your message has been sent successfully! We will contact you soon.'}
              </div>
            ) : null}

            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label>{trans.contact_fullname}</label>
                <input
                  type="text"
                  className="form-input"
                  placeholder={lang === 'ar' ? 'محمد أحمد' : 'John Doe'}
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                />
              </div>
              <div className="form-group">
                <label>{trans.contact_email_addr}</label>
                <input
                  type="email"
                  className="form-input"
                  placeholder="you@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>
              <div className="form-group">
                <label>{trans.contact_subject}</label>
                <input
                  type="text"
                  className="form-input"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                />
              </div>
              <div className="form-group">
                <label>{trans.contact_msg}</label>
                <textarea
                  className="form-input"
                  style={{ height: '120px', resize: 'none' }}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  required
                ></textarea>
              </div>
              <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>
                {trans.contact_submit}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
