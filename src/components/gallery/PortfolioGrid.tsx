import { useState } from 'react';
import { Layers, Eye, Calendar, User, Search, X, ChevronRight, Info } from 'lucide-react';
import { PORTFOLIO_DATA } from '../../data/mockData';
import { PortfolioItem } from '../../types';

export default function PortfolioGrid() {
  const [selectedCategory, setSelectedCategory] = useState<'all' | 'branding' | 'impressao' | 'personalizacao' | 'publicidade' | 'tecnologia'>('all');
  const [lightboxItem, setLightboxItem] = useState<PortfolioItem | null>(null);

  const filters = [
    { id: 'all', label: 'Todos' },
    { id: 'branding', label: 'Branding' },
    { id: 'impressao', label: 'Impressão' },
    { id: 'personalizacao', label: 'Personalização' },
    { id: 'publicidade', label: 'Publicidade / Sinalização' },
  ];

  // Map low-level mock categories to user's main visual filters
  const filteredItems = PORTFOLIO_DATA.filter((item) => {
    if (selectedCategory === 'all') return true;
    if (selectedCategory === 'branding') return item.category === 'branding';
    if (selectedCategory === 'impressao') return item.category === 'lonas' || item.category === 'convites';
    if (selectedCategory === 'personalizacao') return item.category === 'tshirts' || item.category === 'canecas' || item.category === 'bones';
    if (selectedCategory === 'publicidade') return item.category === 'acrilicos' || item.category === 'viaturas';
    return false;
  });

  return (
    <section className="bg-[#F8FAFC] pt-28 pb-20 min-h-screen text-[#0B132B] relative">
      <div className="absolute top-1/2 left-0 w-[400px] h-[400px] rounded-full bg-[#00B4D8]/3 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 space-y-12">
        {/* Page title */}
        <div className="text-left space-y-4 max-w-2xl border-b border-[#E2E8F0] pb-8">
          <span className="font-mono text-xs text-[#00B4D8] font-bold tracking-widest uppercase">
            Vitrine Visiomark
          </span>
          <h1 className="font-sans font-bold text-3xl sm:text-5xl text-[#0B132B] tracking-tight leading-none">
            Portfólio & Amostras de Obras
          </h1>
          <p className="font-sans text-sm sm:text-base text-[#1C2541]/70">
            Conheça alguns dos trabalhos realizados com extremo profissionalismo gráfico para marcas estatais, corporações financeiras e particulares no Huambo e todo Angola.
          </p>
        </div>

        {/* Dynamic categories selector tabs */}
        <div className="flex flex-wrap gap-2 pt-1">
          {filters.map((f) => (
            <button
              key={f.id}
              onClick={() => setSelectedCategory(f.id as any)}
              className={`px-5 py-2 rounded-lg font-sans text-xs sm:text-sm font-semibold transition-all duration-200 cursor-pointer ${
                selectedCategory === f.id
                  ? 'bg-[#0B132B] text-white font-bold shadow-sm'
                  : 'bg-white border border-[#E2E8F0] text-[#1C2541]/80 hover:text-[#0B132B] hover:bg-[#F8FAFC]'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>

        {/* Portfolio Grid Layout */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredItems.map((item) => (
            <div
              key={item.id}
              onClick={() => setLightboxItem(item)}
              className="group rounded-2xl overflow-hidden bg-white border border-[#E2E8F0] hover:border-[#00B4D8]/40 transition-all duration-300 shadow-sm hover:shadow-md relative cursor-pointer"
            >
              {/* Image box */}
              <div className="aspect-[4/3] bg-[#000] relative overflow-hidden">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-104 transition-transform duration-500 ease-out grayscale-15 group-hover:grayscale-0"
                  referrerPolicy="no-referrer"
                />
                
                {/* Visual hover glass overlay with action eye icon */}
                <div className="absolute inset-0 bg-[#0B132B]/30 backdrop-blur-xs opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <div className="w-12 h-12 rounded-full bg-[#00B4D8] text-white flex items-center justify-center shadow-lg transform translate-y-2 group-hover:translate-y-0 transition-all duration-300">
                    <Eye className="w-5 h-5" />
                  </div>
                </div>
              </div>

              {/* Text metadata footer in card */}
              <div className="p-4 text-left font-sans space-y-1">
                <span className="text-[9px] uppercase font-mono tracking-widest text-[#00B4D8] font-bold">
                  {item.category}
                </span>
                <h3 className="text-sm font-bold text-[#0B132B] group-hover:text-[#00B4D8] truncate tracking-tight transition-colors">
                  {item.title}
                </h3>
                <div className="flex justify-between items-center text-[10px] text-slate-400 pt-1.5 border-t border-[#E2E8F0] mt-1.5">
                  <span className="truncate">{item.client}</span>
                  <span>{item.year}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Professional Fullscreen Lightbox Overlay */}
      {lightboxItem && (
        <div className="fixed inset-0 bg-[#0B132B]/80 backdrop-blur-sm z-50 flex items-center justify-center p-4 sm:p-6 animate-fade-in" id="lightbox-overlay">
          <div className="bg-white border border-[#E2E8F0] rounded-3xl max-w-4xl w-full max-h-[90vh] overflow-y-auto p-5 sm:p-8 space-y-6 shadow-2xl relative text-left text-[#0B132B]">
            
            {/* Close Button */}
            <button
              onClick={() => setLightboxItem(null)}
              className="absolute top-5 right-5 p-2 rounded-full hover:bg-slate-100 transition-colors text-[#0B132B] z-10 cursor-pointer"
              aria-label="Close Lightbox"
              id="lightbox-close"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Split Grid for Lightbox layout */}
            <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 items-start pt-4">
              {/* Media element (Spans 3) */}
              <div className="lg:col-span-3 rounded-2xl overflow-hidden border border-[#E2E8F0] aspect-[4/3] bg-black shadow-sm">
                <img
                  src={lightboxItem.image}
                  alt={lightboxItem.title}
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>

              {/* Metadata content description details (Spans 2) */}
              <div className="lg:col-span-2 space-y-6 font-sans">
                <div className="space-y-2">
                  <span className="text-xs uppercase font-mono text-[#00B4D8] tracking-widest font-bold">
                    Divisão de Obras Realizadas
                  </span>
                  <h2 className="text-xl sm:text-2xl font-bold text-[#0B132B] tracking-tight leading-tight">
                    {lightboxItem.title}
                  </h2>
                </div>

                <div className="space-y-4 border-t border-b border-[#E2E8F0] py-5">
                  <div className="flex items-center gap-3 text-xs sm:text-sm text-[#1C2541]/70">
                    <User className="w-4 h-4 text-[#00B4D8] shrink-0" />
                    <span>Beneficiário: <strong className="text-[#0B132B]">{lightboxItem.client}</strong></span>
                  </div>

                  <div className="flex items-center gap-3 text-xs sm:text-sm text-[#1C2541]/70">
                    <Calendar className="w-4 h-4 text-[#00B4D8] shrink-0" />
                    <span>Ano de Conclusão: <strong className="text-[#0B132B]">{lightboxItem.year}</strong></span>
                  </div>

                  <div className="flex items-center gap-3 text-xs sm:text-sm text-[#1C2541]/70">
                    <Layers className="w-4 h-4 text-[#00B4D8] shrink-0" />
                    <span>Categoria: <strong className="text-[#0B132B] uppercase font-mono text-xs">{lightboxItem.category}</strong></span>
                  </div>
                </div>

                <div className="space-y-3 font-light text-xs sm:text-sm text-[#1C2541]/80">
                  <h4 className="font-semibold text-[#0B132B] uppercase text-xs tracking-wider flex items-center gap-1">
                    <Info className="w-3.5 h-3.5 text-[#00B4D8]" />
                    Resumo do Projecto
                  </h4>
                  <p className="leading-relaxed">
                    {lightboxItem.description}
                  </p>
                </div>

                <div className="pt-2">
                  <button
                    onClick={() => setLightboxItem(null)}
                    className="w-full text-center py-2.5 rounded-lg border border-[#E2E8F0] hover:border-[#00B4D8]/40 text-xs font-semibold hover:bg-[#F8FAFC] text-[#0B132B] cursor-pointer transition-colors"
                  >
                    Voltar para a Vitrine
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
