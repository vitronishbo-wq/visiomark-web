import { motion } from 'motion/react';
import { HeartHandshake, Shield, Sparkles, Truck, Users, ArrowUpRight, CheckCircle2 } from 'lucide-react';

export default function Specs() {
  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.08,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 25 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.7,
        ease: [0.16, 1, 0.3, 1], // Premium Out-Expo ease
      },
    },
  };

  return (
    <section className="bg-gradient-to-b from-[#F8FAFC] dark:from-[#0B132B] via-slate-50 dark:via-[#1C2541]/50 to-[#F8FAFC] dark:to-[#0B132B] py-24 border-t border-b border-[#E2E8F0]/65 dark:border-[#1C2541]/70 relative overflow-hidden transition-colors duration-300">
      {/* Background Ambient Glows */}
      <div className="absolute top-1/4 left-1/4 -translate-x-1/2 w-[600px] h-[400px] rounded-full bg-[#00B4D8]/5 blur-[140px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 translate-x-1/2 w-[500px] h-[500px] rounded-full bg-[#00B4D8]/3 blur-[160px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10 space-y-16">
        {/* Section title */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.65, ease: "easeOut" }}
          className="max-w-2xl mx-auto text-center space-y-4"
        >
          <span className="font-mono text-xs text-[#00B4D8] font-bold tracking-widest uppercase bg-[#00B4D8]/5 px-3 py-1.5 rounded-full border border-[#00B4D8]/10 inline-block">
            DIFERENCIAÇÃO DE MARCA
          </span>
          <h2 className="font-sans font-bold text-3xl sm:text-4xl text-[#0B132B] dark:text-white tracking-tight">
            Porquê escolher a VISIOMARK?
          </h2>
          <p className="font-sans text-sm sm:text-base text-slate-500 dark:text-slate-300 leading-relaxed font-light">
            Uma infraestrutura industrial moderna e séria no Huambo. Desenhamos serviços premium com fidelidade cromática e compromisso legal completo.
          </p>
        </motion.div>

        {/* Premium Bento Grid Structure with Varying Spans, Heights & Glassmorphism */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          className="grid grid-cols-1 md:grid-cols-6 auto-rows-fr gap-6"
        >
          
          {/* Bento Card 1: Main Highlight - High Tech Machinery (Large 4-column Span on desktop, spans 2 rows) */}
          <motion.div
            variants={cardVariants}
            className="md:col-span-4 md:row-span-2 bg-white/60 dark:bg-[#1C2541]/60 backdrop-blur-md border border-white/80 dark:border-slate-800/80 hover:border-[#00B4D8]/40 dark:hover:border-[#00B4D8]/40 rounded-3xl p-8 sm:p-10 relative overflow-hidden flex flex-col justify-between group transition-[border-color,box-shadow,background-color] duration-300 shadow-md shadow-slate-100/40 hover:shadow-xl text-left"
          >
            <div className="absolute top-0 right-0 w-64 h-64 rounded-full bg-gradient-to-br from-[#00B4D8]/8 to-transparent blur-3xl pointer-events-none" />
            <div className="absolute -right-8 -bottom-8 w-40 h-40 rounded-full border border-[#00B4D8]/5 group-hover:scale-110 transition-transform duration-500" />
            
            <div className="space-y-6">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-2xl bg-white/90 dark:bg-[#0B132B] border border-[#E2E8F0] dark:border-slate-800 text-[#00B4D8] flex items-center justify-center font-bold shadow-sm group-hover:bg-[#0B132B] dark:group-hover:bg-white group-hover:text-white dark:group-hover:text-[#0B132B] transition-all duration-300">
                  <Shield className="w-7 h-7" />
                </div>
                <div>
                  <span className="block text-[10px] font-mono text-[#00B4D8] font-bold uppercase tracking-wider">TECNOLOGIA INDUSTRIAL</span>
                  <h3 className="font-sans font-bold text-xl sm:text-2xl text-[#0B132B] dark:text-white tracking-tight">Equipamentos Profissionais</h3>
                </div>
              </div>
              <p className="font-sans text-sm sm:text-base text-slate-500 dark:text-slate-300 leading-relaxed max-w-xl font-light">
                Dispomos de máquinas de última geração (DTF, Laser, Sublimação) que garantem resoluções fotográficas esmagadoras, registo perfeito e altíssima durabilidade de tintas em múltiplos substratos.
              </p>
            </div>

            {/* List of Machinery Features with sleek visual glass badges */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-8 border-t border-[#E2E8F0]/60 dark:border-slate-800/60 mt-8">
              <div className="bg-white/70 dark:bg-[#0B132B]/80 border border-[#E2E8F0]/60 dark:border-slate-800/80 px-3.5 py-3 rounded-2xl text-center space-y-1 shadow-sm">
                <span className="block text-[9px] uppercase font-mono text-slate-400 font-bold tracking-wide">Qualidade</span>
                <span className="block text-xs font-sans font-bold text-[#0B132B] dark:text-white">Alta Resolução</span>
              </div>
              <div className="bg-white/70 dark:bg-[#0B132B]/80 border border-[#E2E8F0]/60 dark:border-slate-800/80 px-3.5 py-3 rounded-2xl text-center space-y-1 shadow-sm">
                <span className="block text-[9px] uppercase font-mono text-slate-400 font-bold tracking-wide">Técnica</span>
                <span className="block text-xs font-sans font-bold text-[#00B4D8]">DTF & UV Print</span>
              </div>
              <div className="bg-white/70 dark:bg-[#0B132B]/80 border border-[#E2E8F0]/60 dark:border-slate-800/80 px-3.5 py-3 rounded-2xl text-center space-y-1 shadow-sm">
                <span className="block text-[9px] uppercase font-mono text-slate-400 font-bold tracking-wide">Corte</span>
                <span className="block text-xs font-sans font-bold text-[#0B132B] dark:text-white">Laser de Precisão</span>
              </div>
              <div className="bg-white/70 dark:bg-[#0B132B]/80 border border-[#E2E8F0]/60 dark:border-slate-800/80 px-3.5 py-3 rounded-2xl text-center space-y-1 shadow-sm">
                <span className="block text-[9px] uppercase font-mono text-slate-400 font-bold tracking-wide">Tintas</span>
                <span className="block text-xs font-sans font-bold text-[#00B4D8]">Ecológicas</span>
              </div>
            </div>
          </motion.div>

          {/* Bento Card 2: Personalization (col-span-2) */}
          <motion.div
            variants={cardVariants}
            className="md:col-span-2 bg-white/60 dark:bg-[#1C2541]/60 backdrop-blur-md border border-white/80 dark:border-slate-800/80 hover:border-[#00B4D8]/40 dark:hover:border-[#00B4D8]/40 rounded-3xl p-8 relative overflow-hidden flex flex-col justify-between group transition-[border-color,box-shadow,background-color] duration-300 shadow-md shadow-slate-100/40 hover:shadow-xl text-left"
          >
            <div className="absolute top-0 right-0 w-32 h-32 rounded-full bg-[#00B4D8]/3 blur-2xl pointer-events-none" />
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-white/90 dark:bg-[#0B132B] border border-[#E2E8F0] dark:border-slate-800 text-[#00B4D8] flex items-center justify-center shadow-sm group-hover:bg-[#0B132B] dark:group-hover:bg-white group-hover:text-white dark:group-hover:text-[#0B132B] transition-all duration-300">
                <Sparkles className="w-6 h-6" />
              </div>
              <h3 className="font-sans font-bold text-lg text-[#0B132B] dark:text-white tracking-tight">
                Produção Personalizada
              </h3>
              <p className="font-sans text-xs sm:text-sm text-slate-500 dark:text-slate-300 leading-relaxed font-light">
                Cada encomenda é tratada de forma artesanal. Adequamos os materiais, cores e técnicas de estampagem às diretivas exatas de comunicação visual da sua marca corporativa.
              </p>
            </div>
            <div className="pt-4 border-t border-[#E2E8F0]/60 dark:border-slate-800/60 mt-6 flex justify-between items-center text-[10px] font-mono font-bold text-slate-400 group-hover:text-[#00B4D8] transition-colors">
              <span>CONTROLO VETORAL</span>
              <ArrowUpRight className="w-4 h-4" />
            </div>
          </motion.div>

          {/* Bento Card 3: Logistics & Fast Delivery (col-span-2) */}
          <motion.div
            variants={cardVariants}
            className="md:col-span-2 bg-white/60 dark:bg-[#1C2541]/60 backdrop-blur-md border border-white/80 dark:border-slate-800/80 hover:border-[#00B4D8]/40 dark:hover:border-[#00B4D8]/40 rounded-3xl p-8 relative overflow-hidden flex flex-col justify-between group transition-[border-color,box-shadow,background-color] duration-300 shadow-md shadow-slate-100/40 hover:shadow-xl text-left"
          >
            <div className="absolute top-[-10%] left-[-10%] w-32 h-32 rounded-full bg-[#00B4D8]/3 blur-2xl pointer-events-none" />
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-white/90 dark:bg-[#0B132B] border border-[#E2E8F0] dark:border-slate-800 text-[#00B4D8] flex items-center justify-center shadow-sm group-hover:bg-[#0B132B] dark:group-hover:bg-white group-hover:text-white dark:group-hover:text-[#0B132B] transition-all duration-300">
                <Truck className="w-6 h-6" />
              </div>
              <h3 className="font-sans font-bold text-lg text-[#0B132B] dark:text-white tracking-tight">
                Entrega Rápida & Segura
              </h3>
              <p className="font-sans text-xs sm:text-sm text-slate-500 dark:text-slate-300 leading-relaxed font-light">
                Processamento ágil no Huambo combinado com parcerias com transportadoras de confiança para assegurar a disponibilização dos seus materiais no menor prazo regulamentar.
              </p>
            </div>
            <div className="pt-4 border-t border-[#E2E8F0]/60 dark:border-slate-800/60 mt-6">
              <span className="block text-[8px] uppercase tracking-widest text-[#00B4D8] font-mono font-bold mb-1">LOGÍSTICA INTEGRADA DE COBERTURA</span>
              <div className="flex gap-2 text-[10.5px] font-mono text-slate-400 font-semibold truncate justify-between">
                <span>Huambo</span> <span>•</span> <span>Luanda</span> <span>•</span> <span>Benguela</span> <span>•</span> <span>Bié</span>
              </div>
            </div>
          </motion.div>

          {/* Bento Card 4: Corporate / Account Managers (col-span-3) - Row 3 wide */}
          <motion.div
            variants={cardVariants}
            className="md:col-span-3 bg-white/60 dark:bg-[#1C2541]/60 backdrop-blur-md border border-white/80 dark:border-slate-800/80 hover:border-[#00B4D8]/40 dark:hover:border-[#00B4D8]/40 rounded-3xl p-8 sm:p-10 relative overflow-hidden flex flex-col justify-between group transition-[border-color,box-shadow,background-color] duration-300 shadow-md shadow-slate-100/40 hover:shadow-xl text-left"
          >
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-white/90 dark:bg-[#0B132B] border border-[#E2E8F0] dark:border-slate-800 text-[#00B4D8] flex items-center justify-center shadow-sm group-hover:bg-[#0B132B] dark:group-hover:bg-white group-hover:text-white dark:group-hover:text-[#0B132B] transition-all duration-300">
                <Users className="w-6 h-6" />
              </div>
              <h3 className="font-sans font-bold text-lg sm:text-xl text-[#0B132B] dark:text-white tracking-tight">
                Atendimento Corporativo Dedicado
              </h3>
              <p className="font-sans text-xs sm:text-sm text-slate-500 dark:text-slate-300 leading-relaxed font-light">
                Oferecemos gestores de conta para as empresas nacionais angolanas. Elaboração ágil de faturas pró-forma oficial, com NIF visível, em perfeita sintonia regulamentar com a AGT.
              </p>
            </div>
            <div className="pt-6 border-t border-[#E2E8F0]/60 dark:border-slate-800/60 mt-6 flex justify-between items-center text-[10px] font-mono font-bold text-slate-400 group-hover:text-[#0b132b] dark:group-hover:text-white transition-colors">
              <span>NIF REGISTADO</span>
              <span className="text-[#00B4D8] font-bold">100% REGULAMENTADO</span>
            </div>
          </motion.div>

          {/* Bento Card 5: Complete Solutions (col-span-3) - Row 3 wide */}
          <motion.div
            variants={cardVariants}
            className="md:col-span-3 bg-white/60 dark:bg-[#1C2541]/60 backdrop-blur-md border border-white/80 dark:border-slate-800/80 hover:border-[#00B4D8]/40 dark:hover:border-[#00B4D8]/40 rounded-3xl p-8 sm:p-10 relative overflow-hidden flex flex-col justify-between group transition-[border-color,box-shadow,background-color] duration-300 shadow-md shadow-slate-100/40 hover:shadow-xl text-left"
          >
            <div className="absolute top-1/2 right-0 -translate-y-1/2 w-32 h-32 rounded-full bg-[#00B4D8]/3 blur-2xl pointer-events-none" />
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-white/90 dark:bg-[#0B132B] border border-[#E2E8F0] dark:border-slate-800 text-[#00B4D8] flex items-center justify-center shadow-sm group-hover:bg-[#0B132B] dark:group-hover:bg-white group-hover:text-white dark:group-hover:text-[#0B132B] transition-all duration-300">
                <HeartHandshake className="w-6 h-6" />
              </div>
              <h3 className="font-sans font-bold text-lg sm:text-xl text-[#0B132B] dark:text-white tracking-tight">
                Soluções Gráficas Chave-na-Mão
              </h3>
              <p className="font-sans text-xs sm:text-sm text-slate-500 dark:text-slate-300 leading-relaxed font-light">
                Desde o design criativo inicial da marca até ao acabamento mais complexo: laminação aveludada, verniz localizado, fardamento completo bordado e fornecimento corporativo global.
              </p>
            </div>
            <div className="pt-6 border-t border-[#E2E8F0]/60 dark:border-slate-800/60 mt-6 flex items-center gap-1.5 text-[10px] font-mono font-bold text-[#00B4D8]">
              <CheckCircle2 className="w-3.5 h-3.5 text-[#00B4D8]" />
              EXCELÊNCIA INDUSTRIAL FARDADA
            </div>
          </motion.div>

        </motion.div>
      </div>
    </section>
  );
}
