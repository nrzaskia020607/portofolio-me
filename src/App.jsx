import { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Portfolio from './components/Portfolio';
import Contact from './components/Contact';

const sectionIds = ['home', 'about', 'portfolio', 'contact'];

export default function App() {
  const [activeSection, setActiveSection] = useState('home');
  const [portfolioTab, setPortfolioTab] = useState('projects');

  useEffect(() => {
    const handleScroll = () => {
      const scrollMarker = window.scrollY + window.innerHeight * 0.35;
      let current = 'home';

      for (const id of sectionIds) {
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

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleNavigatePortfolio = (tabKey) => {
    setPortfolioTab(tabKey);
    scrollToSection('portfolio');
  };

  return (
    <div className="min-h-screen w-full overflow-x-clip">
      <Navbar activeSection={activeSection} onNavigate={scrollToSection} />
      <main>
        <Hero onScrollNext={() => scrollToSection('about')} />
        <About onNavigatePortfolio={handleNavigatePortfolio} />
        <Portfolio activeTab={portfolioTab} setActiveTab={setPortfolioTab} />
        <Contact />
      </main>
    </div>
  );
}
