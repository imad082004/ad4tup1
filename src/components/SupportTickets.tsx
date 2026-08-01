import { useState } from 'react';
import { Page, Lang } from '../types';

interface SupportTicketsProps {
  lang: Lang;
  setPage: (page: Page) => void;
}

interface TicketRecord {
  id: number;
  subject: string;
  category: string;
  message: string;
  date: string;
  status: string;
  replies: { sender: 'user' | 'support'; text: string; date: string }[];
}

export default function SupportTickets({ lang, setPage }: SupportTicketsProps) {


  const [activeView, setActiveView] = useState<'list' | 'create'>('list');
  const [subject, setSubject] = useState('');
  const [category, setCategory] = useState('Payment');
  const [message, setMessage] = useState('');
  const [selectedTicketId, setSelectedTicketId] = useState<number | null>(null);

  // Tickets logs with mock discussions
  const [ticketsList, setTicketsList] = useState<TicketRecord[]>([
    {
      id: 9876,
      subject: lang === 'ar' ? 'استفسار حول فتح حساب باي بال' : 'Inquiry about PayPal integration',
      category: 'Payment',
      message: lang === 'ar' ? 'هل يمكنني الدفع عبر الباي بال؟ الحساب قديم.' : 'Can I pay via PayPal? My SMM account is over 3 months old.',
      date: '2026-06-20',
      status: lang === 'ar' ? 'تم الرد' : 'Answered',
      replies: [
        { sender: 'user', text: lang === 'ar' ? 'هل يمكنني الدفع عبر الباي بال؟ الحساب قديم.' : 'Can I pay via PayPal? My SMM account is over 3 months old.', date: '14:20' },
        { sender: 'support', text: lang === 'ar' ? 'أهلاً بك. نعم، بما أن حسابك قديم تم فتح البوابة لك تلقائياً في صفحة الإيداع.' : 'Hello! Yes, since your account is active, PayPal has been unlocked automatically under your deposit page.', date: '14:32' }
      ]
    }
  ]);

  const handleCreateTicket = (e: React.FormEvent) => {
    e.preventDefault();
    if (!subject || !message) {
      alert(lang === 'ar' ? 'الرجاء ملء جميع الحقول.' : 'Please fill in all fields.');
      return;
    }

    const newId = Math.floor(1000 + Math.random() * 9000);
    const newTicket: TicketRecord = {
      id: newId,
      subject: subject,
      category: category,
      message: message,
      date: new Date().toISOString().split('T')[0],
      status: lang === 'ar' ? 'مفتوح' : 'Open',
      replies: [
        { sender: 'user', text: message, date: 'Just now' }
      ]
    };

    setTicketsList(prev => [newTicket, ...prev]);
    setSubject('');
    setMessage('');
    setActiveView('list');

    // Simulate automated support reply after 4 seconds!
    setTimeout(() => {
      setTicketsList(currentList =>
        currentList.map(t => {
          if (t.id === newId) {
            return {
              ...t,
              status: lang === 'ar' ? 'تم الرد' : 'Answered',
              replies: [
                ...t.replies,
                {
                  sender: 'support',
                  text: lang === 'ar'
                    ? 'شكراً لتواصلك مع دعم Ad4Tube. تم استلام تذكرتك وجاري مراجعة طلبك بواسطة المختصين وسنرد عليك قريباً.'
                    : 'Thank you for contacting Ad4Tube support. We have received your ticket and our representative is reviewing it now.',
                  date: 'Just now'
                }
              ]
            };
          }
          return t;
        })
      );
    }, 4000);
  };

  const getSelectedTicket = () => {
    return ticketsList.find(t => t.id === selectedTicketId) || null;
  };

  const selectedTicket = getSelectedTicket();

  return (
    <section className="sec" style={{ paddingTop: '2.5rem' }}>
      <div className="container">
        {/* Style tags for support ticket visual elements */}
        <style dangerouslySetInnerHTML={{ __html: `
          .ticket-layout {
            display: grid;
            grid-template-columns: 280px 1fr;
            gap: 1.5rem;
            min-height: 480px;
          }
          @media (max-width: 768px) {
            .ticket-layout {
              grid-template-columns: 1fr;
            }
          }
          .ticket-list-panel {
            background-color: var(--bg-card);
            border: 1px solid var(--border-subtle);
            border-radius: var(--radius-md);
            padding: 1.25rem;
            display: flex;
            flex-direction: column;
            gap: 0.75rem;
          }
          .ticket-item-row {
            padding: 0.85rem;
            border-radius: var(--radius-sm);
            border: 1px solid var(--border-subtle);
            cursor: pointer;
            transition: all 0.2s ease;
            background: var(--bg-card);
            text-align: start;
          }
          .ticket-item-row:hover, .ticket-item-row.active {
            border-color: var(--primary);
            background-color: rgba(5, 150, 105, 0.02);
          }
          .ticket-item-row h5 {
            font-size: 0.82rem;
            font-weight: 700;
            margin-bottom: 0.35rem;
            white-space: nowrap;
            overflow: hidden;
            text-overflow: ellipsis;
            color: var(--text-main);
          }
          .ticket-item-meta {
            display: flex;
            justify-content: space-between;
            align-items: center;
            font-size: 0.7rem;
            color: var(--text-muted);
          }
          .ticket-status-open {
            color: var(--primary);
            font-weight: 700;
          }
          .ticket-status-replied {
            color: #3b82f6;
            font-weight: 700;
          }
          .chat-room-panel {
            background-color: var(--bg-card);
            border: 1px solid var(--border-subtle);
            border-radius: var(--radius-md);
            padding: 1.5rem;
            display: flex;
            flex-direction: column;
          }
          .chat-bubbles-container {
            flex-grow: 1;
            overflow-y: auto;
            max-height: 320px;
            display: flex;
            flex-direction: column;
            gap: 0.85rem;
            margin-bottom: 1.5rem;
            padding: 0.5rem;
            border-bottom: 1px solid var(--border-subtle);
          }
          .chat-bubble {
            max-width: 75%;
            padding: 0.75rem 1rem;
            border-radius: var(--radius-md);
            font-size: 0.82rem;
            line-height: 1.4;
            text-align: start;
          }
          .chat-bubble.user {
            background-color: var(--border-subtle);
            color: var(--text-main);
            align-self: flex-start;
          }
          .chat-bubble.support {
            background-color: rgba(5, 150, 105, 0.08);
            color: var(--text-main);
            border: 1px solid rgba(5, 150, 105, 0.15);
            align-self: flex-end;
          }
          .chat-bubble-meta {
            font-size: 0.65rem;
            color: var(--text-muted);
            margin-top: 0.25rem;
            display: block;
            text-align: end;
          }
        ` }} />

        <div className="sec-header" style={{ marginBottom: '2rem', textAlign: 'start', maxWidth: 'none', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <h2>{lang === 'ar' ? 'تذاكر الدعم والمساعدة' : 'Support Tickets'}</h2>
            <p>{lang === 'ar' ? 'افتح تذكرة دعم فني جديدة أو تابع التذاكر المفتوحة لمساعدتك 24/7.' : 'Submit a new support inquiry or check open tickets. We respond 24/7.'}</p>
          </div>
          <div>
            <button className="btn btn-secondary" onClick={() => setPage('dashboard')}>
              <i className={`bi ${lang === 'ar' ? 'bi-arrow-right' : 'bi-arrow-left'}`} style={{ marginInlineEnd: '0.5rem' }}></i>
              {lang === 'ar' ? 'العودة للوحة التحكم' : 'Back to Dashboard'}
            </button>
          </div>
        </div>

        <div className="dash-actions-row">
          <button
            className={`dash-btn-tab ${activeView === 'list' ? 'active-dark' : ''}`}
            onClick={() => { setActiveView('list'); setSelectedTicketId(null); }}
          >
            <i className="bi bi-chat-square-text-fill"></i>
            {lang === 'ar' ? 'قائمة التذاكر' : 'Tickets List'}
          </button>
          <button
            className={`dash-btn-tab ${activeView === 'create' ? 'active-dark' : ''}`}
            onClick={() => setActiveView('create')}
          >
            <i className="bi bi-plus-circle-fill"></i>
            {lang === 'ar' ? 'فتح تذكرة جديدة' : 'Open New Ticket'}
          </button>
        </div>

        <div className="ticket-layout" style={{ marginTop: '1rem' }}>
          {/* Left list of tickets */}
          <div className="ticket-list-panel">
            <h4 style={{ fontSize: '0.85rem', fontWeight: 800, color: 'var(--text-muted)', marginBottom: '0.5rem' }}>
              {lang === 'ar' ? 'تذاكرك النشطة' : 'YOUR ACTIVE TICKETS'}
            </h4>
            {ticketsList.map(t => (
              <div
                key={t.id}
                className={`ticket-item-row ${selectedTicketId === t.id ? 'active' : ''}`}
                onClick={() => { setSelectedTicketId(t.id); setActiveView('list'); }}
              >
                <h5>#{t.id} - {t.subject}</h5>
                <div className="ticket-item-meta">
                  <span>{t.date}</span>
                  <span className={t.status === 'Open' || t.status === 'مفتوح' ? 'ticket-status-open' : 'ticket-status-replied'}>
                    {t.status}
                  </span>
                </div>
              </div>
            ))}
          </div>

          {/* Right chat panel or form creation */}
          <div className="chat-room-panel">
            {activeView === 'list' && selectedTicket && (
              <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
                <div style={{ borderBottom: '1px solid var(--border-subtle)', paddingBottom: '1rem', marginBottom: '1rem', textAlign: 'start' }}>
                  <h4 style={{ fontSize: '1.05rem', fontWeight: 800 }}>#{selectedTicket.id} - {selectedTicket.subject}</h4>
                  <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                    {lang === 'ar' ? 'القسم: ' : 'Category: '} <strong>{selectedTicket.category}</strong>
                  </span>
                </div>

                <div className="chat-bubbles-container">
                  {selectedTicket.replies.map((rep, idx) => (
                    <div key={idx} className={`chat-bubble ${rep.sender}`}>
                      <div>{rep.text}</div>
                      <span className="chat-bubble-meta">{rep.date}</span>
                    </div>
                  ))}
                </div>

                {/* Quick reply bar */}
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    const replyInput = (e.target as HTMLFormElement).elements.namedItem('replyText') as HTMLInputElement;
                    if (!replyInput.value) return;

                    const newReplyText = replyInput.value;
                    replyInput.value = '';

                    // Add reply to state
                    setTicketsList(currentList =>
                      currentList.map(t => {
                        if (t.id === selectedTicket.id) {
                          return {
                            ...t,
                            status: lang === 'ar' ? 'مفتوح' : 'Open',
                            replies: [
                              ...t.replies,
                              { sender: 'user', text: newReplyText, date: 'Just now' }
                            ]
                          };
                        }
                        return t;
                      })
                    );

                    // Mock support reply after 3 seconds
                    setTimeout(() => {
                      setTicketsList(currentList =>
                        currentList.map(t => {
                          if (t.id === selectedTicket.id) {
                            return {
                              ...t,
                              status: lang === 'ar' ? 'تم الرد' : 'Answered',
                              replies: [
                                ...t.replies,
                                { sender: 'support', text: lang === 'ar' ? 'تم تحويل استفسارك إلى الفريق الفني وسوف يتم مراجعته بدقة في أقرب وقت.' : 'We have forwarded your update to our technical team for immediate processing.', date: 'Just now' }
                              ]
                            };
                          }
                          return t;
                        })
                      );
                    }, 3000);
                  }}
                  style={{ display: 'flex', gap: '0.5rem' }}
                >
                  <input
                    type="text"
                    name="replyText"
                    className="form-input"
                    placeholder={lang === 'ar' ? 'اكتب ردك هنا...' : 'Write your reply message here...'}
                    required
                  />
                  <button type="submit" className="btn btn-primary" style={{ padding: '0.5rem 1.25rem' }}>
                    {lang === 'ar' ? 'رد' : 'Reply'}
                  </button>
                </form>
              </div>
            )}

            {activeView === 'list' && !selectedTicket && (
              <div style={{ margin: 'auto', textAlign: 'center', color: 'var(--text-muted)' }}>
                <i className="bi bi-chat-square-dots-fill" style={{ fontSize: '3rem', color: 'var(--border-subtle)', display: 'block', marginBottom: '1rem' }}></i>
                {lang === 'ar' ? 'الرجاء اختيار تذكرة لمشاهدة تفاصيلها والرد عليها.' : 'Please select a ticket from the left panel to view and reply.'}
              </div>
            )}

            {activeView === 'create' && (
              <div>
                <h3 style={{ textAlign: 'start' }}>{lang === 'ar' ? 'إنشاء تذكرة دعم فني جديدة' : 'Open a New Ticket'}</h3>
                <form onSubmit={handleCreateTicket}>
                  <div className="form-group">
                    <label>{lang === 'ar' ? 'الموضوع الرئيسي' : 'SUBJECT'}</label>
                    <input
                      type="text"
                      className="form-input"
                      placeholder={lang === 'ar' ? 'مثال: خلل في طلب رقم #455129' : 'e.g. Order #455129 is delayed'}
                      value={subject}
                      onChange={(e) => setSubject(e.target.value)}
                      required
                    />
                  </div>

                  <div className="form-group" style={{ marginTop: '1rem' }}>
                    <label>{lang === 'ar' ? 'نوع المشكلة' : 'CATEGORY'}</label>
                    <select className="form-select" value={category} onChange={(e) => setCategory(e.target.value)}>
                      <option value="Payment">{lang === 'ar' ? 'مشكلة في الإيداع والشحن' : 'Billing & Payment'}</option>
                      <option value="Order">{lang === 'ar' ? 'مشكلة في سرعة أو نقص في الطلبات' : 'Order Execution / Speed Drop'}</option>
                      <option value="API">{lang === 'ar' ? 'مشكلة في ربط API المطورين' : 'API Link Integration'}</option>
                      <option value="Other">{lang === 'ar' ? 'استفسار عام' : 'General Inquiry'}</option>
                    </select>
                  </div>

                  <div className="form-group" style={{ marginTop: '1rem' }}>
                    <label>{lang === 'ar' ? 'تفاصيل رسالتك' : 'DETAILED MESSAGE'}</label>
                    <textarea
                      className="form-input"
                      style={{ height: '140px', resize: 'none' }}
                      placeholder={lang === 'ar' ? 'اشرح بالتفصيل المشكلة أو رقم الطلب...' : 'Explain the issue in detail, including order numbers if applicable...'}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      required
                    ></textarea>
                  </div>

                  <button type="submit" className="btn btn-primary" style={{ width: '100%', marginTop: '1.5rem' }}>
                    {lang === 'ar' ? 'إرسال التذكرة الفني' : 'Submit Ticket Request'}
                  </button>
                </form>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
