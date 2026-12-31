import React, { useCallback, useEffect, useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ImpactStrip from './components/ImpactStrip';
import About from './components/About';
import Experience from './components/Experience';
import Services from './components/Services';
import Portfolio from './components/Portfolio';
import Credentials from './components/Credentials';
import Contact from './components/Contact';
import Footer from './components/Footer';
import ServiceModal from './components/ServiceModal';
import WhatsAppFloat from './components/WhatsAppFloat';
import './styles/luxury.css';

const SECTION_IDS = ['about', 'experience', 'services', 'portfolio', 'credentials', 'contact'];

export default function App() {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeSection, setActiveSection] = useState('about');
  const [modalData, setModalData] = useState(null);
  const [preselectedService, setPreselectedService] = useState('');

  // Scroll progress bar & active navigation section tracking
  useEffect(() => {
    const handleScroll = () => {
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? Math.min(100, (window.scrollY / docHeight) * 100) : 0;
      setScrollProgress(pct);

      const scrollMarker = window.scrollY + 180;
      let current = 'about';
      for (const id of SECTION_IDS) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= scrollMarker) {
          current = id;
        }
      }
      setActiveSection(current);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Smooth scroll-triggered reveal animations
  useEffect(() => {
    const elements = document.querySelectorAll('.reveal');
    if (typeof IntersectionObserver === 'undefined') {
      elements.forEach((el) => el.classList.add('is-visible'));
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const handleInquire = useCallback((serviceLabel) => {
    setPreselectedService(serviceLabel);
    const contactEl = document.getElementById('contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const handleClearPreselected = useCallback(() => {
    setPreselectedService('');
  }, []);

  return (
    <div className="app-shell">
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <div
        className="scroll-progress"
        style={{ width: `${scrollProgress}%` }}
        aria-hidden="true"
      />

      <Navbar activeSection={activeSection} />

      <main id="main-content">
        <Hero />
        <ImpactStrip />
        <About />
        <Experience />
        <Services onOpenModal={setModalData} onInquire={handleInquire} />
        <Portfolio onOpenModal={setModalData} onInquire={handleInquire} />
        <Credentials />
        <Contact
          preselectedService={preselectedService}
          onClearPreselected={handleClearPreselected}
        />
      </main>

      <Footer />
      <WhatsAppFloat />

      <ServiceModal
        data={modalData}
        onClose={() => setModalData(null)}
        onInquire={handleInquire}
      />
    </div>
  );
}
