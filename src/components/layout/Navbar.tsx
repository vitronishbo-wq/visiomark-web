import { useState, useEffect } from 'react';
import { Menu, X, ArrowRight, Layers, Sun, Moon, Search } from 'lucide-react';

interface NavbarProps {
  currentTab: string;
  setTab: (tab: string) => void;
  theme: 'light' | 'dark';
  toggleTheme: () => void;
  onOpenSearch: () => void;
}

export default function Navbar({ currentTab, setTab, theme, toggleTheme, onOpenSearch }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const menuItems = [
    { id: 'home', label: 'Início' },
    { id: 'services', label: 'Serviços' },
    { id: 'products', label: 'Produtos' },
    { id: 'portfolio', label: 'Portfólio' },
    { id: 'audiovisuals', label: 'Audiovisuais' },
    { id: 'about', label: 'Sobre Nós' },
    { id: 'contact', label: 'Contactos' },
  ];

  const handleTabChange = (tabId: string) => {
    setTab(tabId);
    setIsMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-white/80 dark:bg-[#0B132B]/85 backdrop-blur-md border-b border-[#E2E8F0] dark:border-[#1C2541] py-3 shadow-md'
          : 'bg-[#F8FAFC]/90 dark:bg-[#0B132B]/95 backdrop-blur-md border-b border-[#E2E8F0]/50 dark:border-[#1C2541]/40 py-4'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* Logo */}
        <button
          onClick={() => handleTabChange('home')}
          className="flex items-center gap-3 group cursor-pointer text-left"
          id="nav-logo"
        >
          <div className="w-10 h-10 rounded-lg bg-[#0B132B] dark:bg-[#1C2541] flex items-center justify-center shadow-md group-hover:scale-105 transition-transform">
            <Layers className="text-[#00B4D8] w-5 h-5" />
          </div>
          <div className="text-left">
            <span className="font-sans font-bold text-lg tracking-tight text-[#0B132B] dark:text-white block leading-none">
              VISIOMARK
            </span>
            <span className="font-mono text-[9px] text-[#00B4D8] uppercase tracking-widest block mt-1">
              PRO TECNOLOGIA
            </span>
          </div>
        </button>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-8">
          {menuItems.map((item) => (
            <button
              key={item.id}
              onClick={() => handleTabChange(item.id)}
              className={`font-sans text-sm font-medium transition-all duration-200 cursor-pointer relative py-2 ${
                currentTab === item.id
                  ? 'text-[#0B132B] dark:text-[#00B4D8] font-bold'
                  : 'text-[#1C2541]/70 dark:text-slate-300/80 hover:text-[#0B132B] dark:hover:text-white'
              }`}
            >
              {item.label}
              {currentTab === item.id && (
                <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#00B4D8] rounded-full" />
              )}
            </button>
          ))}
        </nav>

        {/* Desktop Actions: Theme switch and elegant CTA */}
        <div className="hidden md:flex items-center gap-4">
          <button
            onClick={onOpenSearch}
            className="p-2.5 rounded-full bg-slate-100 dark:bg-[#1C2541] text-[#0B132B] dark:text-slate-200 border border-slate-200 dark:border-slate-800 hover:border-[#00B4D8]/50 dark:hover:border-[#00B4D8]/50 transition-all duration-300 cursor-pointer shadow-sm hover:shadow-md"
            aria-label="Pesquisa de Catálogo"
            title="Pesquisar Catálogo (F)"
            id="nav-search-desktop"
          >
            <Search className="w-4 h-4 text-[#0B132B] dark:text-slate-200" />
          </button>

          <button
            onClick={toggleTheme}
            className="p-2.5 rounded-full bg-slate-100 dark:bg-[#1C2541] text-[#0B132B] dark:text-slate-200 border border-slate-200 dark:border-slate-800 hover:border-[#00B4D8]/50 dark:hover:border-[#00B4D8]/50 transition-all duration-300 cursor-pointer shadow-sm hover:shadow-md"
            aria-label="Alternar Tema"
            title={theme === 'light' ? 'Mudar para Tema Escuro' : 'Mudar para Tema Claro'}
          >
            {theme === 'light' ? <Moon className="w-4 h-4 text-[#0B132B]" /> : <Sun className="w-4 h-4 text-[#00B4D8]" />}
          </button>

          <button
            onClick={() => handleTabChange('quote')}
            className={`font-sans text-xs font-bold px-6 py-2.5 rounded-full bg-[#0B132B] dark:bg-white text-white dark:text-[#0B132B] hover:bg-[#1C2541] dark:hover:bg-slate-100 transition-all duration-300 shadow-sm flex items-center gap-2 cursor-pointer uppercase tracking-widest ${
              currentTab === 'quote' ? 'ring-2 ring-[#00B4D8]/50' : ''
            }`}
            id="nav-cta-desktop"
          >
            PEDIR ORÇAMENTO
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Mobile Action Controls */}
        <div className="flex items-center gap-2 md:hidden">
          {/* Mobile Search Toggle */}
          <button
            onClick={onOpenSearch}
            className="p-2 rounded-full bg-slate-100 dark:bg-[#1C2541] text-[#0B132B] dark:text-slate-200 border border-slate-200 dark:border-slate-800 cursor-pointer shadow-sm"
            aria-label="Pesquisa de Catálogo"
            id="nav-search-mobile"
          >
            <Search className="w-4.5 h-4.5 text-[#0B132B] dark:text-slate-200" />
          </button>

          {/* Mobile Theme Toggle */}
          <button
            onClick={toggleTheme}
            className="p-2 rounded-full bg-slate-100 dark:bg-[#1C2541] text-[#0B132B] dark:text-slate-200 border border-slate-200 dark:border-slate-800 cursor-pointer shadow-sm"
            aria-label="Alternar Tema"
          >
            {theme === 'light' ? <Moon className="w-4.5 h-4.5 text-[#0B132B]" /> : <Sun className="w-4.5 h-4.5 text-[#00B4D8]" />}
          </button>

          {/* Mobile menu trigger */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="p-2 text-[#0B132B] dark:text-slate-200 hover:text-[#00B4D8] dark:hover:text-[#00B4D8] transition-colors cursor-pointer"
            aria-label="Toggle Menu"
            id="nav-mobile-hamburger"
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      {isMobileMenuOpen && (
        <div className="md:hidden fixed inset-x-0 top-[65px] bg-white/95 dark:bg-[#0B132B]/95 backdrop-blur-lg border-b border-[#E2E8F0] dark:border-[#1C2541] shadow-xl py-6 px-6 flex flex-col gap-5 z-40 animate-fade-in text-left">
          {menuItems.map((item) => (
            <button
              key={item.id}
              onClick={() => handleTabChange(item.id)}
              className={`text-left font-sans text-base font-semibold py-2 border-b border-slate-100 dark:border-slate-800 ${
                currentTab === item.id ? 'text-[#00B4D8] font-bold' : 'text-[#0B132B] dark:text-slate-200'
              }`}
            >
              {item.label}
            </button>
          ))}
          <button
            onClick={() => handleTabChange('quote')}
            className="w-full text-center font-sans text-xs font-bold py-3.5 px-4 rounded-xl bg-[#0B132B] dark:bg-white text-white dark:text-[#0B132B] hover:bg-[#1C2541] dark:hover:bg-slate-100 transition-colors flex items-center justify-center gap-2 tracking-widest uppercase"
            id="nav-cta-mobile"
          >
            PEDIR ORÇAMENTO
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      )}
    </header>
  );
}
