import { useState, useEffect } from 'react';
import { ArrowRight, CheckCircle, HelpCircle, Briefcase, FileText, ChevronRight } from 'lucide-react';
import { SERVICES_DATA } from '../../data/mockData';
import { ServiceItem } from '../../types';

interface ServicesSectionProps {
  setTab: (tab: string) => void;
  setSelectedService: (serviceName: string) => void;
  searchServiceId?: string;
  setSearchServiceId?: (id: string) => void;
}

export default function ServicesSection({ setTab, setSelectedService, searchServiceId, setSearchServiceId }: ServicesSectionProps) {
  // Local state to keep track of active category and item
  const [activeCategoryId, setActiveCategoryId] = useState(SERVICES_DATA[0].id);
  const [activeItemId, setActiveItemId] = useState(SERVICES_DATA[0].items[0].id);

  // Automatically activate category and subitem when navigated from global search
  useEffect(() => {
    if (searchServiceId) {
      const category = SERVICES_DATA.find((cat) =>
        cat.items.some((item) => item.id === searchServiceId)
      );
      if (category) {
        setActiveCategoryId(category.id);
        setActiveItemId(searchServiceId);
        setSearchServiceId?.('');
      }
    }
  }, [searchServiceId, setSearchServiceId]);

  const activeCategory = SERVICES_DATA.find((c) => c.id === activeCategoryId) || SERVICES_DATA[0];
  const activeService: ServiceItem = activeCategory.items.find((i) => i.id === activeItemId) || activeCategory.items[0];

  const handleServiceSelect = (catId: string, itemId: string) => {
    setActiveCategoryId(catId);
    setActiveItemId(itemId);
  };

  const handleRequestQuote = (title: string) => {
    setSelectedService(title);
    setTab('quote');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <section className="bg-[#F8FAFC] pt-28 pb-20 min-h-screen text-[#0B132B] relative">
      <div className="absolute top-0 right-0 w-[500px] h-[500px] rounded-full bg-[#00B4D8]/3 blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 space-y-12">
        {/* Page Header */}
        <div className="text-left space-y-4">
          <span className="font-mono text-xs text-[#00B4D8] font-bold tracking-widest uppercase">
            Catálogo Industrial
          </span>
          <h1 className="font-sans font-bold text-3xl sm:text-5xl text-[#0B132B] tracking-tight leading-none">
            Nossos Serviços Profissionais
          </h1>
          <p className="font-sans text-sm sm:text-base text-[#1C2541]/70 max-w-3xl">
            Soluções corporativas completas ajustadas à legislação em vigor (AGT), prontas para elevar a sofisticação da sua empresa ou as suas necessidades particulares.
          </p>
        </div>

        {/* Master Sidebar + Content Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-10">
          {/* 1. Sidebar Column (Span 1) */}
          <aside className="lg:col-span-1 space-y-6">
            <h3 className="font-mono text-xs font-bold text-[#00B4D8] uppercase tracking-wider pl-1">
              CATEGORIAS
            </h3>
            
            <div className="space-y-4">
              {SERVICES_DATA.map((cat) => (
                <div key={cat.id} className="space-y-2">
                  <div className="text-[11px] font-bold font-mono tracking-wider text-[#1C2541]/40 uppercase mt-2">
                    {cat.title}
                  </div>
                  <div className="space-y-1 pl-1.5 border-l border-[#E2E8F0]">
                    {cat.items.map((subItem) => {
                      const isSelected = activeItemId === subItem.id;
                      return (
                        <button
                          key={subItem.id}
                          onClick={() => handleServiceSelect(cat.id, subItem.id)}
                          className={`w-full text-left font-sans text-xs sm:text-sm py-2 px-3 rounded-lg transition-all flex items-center justify-between cursor-pointer ${
                            isSelected
                              ? 'bg-[#0B132B] text-white font-bold shadow-sm'
                              : 'text-[#1C2541]/80 hover:text-[#0B132B] hover:bg-white border border-transparent hover:border-[#E2E8F0]'
                          }`}
                        >
                          <span className="truncate">{subItem.title}</span>
                          <ChevronRight className={`w-3.5 h-3.5 shrink-0 ${isSelected ? 'text-white' : 'text-[#1C2541]/30'}`} />
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          </aside>

          {/* 2. Content Column (Span 3) */}
          <main className="lg:col-span-3 bg-white border border-[#E2E8F0] rounded-3xl p-6 sm:p-10 space-y-10 shadow-sm relative overflow-hidden">
            {/* Visual glow overlay inside card */}
            <div className="absolute top-0 right-0 w-64 h-64 rounded-full bg-[#00B4D8]/2 blur-[50px] pointer-events-none" />

            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 border-b border-[#E2E8F0] pb-6">
              <div>
                <span className="font-mono text-[9px] text-[#00B4D8] uppercase tracking-widest font-bold">
                  Serviços Recomendados
                </span>
                <h2 className="font-sans font-bold text-2xl sm:text-3xl text-[#0B132B] tracking-tight mt-1">
                  {activeService.title}
                </h2>
              </div>
              <button
                onClick={() => handleRequestQuote(activeService.title)}
                className="px-6 py-3 rounded-full bg-[#00B4D8]/10 border border-[#00B4D8]/30 hover:bg-[#00B4D8] hover:text-white text-[#00B4D8] font-bold text-xs transition-all flex items-center gap-2 cursor-pointer shadow-sm group shrink-0"
              >
                Solicitar Orçamento
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>

            {/* Split layout in service description */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* Core description text & Benefits list */}
              <div className="space-y-6">
                <div className="space-y-3">
                  <h4 className="font-mono text-xs font-bold text-[#00B4D8] uppercase tracking-wider flex items-center gap-1.5">
                    <FileText className="w-4 h-4" />
                    Descrição do Serviço
                  </h4>
                  <p className="font-sans text-sm text-[#1C2541]/80 leading-relaxed font-light">
                    {activeService.description}
                  </p>
                </div>

                <div className="space-y-3.5">
                  <h4 className="font-mono text-xs font-bold text-[#00B4D8] uppercase tracking-wider flex items-center gap-1.5">
                    <CheckCircle className="w-4 h-4" />
                    Principais Benefícios
                  </h4>
                  <ul className="space-y-2.5 font-sans text-xs sm:text-sm">
                    {activeService.benefits.map((benefit, idx) => (
                      <li key={idx} className="flex items-start gap-2.5">
                        <CheckCircle className="w-4 h-4 text-[#00B4D8] shrink-0 mt-0.5" />
                        <span className="text-[#1C2541]/90 leading-normal">{benefit}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Sample Gallery & Applications list */}
              <div className="space-y-6">
                <div className="space-y-3">
                  <h4 className="font-mono text-xs font-bold text-[#00B4D8] uppercase tracking-wider flex items-center gap-1.5">
                    <Briefcase className="w-4 h-4" />
                    Áreas de Aplicação Recomendadas
                  </h4>
                  <div className="flex flex-wrap gap-2 pt-1">
                    {activeService.applications.map((app, idx) => (
                      <span key={idx} className="px-3 py-1.5 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] text-[#1C2541]/80 text-[11px] font-sans">
                        {app}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Micro Gallery */}
                <div className="space-y-3">
                  <h4 className="font-mono text-xs font-bold text-slate-400 uppercase tracking-widest leading-none pt-2">
                    REPRESENTAÇÃO VISUAL DA AMOSTRA
                  </h4>
                  <div className="rounded-2xl overflow-hidden shadow-sm border border-[#E2E8F0] aspect-[16/9] relative group bg-[#111]">
                    <img
                      src={activeService.image}
                      alt={activeService.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 to-transparent p-4 opacity-0 group-hover:opacity-100 transition-opacity">
                      <span className="text-[10px] font-mono text-[#00B4D8] uppercase tracking-widest block font-bold">
                        Visiomark Premium Print
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </main>
        </div>
      </div>
    </section>
  );
}
