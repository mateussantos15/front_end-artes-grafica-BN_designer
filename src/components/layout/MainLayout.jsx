import { Outlet } from 'react-router-dom';
import AnnouncementBar from './AnnouncementBar';
import Header from './Header';
import Navbar from './Navbar';
import NewsletterSection from './NewsletterSection';
import Footer from './Footer';

export default function MainLayout() {
  return (
    <>
      <a href="#conteudo" className="skip-link">Ir para o conteúdo</a>
      <AnnouncementBar />
      <Header />
      <Navbar />
      <main id="conteudo" className="main"><Outlet /></main>
      <NewsletterSection />
      <Footer />
    </>
  );
}
