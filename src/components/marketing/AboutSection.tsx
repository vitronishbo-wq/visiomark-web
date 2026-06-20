import { Eye, ShieldCheck, Flag, Target, Award, Compass, Heart } from 'lucide-react';

export default function AboutSection() {
  const companyRegistry = [
    { label: 'Denominação Social', value: 'VISIOMARK – Comércio & Prestação de Serviços, LDA' },
    { label: 'Número de Identificação Fiscal (NIF)', value: '5002853485' },
    { label: 'Registro de Matrícula', value: '15-B/0120113' },
    { label: 'Sede Oficial', value: 'Huambo, Cidade Alta, Avenida Norton de Matos, Prédio dos Soviéticos' },
    { label: 'Origem Jurídica', value: 'República de Angola' },
  ];

  const pillars = [
    {
      icon: Target,
      title: 'A Nossa Missão',
      desc: 'Prover serviços gráficos e brindes de excelência excecional, aliando vanguarda tecnológica a processos digitais facilitados para impulsionar a imagem e os resultados das instituições e marcas em Angola.',
    },
    {
      icon: Compass,
      title: 'A Nossa Visão',
      desc: 'Ser reconhecida como a maior e mais sofisticada referência nacional em soluções de personalização, tecnologia B2B e impressão industrial certificada, liderando a transição para plataformas e-commerce em Angola.',
    },
    {
      icon: Heart,
      title: 'Os Nossos Valores',
      desc: 'Norteamo-nos pela idoneidade legal e fiscal, rigor milimétrico no acabamento dos materiais, integridade na relação com parceiros, inovação persistente de maquinarias e proximidade com a nossa comunidade corporativa.',
    },
  ];

  const historyTimeline = [
    {
      year: '2019',
      title: 'Fundação e Início das Atividades',
      desc: 'Nascimento da VISIOMARK no Huambo. Foco em pequenos serviços académicos de altíssima qualidade (digitação, encadernações e monogramas).',
    },
    {
      year: '2021',
      title: 'Aquisição de Maquinaria Industrial',
      desc: 'Aquisição de cabeças de impressão Roland e prensas de sublimação. Entrada robusta no segmento B2B de brindes (Canecas e Bonés).',
    },
    {
      year: '2023',
      title: 'Autorização Oficial da AGT & Novo Espaço',
      desc: 'Expansão física para a Avenida Norton de Matos e homologação da tipografia para comercialização de faturas e blocos oficiais certificados.',
    },
    {
      year: '2025',
      title: 'Lançamento da Divisão Tecnológica',
      desc: 'Formação de parcerias de importação para fornecer computadores, plotters de corte e consumíveis industriais para micro-empresas locais.',
    },
    {
      year: '2026',
      title: 'Modernidade e Futuro Digital',
      desc: 'Consolidação institucional do portal corporativo com simuladores interativos inteligentes de orçamentos, abrindo caminho estrutural para o e-commerce.',
    },
  ];

  return (
    <section className="bg-[#F8FAFC] pt-28 pb-20 min-h-screen text-[#0B132B] relative">
      <div className="absolute top-0 right-0 w-[450px] h-[450px] rounded-full bg-[#00B4D8]/5 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 space-y-20">
        
        {/* Header */}
        <div className="text-left space-y-4 max-w-2xl border-b border-[#E2E8F0] pb-8">
          <span className="font-mono text-xs text-[#00B4D8] font-bold tracking-widest uppercase">
            A Nossa História
          </span>
          <h1 className="font-sans font-bold text-3xl sm:text-5xl text-[#0B132B] tracking-tight leading-none animate-fade-in">
            Quem Somos Nós
          </h1>
          <p className="font-sans text-sm sm:text-base text-slate-500">
            Mais do que uma gráfica. Somos uma infraestrutura industrial e tecnológica assente na seriedade corporativa, legalidade fiscal e satisfação total dos nossos clientes.
          </p>
        </div>

        {/* Master Presentation Block */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6 text-left">
            <h2 className="font-sans font-bold text-2xl sm:text-3xl text-[#0B132B] tracking-tight">
              Liderança e Robustez Industrial a partir do Huambo
            </h2>
            <div className="space-y-4 font-sans text-sm sm:text-base text-slate-600 font-light leading-relaxed">
              <p>
                A <strong className="text-[#0B132B] font-semibold">VISIOMARK – Comércio & Prestação de Serviços, LDA.</strong> tem a sua sede central implantada no coração geográfico de Angola, na lendária cidade do Huambo. Desde a nossa constituição, posicionamo-nos como uma marca audaz, combinando criatividade visual e suporte tecnológico para empresas em fase de expansão.
              </p>
              <p>
                Trabalhamos sob um rígido controlo de qualidade. Garantimos que todas as tiragens de cartões, fardamentos, placas acrílicas e blocos autocopiativos de faturas AGT sejam concebidos com as mais modernas técnicas de termo-colagem e fidelidade vetorial.
              </p>
            </div>
          </div>

          {/* Legal Registry Box (Clean styling and structural design, very elegant) */}
          <div className="bg-white border border-[#E2E8F0] rounded-2xl p-6 sm:p-8 space-y-6 relative overflow-hidden text-left shadow-sm">
            <div className="absolute top-0 left-0 w-2 h-full bg-[#0B132B]" />
            <div className="flex items-center gap-3">
              <ShieldCheck className="w-6 h-6 text-[#00B4D8]" />
              <h3 className="font-sans font-bold text-lg text-[#0B132B]">
                Dados e Registro Empresarial Oficial
              </h3>
            </div>

            <div className="space-y-4 border-t border-[#E2E8F0] pt-4 font-sans text-xs sm:text-sm">
              {companyRegistry.map((item, i) => (
                <div key={i} className="flex flex-col sm:flex-row justify-between gap-1.5 border-b border-[#E2E8F0]/50 pb-2.5 last:border-0 last:pb-0">
                  <span className="font-mono text-slate-400 uppercase tracking-wider text-[10px] sm:text-xs">
                    {item.label}
                  </span>
                  <span className="font-medium text-[#0B132B] sm:text-right font-sans break-words">
                    {item.value}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Strategic Pillars (Missão, Visão, Valores) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 text-left">
          {pillars.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div key={idx} className="p-8 rounded-2xl bg-white border border-[#E2E8F0] space-y-4 shadow-sm relative group hover:border-[#00B4D8]/50 transition-all">
                <div className="w-12 h-12 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-[#00B4D8] flex items-center justify-center group-hover:bg-[#0B132B] group-hover:text-white transition-all">
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="font-sans font-bold text-lg text-[#0B132B] tracking-tight">
                  {item.title}
                </h3>
                <p className="font-sans text-xs sm:text-sm text-slate-500 leading-relaxed font-light">
                  {item.desc}
                </p>
              </div>
            );
          })}
        </div>

        {/* History timeline vertical structure */}
        <div className="space-y-12 text-left">
          <div className="space-y-4">
            <span className="font-mono text-xs text-[#00B4D8] font-bold tracking-widest uppercase">
              Marcos de Progressão
            </span>
            <h2 className="font-sans font-bold text-2xl sm:text-3xl text-[#0B132B] tracking-tight">
              A Nossa Cronologia
            </h2>
          </div>

          <div className="relative border-l border-[#E2E8F0] pl-6 ml-4 space-y-10 py-2">
            {historyTimeline.map((item, idx) => (
              <div key={idx} className="relative group">
                {/* Visual milestone bubble */}
                <div className="absolute -left-[31px] top-1.5 w-4 h-4 rounded-full bg-[#F8FAFC] border-2 border-[#E2E8F0] group-hover:border-[#0B132B] group-hover:bg-[#0B132B] transition-colors duration-300" />
                
                <div className="space-y-1 font-sans">
                  <span className="inline-block font-mono text-xs font-bold text-[#0B132B] tracking-widest bg-slate-100 px-2.5 py-1 rounded border border-[#E2E8F0] mb-1.5">
                    {item.year}
                  </span>
                  <h3 className="text-base sm:text-lg font-bold text-[#0B132B] tracking-tight leading-none">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-500 leading-relaxed font-light max-w-2xl pt-1">
                    {item.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
