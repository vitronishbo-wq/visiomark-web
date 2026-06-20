import { ArrowRight, CheckCircle2, Award, Zap, ShieldCheck } from 'lucide-react';

interface HeroProps {
  setTab: (tab: string) => void;
}

export default function Hero({ setTab }: HeroProps) {
  // Use the generated high-quality asset
  const heroImageSrc = '/src/assets/images/visiomark_hero_mockups_1781962992959.jpg';

  const stats = [
    { value: '100%', label: 'Satisfação Garantida' },
    { value: 'AGT', label: 'Faturação Certificada' },
    { value: 'Huambo', label: 'Suporte & Entrega Local' },
    { value: '+10K', label: 'Brindes Produzidos' },
  ];

  return (
    <section className="relative min-h-screen bg-[#F8FAFC] dark:bg-[#0B132B] pt-32 pb-24 overflow-hidden flex items-center transition-colors duration-300">
      {/* Background vector visual cues in line with Bento / Apple style */}
      <div className="absolute top-0 left-0 w-[600px] h-[600px] rounded-full bg-[#00B4D8]/5 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-[700px] h-[700px] rounded-full bg-[#1A365D]/5 dark:bg-[#1C2541]/10 blur-[150px] pointer-events-none" />

      {/* Grid lines pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#E2E8F0_1px,transparent_1px),linear-gradient(to_bottom,#E2E8F0_1px,transparent_1px)] dark:bg-[linear-gradient(to_right,#1C2541_1px,transparent_1px),linear-gradient(to_bottom,#1C2541_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center relative z-10 w-full animate-fade-in">
        {/* Left Column: Branding text & CTAs */}
        <div className="space-y-8 max-w-xl text-left">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white dark:bg-[#1C2541] border border-[#E2E8F0] dark:border-slate-800 text-[#00B4D8] text-xs font-mono font-bold tracking-wider uppercase shadow-sm">
            <Zap className="w-3.5 h-3.5" />
            Parceiro Gráfico Industrial Certificado
          </div>

          <div className="space-y-4">
            <h1 className="font-sans font-bold text-4xl sm:text-5xl lg:text-6xl text-[#0B132B] dark:text-white tracking-tight leading-none">
              Soluções Gráficas,{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00B4D8] to-[#1C2541] dark:to-sky-400">
                Personalização
              </span>{' '}
              e Tecnologia
            </h1>
            <p className="font-sans text-base sm:text-lg text-[#1C2541]/70 dark:text-slate-300 leading-relaxed font-light">
              Da identidade visual de impacto à produção gráfica computorizada e distribuição de tecnologia profissional, transformamos as suas grandes ideias em produtos corporativos de altíssimo valor de mercado.
            </p>
          </div>

          {/* Buttons */}
          <div className="flex flex-col sm:flex-row gap-4">
            <button
              onClick={() => setTab('quote')}
              className="px-8 py-4 rounded-xl bg-[#0B132B] dark:bg-white text-white dark:text-[#0B132B] font-semibold text-sm hover:bg-[#1C2541] dark:hover:bg-slate-100 transition-all duration-300 shadow-lg shadow-[#0B132B]/10 dark:shadow-none flex items-center justify-center gap-2 group cursor-pointer"
            >
              Solicitar Orçamento
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
            <button
              onClick={() => setTab('services')}
              className="px-8 py-4 rounded-xl border border-[#E2E8F0] dark:border-slate-800 bg-white dark:bg-[#1C2541] text-[#0B132B] dark:text-slate-200 font-semibold text-sm hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer"
            >
              Ver Nossos Serviços
            </button>
          </div>

          {/* Indicators */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 pt-6 border-t border-[#E2E8F0] dark:border-slate-800">
            {stats.map((stat, i) => (
              <div key={i} className="space-y-1">
                <span className="block text-2xl font-bold text-[#0B132B] dark:text-white font-mono tracking-tight">
                  {stat.value}
                </span>
                <span className="block text-[10px] text-slate-400 uppercase tracking-widest font-sans font-bold">
                  {stat.label}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Right Column: Premium showcase image */}
        <div className="relative">
          {/* Accent decoration rings */}
          <div className="absolute -inset-1 rounded-3xl bg-gradient-to-tr from-[#00B4D8]/10 to-transparent blur-xl pointer-events-none" />
          
          <div className="relative rounded-3xl overflow-hidden shadow-xl border border-[#E2E8F0] dark:border-slate-800 aspect-[16/10] bg-white dark:bg-[#1C2541]">
            <img
              src={heroImageSrc}
              alt="Visual industrial premium Visiomark de personalização moderna"
              className="w-full h-full object-cover select-none scale-102 hover:scale-105 transition-transform duration-700 pointer-events-none"
              referrerPolicy="no-referrer"
              id="hero-mockup-img"
              onError={(e) => {
                // If generated image fails to load, fallback instantly
                e.currentTarget.src = "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=1200&auto=format&fit=crop";
              }}
            />
            {/* Visual glow ribbon - adapts to dark mode dynamically */}
            <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-[#F8FAFC] dark:from-[#0B132B] via-[#F8FAFC]/40 dark:via-[#0B132B]/40 to-transparent pointer-events-none" />
            
            {/* Embedded details label */}
            <div className="absolute bottom-6 left-6 right-6 backdrop-blur-md bg-white/90 dark:bg-[#0B132B]/90 border border-[#E2E8F0] dark:border-slate-800/80 px-5 py-4 rounded-2xl flex items-center justify-between shadow-sm">
              <div className="text-left">
                <span className="block text-xs font-mono text-[#00B4D8] uppercase tracking-wider font-bold">
                  Equipamentos Estampagem Pro
                </span>
                <span className="block text-[11px] font-sans text-slate-500 dark:text-slate-300 mt-0.5">
                  Estúdios & Consumíveis Industriais
                </span>
              </div>
              <span className="text-[#0B132B] dark:text-slate-100 text-xs font-bold font-mono px-3 py-1 rounded-lg bg-[#F8FAFC] dark:bg-[#1C2541] border border-[#E2E8F0] dark:border-slate-800">
                Fase 1
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
