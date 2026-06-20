import { Mail, Phone, MapPin, Layers, ArrowRight, ShieldCheck, Award } from 'lucide-react';

interface FooterProps {
  setTab: (tab: string) => void;
}

export default function Footer({ setTab }: FooterProps) {
  const handleTabChange = (tabId: string) => {
    setTab(tabId);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-white dark:bg-[#0B132B] border-t border-[#E2E8F0] dark:border-[#1C2541]/70 text-[#1C2541] dark:text-slate-300 pt-16 pb-12 relative overflow-hidden transition-colors duration-300 text-left">
      {/* Background soft glow */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] rounded-full bg-[#00B4D8]/5 blur-[150px] -z-10 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-12 relative z-10">
        {/* Branch Info / About */}
        <div className="space-y-6">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-[#0B132B] dark:bg-[#1C2541] flex items-center justify-center">
              <Layers className="text-[#00B4D8] w-5 h-5" />
            </div>
            <span className="font-sans font-bold text-lg text-[#0B132B] dark:text-white tracking-tight">VISIOMARK</span>
          </div>
          <p className="text-sm text-[#1C2541]/70 dark:text-slate-300 leading-relaxed font-sans font-light">
            Soluções gráficas profissionais, personalização e tecnologia de ponta para potenciar a imagem das empresas angolanas.
          </p>
          <div className="pt-2">
            <button
              onClick={() => handleTabChange('quote')}
              className="group text-xs font-bold text-[#00B4D8] dark:text-[#00B4D8] hover:text-[#0B132B] dark:hover:text-white transition-colors flex items-center gap-1 cursor-pointer uppercase tracking-wider"
            >
              Simulador de Orçamentos
              <ArrowRight className="w-3" />
            </button>
          </div>
        </div>

        {/* Links Rápidos */}
        <div className="space-y-5">
          <h4 className="text-xs font-bold font-mono text-[#0B132B] dark:text-white uppercase tracking-wider">LINKS ÚTEIS</h4>
          <ul className="space-y-3 font-sans text-sm text-[#1C2541]/80 dark:text-slate-300">
            <li>
              <button onClick={() => handleTabChange('home')} className="hover:text-[#00B4D8] transition-colors cursor-pointer text-left">
                Início
              </button>
            </li>
            <li>
              <button onClick={() => handleTabChange('services')} className="hover:text-[#00B4D8] transition-colors cursor-pointer text-left">
                Nossos Serviços
              </button>
            </li>
            <li>
              <button onClick={() => handleTabChange('products')} className="hover:text-[#00B4D8] transition-colors cursor-pointer text-left">
                Catálogo de Produtos
              </button>
            </li>
            <li>
              <button onClick={() => handleTabChange('portfolio')} className="hover:text-[#00B4D8] transition-colors cursor-pointer text-left">
                Portfólio & Amostras
              </button>
            </li>
            <li>
              <button onClick={() => handleTabChange('audiovisuals')} className="hover:text-[#00B4D8] transition-colors cursor-pointer text-left">
                Divisão Audiovisuais
              </button>
            </li>
            <li>
              <button onClick={() => handleTabChange('about')} className="hover:text-[#00B4D8] transition-colors cursor-pointer text-left">
                Sobre a Empresa
              </button>
            </li>
          </ul>
        </div>

        {/* Informações Legais */}
        <div className="space-y-5">
          <h4 className="text-xs font-bold font-mono text-[#0B132B] dark:text-white uppercase tracking-wider">CREDENCIAL LEGAL</h4>
          <div className="space-y-3 text-xs text-[#1C2541]/85 dark:text-slate-300 leading-relaxed">
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-[#00B4D8]" />
              <span className="font-sans font-bold text-[#0B132B] dark:text-slate-200">VISIOMARK, LDA.</span>
            </div>
            <p className="font-mono text-slate-500 dark:text-slate-400">NIF: <span className="text-[#0B132B] dark:text-slate-200 font-medium">5002853485</span></p>
            <p className="font-mono text-slate-500 dark:text-slate-400">Matrícula: <span className="text-[#0B132B] dark:text-slate-200 font-medium">15-B/0120113</span></p>
            <div className="flex items-start gap-1.5 pt-1">
              <Award className="w-4 h-4 text-[#00B4D8] shrink-0 mt-0.5" />
              <p className="text-[11px] leading-snug text-slate-500 dark:text-slate-400">
                Autorizada pela AGT para emissão de blocos de facturação oficiais certificados.
              </p>
            </div>
          </div>
        </div>

        {/* Contacts */}
        <div className="space-y-5 font-sans">
          <h4 className="text-xs font-bold font-mono text-[#0B132B] dark:text-white uppercase tracking-wider">CONTACTOS OFICIAIS</h4>
          <ul className="space-y-3.5 text-sm text-[#1C2541]/85 dark:text-slate-300">
            <li className="flex items-center gap-2.5">
              <Phone className="w-4 h-4 text-[#00B4D8]" />
              <span>+244 925 471 378</span>
            </li>
            <li className="flex items-center gap-2.5">
              <Mail className="w-4 h-4 text-[#00B4D8]" />
              <a href="mailto:info@visiomark.co.ao" className="hover:underline">
                info@visiomark.co.ao
              </a>
            </li>
            <li className="flex items-start gap-2.5">
              <MapPin className="w-4 h-4 text-[#00B4D8] shrink-0 mt-1" />
              <span className="text-xs leading-normal text-slate-500 dark:text-slate-300">
                Huambo, Cidade Alta,<br />
                Avenida Norton de Matos,<br />
                Prédio dos Soviéticos
              </span>
            </li>
          </ul>
        </div>
      </div>

      {/* Footer bottom bar */}
      <div className="max-w-7xl mx-auto px-6 mt-16 pt-8 border-t border-[#E2E8F0] dark:border-[#1C2541]/50 flex flex-col md:flex-row justify-between items-center gap-4 text-xs font-sans text-slate-400">
        <div>
          <p>© {currentYear} VISIOMARK. Todos os direitos reservados. Huambo, Angola.</p>
        </div>
        <div className="flex gap-4">
          <span className="hover:text-[#0B132B] dark:hover:text-white transition-colors cursor-pointer text-slate-400 dark:text-slate-300" onClick={() => handleTabChange('about')}>Divisão de Tecnologia</span>
          <span>•</span>
          <span className="hover:text-[#0B132B] dark:hover:text-white transition-colors cursor-pointer text-slate-400 dark:text-slate-300" onClick={() => handleTabChange('services')}>Produção Industrial</span>
          <span>•</span>
          <span className="hover:text-[#00B4D8] font-bold text-[#0B132B] dark:text-[#00B4D8] transition-colors cursor-pointer" onClick={() => handleTabChange('quote')}>Simulação B2B</span>
        </div>
      </div>
    </footer>
  );
}
