import { useState, useEffect, useRef } from 'react';
import { Search, X, Briefcase, ShoppingBag, ChevronRight, CornerDownLeft, Sparkles } from 'lucide-react';
import { SERVICES_DATA, PRODUCTS_DATA } from '../../data/mockData';

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectService: (serviceId: string) => void;
  onSelectProduct: (productId: string) => void;
}

interface FlattenedItem {
  id: string;
  title: string;
  description: string;
  type: 'service' | 'product';
  categoryLabel: string;
  image: string;
}

export default function SearchModal({ isOpen, onClose, onSelectService, onSelectProduct }: SearchModalProps) {
  const [query, setQuery] = useState('');
  const [activeTab, setActiveTab] = useState<'all' | 'services' | 'products'>('all');
  const [flatItems, setFlatItems] = useState<FlattenedItem[]>([]);
  const inputRef = useRef<HTMLInputElement>(null);

  // Focus input on open
  useEffect(() => {
    if (isOpen) {
      // Disable body scroll when modal is open
      document.body.style.overflow = 'hidden';
      // Slight timeout to ensure modal is mounted and rendered before focusing
      const timer = setTimeout(() => {
        inputRef.current?.focus();
      }, 100);
      return () => {
        clearTimeout(timer);
      };
    } else {
      document.body.style.overflow = '';
    }
  }, [isOpen]);

  // Flatten both data on mount/updates
  useEffect(() => {
    const list: FlattenedItem[] = [];

    // Flatten Services
    SERVICES_DATA.forEach((cat) => {
      cat.items.forEach((item) => {
        list.push({
          id: item.id,
          title: item.title,
          description: item.description,
          type: 'service',
          categoryLabel: `Serviço — ${cat.title}`,
          image: item.image,
        });
      });
    });

    // Flatten Products
    PRODUCTS_DATA.forEach((prod) => {
      const catLabel =
        prod.category === 'personalizados'
          ? 'Personalizados'
          : prod.category === 'tecnologia'
          ? 'Tecnologia'
          : prod.category === 'equipamentos'
          ? 'Equipamentos Gráficos'
          : 'Escritório';

      list.push({
        id: prod.id,
        title: prod.title,
        description: prod.description,
        type: 'product',
        categoryLabel: `Produto — ${catLabel}`,
        image: prod.image,
      });
    });

    setFlatItems(list);
  }, []);

  // Handle escape key to close
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  if (!isOpen) return null;

  // Filter items based on query and tab
  const filteredItems = flatItems.filter((item) => {
    // 1. Filter by query
    const matchesQuery =
      item.title.toLowerCase().includes(query.toLowerCase()) ||
      item.description.toLowerCase().includes(query.toLowerCase()) ||
      item.categoryLabel.toLowerCase().includes(query.toLowerCase());

    if (!matchesQuery) return false;

    // 2. Filter by tab
    if (activeTab === 'services') return item.type === 'service';
    if (activeTab === 'products') return item.type === 'product';

    return true;
  });

  const popularSuggestions = [
    { text: 'Cartões', label: 'Cartões de Visita' },
    { text: 'T-Shirts', label: 'Fardamento & T-Shirts' },
    { text: 'Canecas', label: 'Canecas e Brindes' },
    { text: 'DTF', label: 'Equipamento DTF' },
    { text: 'Facturação', label: 'Faturas Certificadas' },
  ];

  const handleItemClick = (item: FlattenedItem) => {
    if (item.type === 'service') {
      onSelectService(item.id);
    } else {
      onSelectProduct(item.id);
    }
    onClose();
  };

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 bg-[#0B132B]/75 dark:bg-[#030712]/90 backdrop-blur-sm z-[100] flex items-start justify-center p-4 sm:p-10 pt-[10vh] animate-fade-in"
      id="search-overlay"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="bg-white dark:bg-[#0B132B] border border-slate-200 dark:border-slate-800/80 rounded-3xl max-w-xl w-full flex flex-col shadow-2xl overflow-hidden relative animate-scale-up"
        id="search-container"
      >
        {/* Search header bar */}
        <div className="relative border-b border-slate-100 dark:border-slate-800/60 p-4 flex items-center">
          <Search className="text-slate-400 dark:text-slate-500 w-5 h-5 absolute left-6 top-1/2 -translate-y-1/2" />
          <input
            ref={inputRef}
            type="text"
            placeholder="O que procura? (ex: fardamento, carimbos)..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="w-full bg-transparent pl-10 pr-12 py-2 text-base font-sans text-[#0B132B] dark:text-white placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none"
            id="search-modal-input"
          />
          <button
            onClick={onClose}
            className="absolute right-5 top-1/2 -translate-y-1/2 p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-[#1C2541]/50 text-slate-400 dark:text-slate-400 transition-colors cursor-pointer"
            aria-label="Fechar Pesquisa"
            id="search-modal-close"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tab configuration for scoping results */}
        <div className="flex border-b border-slate-100 dark:border-slate-800/40 px-4 py-2 gap-2 bg-slate-50/50 dark:bg-[#1C2541]/20">
          <button
            onClick={() => setActiveTab('all')}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-sans font-semibold transition-all ${
              activeTab === 'all'
                ? 'bg-[#0B132B] dark:bg-white text-white dark:text-[#0B132B] font-bold'
                : 'text-slate-500 dark:text-slate-400 hover:text-[#0B132B] dark:hover:text-white'
            }`}
          >
            Tudo ({query ? filteredItems.length : flatItems.length})
          </button>
          <button
            onClick={() => setActiveTab('services')}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-sans font-semibold transition-all ${
              activeTab === 'services'
                ? 'bg-[#0B132B] dark:bg-white text-white dark:text-[#0B132B] font-bold'
                : 'text-slate-500 dark:text-slate-400 hover:text-[#0B132B] dark:hover:text-white'
            }`}
          >
            Serviços ({query ? filteredItems.filter((i) => i.type === 'service').length : flatItems.filter((i) => i.type === 'service').length})
          </button>
          <button
            onClick={() => setActiveTab('products')}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-sans font-semibold transition-all ${
              activeTab === 'products'
                ? 'bg-[#0B132B] dark:bg-white text-white dark:text-[#0B132B] font-bold'
                : 'text-slate-500 dark:text-slate-400 hover:text-[#0B132B] dark:hover:text-white'
            }`}
          >
            Produtos ({query ? filteredItems.filter((i) => i.type === 'product').length : flatItems.filter((i) => i.type === 'product').length})
          </button>
        </div>

        {/* Results area */}
        <div className="max-h-[50vh] overflow-y-auto divide-y divide-slate-100 dark:divide-slate-800/40 p-2">
          {query.trim() === '' ? (
            <div className="py-6 px-4 space-y-4">
              <div className="flex items-center gap-2 text-xs font-mono font-bold text-[#00B4D8] uppercase tracking-wider">
                <Sparkles className="w-4 h-4" />
                Pesquisas Frequentes
              </div>
              <div className="flex flex-wrap gap-2">
                {popularSuggestions.map((sug, i) => (
                  <button
                    key={i}
                    onClick={() => setQuery(sug.text)}
                    className="px-3.5 py-2 text-xs font-sans font-medium rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#1C2541]/40 text-slate-600 dark:text-slate-300 hover:border-[#00B4D8]/80 dark:hover:border-[#00B4D8]/80 hover:bg-slate-50 dark:hover:bg-[#1C2541]/75 cursor-pointer transition-all flex items-center gap-1 shadow-sm"
                  >
                    <span>{sug.label}</span>
                    <ChevronRight className="w-3 h-3 text-[#00B4D8] opacity-75" />
                  </button>
                ))}
              </div>
            </div>
          ) : filteredItems.length > 0 ? (
            filteredItems.map((item) => (
              <button
                key={`${item.type}-${item.id}`}
                onClick={() => handleItemClick(item)}
                className="w-full text-left p-3.5 hover:bg-slate-50 dark:hover:bg-[#1C2541]/40 rounded-2xl flex items-center gap-4 transition-all group cursor-pointer"
              >
                {/* Visual Thumbnail */}
                <div className="w-11 h-11 rounded-xl overflow-hidden bg-slate-100 dark:bg-[#1C2541] border border-slate-200/60 dark:border-slate-800 shrink-0 aspect-square">
                  <img src={item.image} alt={item.title} className="w-full h-full object-cover" />
                </div>

                {/* Information */}
                <div className="flex-grow min-w-0 font-sans">
                  <div className="flex items-center gap-2">
                    <span className="block text-xs font-mono font-bold text-[#00B4D8] uppercase tracking-wider scale-95 leading-none bg-[#00B4D8]/5 px-2 py-0.5 rounded border border-[#00B4D8]/10">
                      {item.type === 'service' ? 'Serviço' : 'Produto'}
                    </span>
                    <span className="text-[10px] text-slate-400 dark:text-slate-400 font-medium truncate leading-none">
                      {item.categoryLabel}
                    </span>
                  </div>
                  <h4 className="text-sm font-semibold text-[#0B132B] dark:text-white mt-1 group-hover:text-[#00B4D8] transition-colors truncate">
                    {item.title}
                  </h4>
                  <p className="text-xs text-slate-400 dark:text-slate-400 font-light truncate mt-0.5">
                    {item.description}
                  </p>
                </div>

                {/* Selection helper */}
                <div className="shrink-0 text-slate-400 opacity-0 group-hover:opacity-100 group-hover:translate-x-1.5 transition-all flex items-center gap-1 text-[11px] font-mono">
                  <span className="hidden sm:inline text-slate-400/80 font-medium tracking-tight">Ver</span>
                  <CornerDownLeft className="w-3.5 h-3.5 text-[#00B4D8]" />
                </div>
              </button>
            ))
          ) : (
            <div className="text-center py-12 px-4 space-y-2">
              <span className="text-slate-400 dark:text-slate-500 block text-xs font-mono">NENHUM RESULTADO LOCALIZADO</span>
              <p className="text-sm font-sans text-slate-500 dark:text-slate-400 max-w-sm mx-auto">
                Não encontramos ofertas correspondentes a "{query}". Verifique se escreveu corretamente ou tente termos mais genéricos.
              </p>
            </div>
          )}
        </div>

        {/* Search footer help / shortcut */}
        <div className="px-5 py-3 border-t border-slate-100 dark:border-slate-800/50 bg-slate-50/70 dark:bg-[#1C2541]/30 flex justify-between items-center text-[10px] font-mono text-slate-400">
          <div className="flex items-center gap-1">
            <span className="font-bold text-[#00B4D8]">VISIOMARK B2B SECTOR</span>
          </div>
          <span className="hidden sm:inline">Pressione <kbd className="bg-white dark:bg-[#1C2541] px-1.5 py-0.5 border border-slate-200 dark:border-slate-800 rounded font-bold shadow-sm">ESC</kbd> para sair</span>
        </div>
      </div>
    </div>
  );
}
