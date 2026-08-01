import { useState, useEffect } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './components/Home';
import ServicesDetail from './components/ServicesDetail';
import Resellers from './components/Resellers';
import ApiDocs from './components/apiDocs';
import Blog from './components/Blog';
import FAQsDetail from './components/FAQsDetail';
import Contact from './components/Contact';
import Dashboard from './components/Dashboard';
import SupportTickets from './components/SupportTickets';
import { Page, Lang } from './types';

export default function App() {
  const [lang, setLang] = useState<Lang>('ar');
  const [page, setPage] = useState<Page>('home');

  // Handle document direction and language code based on lang state
  useEffect(() => {
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = lang;
  }, [lang]);

  // Scroll to top when changing pages
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [page]);

  const toggleLang = () => {
    setLang((prev) => (prev === 'ar' ? 'en' : 'ar'));
  };

  const renderPage = () => {
    switch (page) {
      case 'home':
        return <Home lang={lang} setPage={setPage} />;
      case 'services':
        return <ServicesDetail lang={lang} setPage={setPage} />;
      case 'resellers':
        return <Resellers lang={lang} setPage={setPage} />;
      case 'api':
        return <ApiDocs lang={lang} />;
      case 'blog':
        return <Blog lang={lang} />;
      case 'faq':
        return <FAQsDetail lang={lang} />;
      case 'contact':
        return <Contact lang={lang} />;
      case 'dashboard':
        return <Dashboard lang={lang} setPage={setPage} />;
      case 'support':
        return <SupportTickets lang={lang} setPage={setPage} />;
      default:
        return <Home lang={lang} setPage={setPage} />;
    }
  };

  return (
    <>
      {page !== 'dashboard' && <Header lang={lang} page={page} setPage={setPage} toggleLang={toggleLang} />}
      <main>{renderPage()}</main>
      {page !== 'dashboard' && <Footer lang={lang} setPage={setPage} />}
    </>
  );
}
