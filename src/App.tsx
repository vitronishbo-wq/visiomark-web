import { useState, useEffect } from 'react';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import Hero from './components/marketing/Hero';
import Specs from './components/marketing/Specs';
import Process from './components/marketing/Process';
import TechDivision from './components/marketing/TechDivision';
import Testimonials from './components/marketing/Testimonials';
import ServicesSection from './components/gallery/ServicesSection';
import ProductsCatalog from './components/catalog/ProductsCatalog';
import PortfolioGrid from './components/gallery/PortfolioGrid';
import AboutSection from './components/marketing/AboutSection';
import ContactForm from './components/forms/ContactForm';
import QuoteWizard from './components/forms/QuoteWizard';
import SearchModal from './components/layout/SearchModal';
import Audiovisuais from './components/gallery/Audiovisuais';
import WhatsAppWidget from './components/layout/WhatsAppWidget';

export default function App() {
  const [currentTab, setCurrentTab] = useState<string>('home');
  const [preselectedService, setPreselectedService] = useState<string>('');
  const [preselectedProduct, setPreselectedProduct] = useState<string>('');
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    const saved = localStorage.getItem('theme');
    return saved === 'dark' ? 'dark' : 'light';
  });
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchServiceId, setSearchServiceId] = useState('');
  const [searchProductId, setSearchProductId] = useState('');

  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  };

  const renderContent = () => {
    switch (currentTab) {
      case 'home':
        return (
          <>
            <Hero setTab={setCurrentTab} />
            <Specs />
            <Process />
            <TechDivision setTab={setCurrentTab} />
            <Testimonials />
          </>
        );
      case 'services':
        return (
          <ServicesSection
            setTab={setCurrentTab}
            searchServiceId={searchServiceId}
            setSearchServiceId={setSearchServiceId}
            setSelectedService={(service) => {
              setPreselectedService(service);
              setPreselectedProduct('');
            }}
          />
        );
      case 'products':
        return (
          <ProductsCatalog
            setTab={setCurrentTab}
            searchProductId={searchProductId}
            setSearchProductId={setSearchProductId}
            setSelectedProduct={(prod) => {
              setPreselectedProduct(prod);
              setPreselectedService('');
            }}
          />
        );
      case 'portfolio':
        return <PortfolioGrid />;
      case 'audiovisuals':
        return <Audiovisuais />;
      case 'about':
        return <AboutSection />;
      case 'contact':
        return <ContactForm />;
      case 'quote':
        return (
          <QuoteWizard
            preselectedService={preselectedService}
            preselectedProduct={preselectedProduct}
          />
        );
      default:
        return <Hero setTab={setCurrentTab} />;
    }
  };

  // Listen for global keyboard shortcut Command/Ctrl + K or "/" to open search
  useEffect(() => {
    const handleGlobalKeyDown = (e: KeyboardEvent) => {
      if (
        ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') ||
        (e.key === '/' && document.activeElement?.tagName !== 'INPUT' && document.activeElement?.tagName !== 'TEXTAREA')
      ) {
        e.preventDefault();
        setIsSearchOpen(true);
      }
    };
    window.addEventListener('keydown', handleGlobalKeyDown);
    return () => window.removeEventListener('keydown', handleGlobalKeyDown);
  }, []);

  return (
    <div className="min-h-screen bg-[#F8FAFC] dark:bg-[#0B132B] text-[#0B132B] dark:text-slate-100 flex flex-col justify-between selection:bg-[#00B4D8] selection:text-[#0B132B] transition-colors duration-300">
      {/* Premium Navigation Header */}
      <Navbar
        currentTab={currentTab}
        setTab={setCurrentTab}
        theme={theme}
        toggleTheme={toggleTheme}
        onOpenSearch={() => setIsSearchOpen(true)}
      />

      {/* Main Routed Page Content */}
      <main className="flex-grow">
        {renderContent()}
      </main>

      {/* Static Corporate Footer */}
      <Footer setTab={setCurrentTab} />

      {/* Global highly visible WhatsApp communication channel */}
      <WhatsAppWidget />

      {/* Global Interactive Search Modal Overlay */}
      <SearchModal
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
        onSelectService={(serviceId) => {
          setSearchServiceId(serviceId);
          setSearchProductId(''); // clear any products selection state
          setCurrentTab('services');
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        onSelectProduct={(productId) => {
          setSearchProductId(productId);
          setSearchServiceId(''); // clear any services selection state
          setCurrentTab('products');
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
      />
    </div>
  );
}
