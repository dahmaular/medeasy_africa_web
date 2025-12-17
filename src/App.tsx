import { useState, useEffect } from 'react';
import { Navigation } from './components/Navigation';
import { Footer } from './components/Footer';
import { Home } from './pages/Home';
import { About } from './pages/About';
import { Services } from './pages/Services';
import { Team } from './pages/Team';
import { Pricing } from './pages/Pricing';
import { Contact } from './pages/Contact';
import { RequestService } from './pages/RequestService';
import { News } from './pages/News';
import { ProviderSignup } from './pages/ProviderSignup';

function App() {
  const [currentPage, setCurrentPage] = useState('home');
  const [isTransitioning, setIsTransitioning] = useState(false);

  const handleNavigate = (page: string) => {
    setIsTransitioning(true);
    setTimeout(() => {
      setCurrentPage(page);
      window.scrollTo({ top: 0, behavior: 'smooth' });
      setIsTransitioning(false);
    }, 300);
  };

  useEffect(() => {
    document.title = `MedEasy Africa - ${
      currentPage.charAt(0).toUpperCase() + currentPage.slice(1)
    }`;
  }, [currentPage]);

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <Home onNavigate={handleNavigate} />;
      case 'about':
        return <About onNavigate={handleNavigate} />;
      case 'services':
        return <Services onNavigate={handleNavigate} />;
      case 'team':
        return <Team />;
      case 'pricing':
        return <Pricing onNavigate={handleNavigate} />;
      case 'contact':
        return <Contact />;
      case 'request':
        return <RequestService onNavigate={handleNavigate} />;
      case 'news':
        return <News />;
      case 'provider-signup':
        return <ProviderSignup />;
      default:
        return <Home onNavigate={handleNavigate} />;
    }
  };

  return (
    <div className="min-h-screen bg-background-page dark:bg-gray-950">
      <Navigation currentPage={currentPage} onNavigate={handleNavigate} />
      <div
        className={`transition-all duration-slow ${
          isTransitioning ? 'opacity-0 scale-95 blur-sm' : 'opacity-100 scale-100 blur-0'
        }`}
      >
        {renderPage()}
      </div>
      <Footer onNavigate={handleNavigate} />
    </div>
  );
}

export default App;
