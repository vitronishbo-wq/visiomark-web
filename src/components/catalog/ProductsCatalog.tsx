import { useState, useEffect } from 'react';
import { Search, ShoppingBag, ArrowUpRight, Scale, ChevronRight, CheckCircle2, X } from 'lucide-react';
import { PRODUCTS_DATA } from '../../data/mockData';
import { ProductItem } from '../../types';

interface ProductsCatalogProps {
  setTab: (tab: string) => void;
  setSelectedProduct: (productName: string) => void;
  searchProductId?: string;
  setSearchProductId?: (id: string) => void;
}

export default function ProductsCatalog({ setTab, setSelectedProduct, searchProductId, setSearchProductId }: ProductsCatalogProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<'all' | 'personalizados' | 'tecnologia' | 'equipamentos' | 'escritorio'>('all');
  const [detailProduct, setDetailProduct] = useState<ProductItem | null>(null);

  // Automatically activate filter and open modal details when guided by global search
  useEffect(() => {
    if (searchProductId) {
      const match = PRODUCTS_DATA.find((p) => p.id === searchProductId);
      if (match) {
        setSelectedCategory('all');
        setSearchTerm('');
        setDetailProduct(match);
        setSearchProductId?.('');
      }
    }
  }, [searchProductId, setSearchProductId]);

  const categories = [
    { id: 'all', label: 'Todos' },
    { id: 'personalizados', label: 'Personalizados' },
    { id: 'tecnologia', label: 'Tecnologia' },
    { id: 'equipamentos', label: 'Equipamentos Gráficos' },
    { id: 'escritorio', label: 'Escritório' },
  ];

  // Filtering products
  const filteredProducts = PRODUCTS_DATA.filter((product) => {
    const matchesCategory = selectedCategory === 'all' || product.category === selectedCategory;
    const matchesSearch = product.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          product.description.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const handleRequestQuote = (product: ProductItem) => {
    setSelectedProduct(product.title);
    setDetailProduct(null);
    setTab('quote');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <section className="bg-[#F8FAFC] pt-28 pb-20 min-h-screen text-[#0B132B] relative">
      <div className="absolute top-[20%] left-[-10%] w-[500px] h-[500px] rounded-full bg-[#1C2541]/5 blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 space-y-12">
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 border-b border-[#E2E8F0] pb-8">
          <div className="space-y-4 max-w-xl text-left">
            <span className="font-mono text-xs text-[#00B4D8] font-bold tracking-widest uppercase">
              B2B & Comercialização
            </span>
            <h1 className="font-sans font-bold text-3xl sm:text-5xl text-[#0B132B] tracking-tight leading-none">
              Equipamentos & Suprimentos
            </h1>
            <p className="font-sans text-sm text-[#1C2541]/70">
              Explore o nosso catálogo corporativo de consumíveis, tecnologia e maquinarias gráficas pesadas. Totalmente preparado para evoluir para e-commerce integrado.
            </p>
          </div>

          {/* Search bar */}
          <div className="relative w-full md:w-80 font-sans">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#1C2541]/40 w-4.5 h-4.5" />
            <input
              type="text"
              placeholder="Pesquisar equipamentos..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-white border border-[#E2E8F0] rounded-xl pl-10 pr-4 py-3 text-sm focus:outline-none focus:border-[#00B4D8] focus:ring-1 focus:ring-[#00B4D8] transition-all text-[#0B132B] placeholder-[#1C2541]/40"
              id="product-search-input"
            />
          </div>
        </div>

        {/* Dynamic categories filters bar */}
        <div className="flex flex-wrap gap-2.5">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id as any)}
              className={`px-5 py-2 rounded-lg font-sans text-xs sm:text-sm font-semibold transition-all duration-200 cursor-pointer ${
                selectedCategory === cat.id
                  ? 'bg-[#0B132B] text-white font-bold shadow-sm'
                  : 'bg-white border border-[#E2E8F0] text-[#1C2541]/80 hover:text-[#0B132B] hover:bg-[#F8FAFC]'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Catalog grid */}
        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProducts.map((product) => (
              <div
                key={product.id}
                className="group p-5 rounded-3xl bg-white border border-[#E2E8F0] hover:border-[#00B4D8]/30 transition-all duration-300 flex flex-col justify-between shadow-sm hover:shadow-md relative overflow-hidden"
              >
                {/* Visual product index */}
                <span className="absolute top-4 right-4 font-mono text-[9px] text-[#00B4D8] uppercase tracking-widest bg-[#F8FAFC] border border-[#E2E8F0] px-2.5 py-1 rounded-full select-none">
                  Fase 2 (E-comm)
                </span>

                <div className="space-y-4">
                  {/* Image container */}
                  <div className="rounded-2xl overflow-hidden bg-[#F8FAFC] border border-[#E2E8F0] aspect-square relative">
                    <img
                      src={product.image}
                      alt={product.title}
                      className="w-full h-full object-cover group-hover:scale-103 transition-transform duration-500"
                      referrerPolicy="no-referrer"
                    />
                  </div>

                  {/* Header and description info */}
                  <div className="space-y-1 text-left">
                    <span className="text-[10px] uppercase tracking-widest text-[#00B4D8] font-mono font-bold">
                      {product.category}
                    </span>
                    <h3 className="text-base sm:text-lg font-bold text-[#0B132B] tracking-tight leading-snug group-hover:text-[#00B4D8] transition-colors">
                      {product.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-500 leading-normal line-clamp-2 pt-1 font-light">
                      {product.description}
                    </p>
                  </div>
                </div>

                {/* Footer and Interactive actions of B2B catalog */}
                <div className="pt-5 border-t border-[#E2E8F0] mt-6 flex gap-3 text-sans justify-between items-center">
                  <div className="text-left">
                    <span className="block text-[8px] text-slate-400 font-mono uppercase tracking-widest leading-none">
                      Qtd Mínima
                    </span>
                    <span className="block text-xs font-mono font-bold text-[#00B4D8] mt-1">
                      {product.minQuantity} {product.minQuantity === 1 ? 'unidade' : 'unidades'}
                    </span>
                  </div>

                  <div className="flex gap-2 shrink-0">
                    <button
                      onClick={() => setDetailProduct(product)}
                      className="px-3.5 py-2 rounded-lg bg-[#F8FAFC] border border-[#E2E8F0] text-slate-600 hover:text-[#0B132B] hover:bg-slate-100 text-xs font-semibold cursor-pointer transition-colors"
                    >
                      Detalhes
                    </button>
                    <button
                      onClick={() => handleRequestQuote(product)}
                      className="px-4 py-2 rounded-lg bg-[#0B132B] text-white font-bold text-xs hover:bg-[#1C2541] transition-colors cursor-pointer flex items-center gap-1 shadow-sm uppercase tracking-wider text-[10px]"
                    >
                      Cotar
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-20 bg-white rounded-3xl border border-[#E2E8F0] shadow-sm flex flex-col items-center justify-center space-y-4">
            <span className="text-[#00B4D8] font-medium">Não encontramos nenhum produto catalogado sob esses filtros.</span>
            <button
              onClick={() => {
                setSearchTerm('');
                setSelectedCategory('all');
              }}
              className="px-4 py-2 rounded-lg bg-[#0B132B] text-white text-xs font-bold hover:bg-[#1C2541] transition-all cursor-pointer"
            >
              Repor Filtros
            </button>
          </div>
        )}
      </div>

      {/* Details Modal Overlay (Popup) */}
      {detailProduct && (
        <div className="fixed inset-0 bg-[#0B132B]/80 backdrop-blur-sm z-50 flex items-center justify-center p-4 sm:p-6 animate-fade-in">
          <div className="bg-white border border-[#E2E8F0] rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto p-6 sm:p-8 space-y-6 shadow-2xl relative text-left text-[#0B132B]">
            
            {/* Close Button */}
            <button
              onClick={() => setDetailProduct(null)}
              className="absolute top-5 right-5 p-2 rounded-full hover:bg-slate-100 transition-colors text-[#0B132B] cursor-pointer"
              aria-label="Close details"
              id="details-modal-close"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Modal Content */}
            <div className="space-y-5">
              <span className="font-mono text-[10px] text-[#00B4D8] uppercase tracking-wider font-bold">
                Especificação Detalhada
              </span>
              <h2 className="font-sans font-bold text-xl sm:text-2xl text-[#0B132B] tracking-tight">
                {detailProduct.title}
              </h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
                {/* Image */}
                <div className="rounded-2xl overflow-hidden border border-[#E2E8F0] aspect-square bg-[#F8FAFC]">
                  <img
                    src={detailProduct.image}
                    alt={detailProduct.title}
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>

                {/* Specs */}
                <div className="space-y-4 font-sans text-sm text-slate-600">
                  <p className="font-light leading-relaxed text-slate-500 text-xs sm:text-sm">
                    {detailProduct.description}
                  </p>

                  <div className="space-y-2 border-t border-[#E2E8F0] pt-4">
                    <span className="block text-xs font-bold font-mono text-[#00B4D8] uppercase tracking-widest mb-1.5">
                      Ficha Técnica:
                    </span>
                    <ul className="space-y-1.5 text-xs text-slate-500">
                      {detailProduct.specifications.map((spec, index) => (
                        <li key={index} className="flex items-start gap-2">
                          <CheckCircle2 className="w-4 h-4 text-[#00B4D8] shrink-0 mt-0.5" />
                          <span>{spec}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-3 border-t border-[#E2E8F0] flex items-center justify-between">
                    <div>
                      <span className="block text-[8px] text-slate-400 font-mono uppercase">Lote Mínimo</span>
                      <span className="font-sans text-xs font-bold text-[#0B132B]">
                        {detailProduct.minQuantity} Unidades
                      </span>
                    </div>

                    <button
                      onClick={() => handleRequestQuote(detailProduct)}
                      className="px-5 py-2.5 rounded-xl bg-[#0B132B] text-white font-bold text-xs hover:bg-[#1C2541] transition-colors flex items-center gap-2 cursor-pointer uppercase tracking-wider text-[10px]"
                    >
                      Solicitar Cotação
                      <ArrowUpRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
