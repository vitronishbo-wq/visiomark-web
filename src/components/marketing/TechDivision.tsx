import { motion } from 'motion/react';
import { Monitor, Printer, RefreshCw, Landmark, Globe, CheckSquare, ArrowUpRight } from 'lucide-react';

interface TechDivisionProps {
  setTab: (tab: string) => void;
}

export default function TechDivision({ setTab }: TechDivisionProps) {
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
        ease: [0.16, 1, 0.3, 1], // Custom premium ease-out
      },
    },
  };

  return (
    <section className="bg-gradient-to-b from-white dark:from-[#0B132B] via-slate-50 dark:via-[#1C2541]/50 to-white dark:to-[#0B132B] py-24 border-b border-[#E2E8F0]/65 dark:border-[#1C2541]/80 relative overflow-hidden transition-colors duration-300">
      {/* Background Soft Ambient Luminous Circles */}
      <div className="absolute right-1/4 top-1/2 -translate-y-1/2 w-[700px] h-[350px] rounded-full bg-[#00B4D8]/3 blur-[140px] pointer-events-none" />
      <div className="absolute left-10 bottom-0 w-[450px] h-[450px] rounded-full bg-[#00B4D8]/4 blur-[160px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10 space-y-16">
        {/* Title Block with clean design */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.65, ease: "easeOut" }}
          className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6"
        >
          <div className="space-y-4 max-w-2xl text-left font-sans">
            <span className="font-mono text-xs text-[#00B4D8] font-bold tracking-widest uppercase bg-[#00B4D8]/5 px-3 py-1.5 rounded-full border border-[#00B4D8]/10 inline-block">
              TECNOLOGIA & OPERAÇÕES
            </span>
            <h2 className="font-sans font-bold text-3xl sm:text-4xl text-[#0B132B] dark:text-white tracking-tight">
              Equipamentos & Tecnologia B2B
            </h2>
            <p className="font-sans text-sm sm:text-base text-slate-500 dark:text-slate-300 leading-relaxed font-light">
              Fornecemos suporte técnico, logística integrada de importação e um catálogo de alta performance focado na produtividade das grandes empresas angolanas.
            </p>
          </div>
          <div>
            <button
              onClick={() => {
                setTab('products');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="px-6 py-3.5 rounded-xl bg-[#0B132B] dark:bg-white text-white dark:text-[#0B132B] font-semibold text-xs hover:bg-[#1C2541] dark:hover:bg-slate-100 transition-[background-color,box-shadow] duration-300 flex items-center gap-2 cursor-pointer shrink-0 uppercase tracking-wider shadow-sm hover:shadow-md"
            >
              Consultar Catálogo B2B
              <ArrowUpRight className="w-4 h-4 text-[#00B4D8]" />
            </button>
          </div>
        </motion.div>

        {/* Premium Bento Grid Structure with Varying Column/Row Spans & Glassmorphism */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          className="grid grid-cols-1 md:grid-cols-6 auto-rows-fr gap-6"
        >

          {/* Division Card 1: Máquinas Gráficas - Wide Highlight Card (md:col-span-4, spans 2 rows) */}
          <motion.div
            variants={cardVariants}
            className="md:col-span-4 md:row-span-2 bg-white/60 dark:bg-[#1C2541]/60 backdrop-blur-md border border-white/80 dark:border-slate-800/80 hover:border-[#00B4D8]/35 rounded-3xl p-8 sm:p-10 relative overflow-hidden flex flex-col justify-between group transition-[border-color,box-shadow,background-color] duration-300 shadow-md shadow-slate-100/40 hover:shadow-xl text-left"
          >
            <div className="absolute top-0 right-0 w-48 h-48 rounded-full bg-[#00B4D8]/5 blur-3xl pointer-events-none" />
            <div className="space-y-6">
              <div className="flex items-center gap-4">
                <div className="w-13 h-13 rounded-2xl bg-white/90 dark:bg-[#0B132B] border border-[#E2E8F0] dark:border-slate-800 text-[#00B4D8] flex items-center justify-center shadow-sm group-hover:bg-[#0B132B] dark:group-hover:bg-white group-hover:text-white dark:group-hover:text-[#0B132B] transition-all duration-300">
                  <Printer className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-sans font-bold text-lg sm:text-xl text-[#0B132B] dark:text-white tracking-tight">
                    Máquinas Gráficas & Plotters Industriais
                  </h3>
                  <span className="text-[10px] font-mono text-[#00B4D8] font-bold uppercase tracking-wider">EFICIÊNCIA & CAPACIDADE PESADA</span>
                </div>
              </div>
              <p className="font-sans text-xs sm:text-sm text-slate-500 dark:text-slate-300 leading-relaxed font-light max-w-xl">
                Sistemas avançados de estampagem térmica sobre tecidos, plotters UV de alta performance, gravadoras de fresagem física e routers CNC/Laser para corte de precisão em acrílicos e placas de alta durabilidade.
              </p>

              {/* Graphical Specs List badges inside glass card */}
              <div className="flex flex-wrap gap-2 pt-4">
                <span className="bg-white/80 dark:bg-[#0B132B]/80 border border-[#E2E8F0]/60 dark:border-slate-800/70 px-3 py-1.5 rounded-xl text-[10px] font-mono text-slate-600 dark:text-slate-300 font-bold shadow-sm">DTF Industrial</span>
                <span className="bg-white/80 dark:bg-[#0B132B]/80 border border-[#E2E8F0]/60 dark:border-slate-800/70 px-3 py-1.5 rounded-xl text-[10px] font-mono text-slate-600 dark:text-slate-300 font-bold shadow-sm">UV Flatbeds</span>
                <span className="bg-white/80 dark:bg-[#0B132B]/80 border border-[#E2E8F0]/60 dark:border-slate-800/70 px-3 py-1.5 rounded-xl text-[10px] font-mono text-slate-600 dark:text-slate-300 font-bold shadow-sm">CNC Laser Routers</span>
                <span className="bg-white/80 dark:bg-[#0B132B]/80 border border-[#E2E8F0]/60 dark:border-slate-800/70 px-3 py-1.5 rounded-xl text-[10px] font-mono text-[#00B4D8] font-bold shadow-sm">Garantia Integrada</span>
              </div>
            </div>

            <div className="pt-6 border-t border-[#E2E8F0]/60 dark:border-slate-800/60 mt-8">
              <span
                onClick={() => {
                  setTab('products');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="text-xs font-mono font-bold text-slate-400 group-hover:text-[#00B4D8] transition-colors inline-flex items-center gap-1.5 cursor-pointer"
              >
                VER MAQUINARIA NO CATÁLOGO MÁSTER
                <ArrowUpRight className="w-3.5 h-3.5" />
              </span>
            </div>
          </motion.div>

          {/* Division Card 2: Equipamentos Tecnológicos (md:col-span-2) */}
          <motion.div
            variants={cardVariants}
            className="md:col-span-2 bg-white/60 dark:bg-[#1C2541]/60 backdrop-blur-md border border-white/80 dark:border-slate-800/80 hover:border-[#00B4D8]/35 rounded-3xl p-8 relative overflow-hidden flex flex-col justify-between group transition-[border-color,box-shadow,background-color] duration-300 shadow-md shadow-slate-100/40 hover:shadow-xl text-left"
          >
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-white/90 dark:bg-[#0B132B] border border-[#E2E8F0] dark:border-slate-800 text-[#00B4D8] flex items-center justify-center shadow-sm group-hover:bg-[#0B132B] dark:group-hover:bg-white group-hover:text-white dark:group-hover:text-[#0B132B] transition-all duration-300">
                <Monitor className="w-5.5 h-5.5" />
              </div>
              <h3 className="font-sans font-bold text-lg text-[#0B132B] dark:text-white tracking-tight">
                Computadores & Hardware TI
              </h3>
              <p className="font-sans text-xs sm:text-sm text-slate-500 dark:text-slate-300 leading-relaxed font-light">
                Computadores profissionais, computadores portáteis corporativos de alta performance e periféricos para faturamento AGT ou processamento de artes.
              </p>
            </div>
            <div className="pt-6 border-t border-[#E2E8F0]/60 dark:border-slate-800/60 mt-6 flex justify-between items-center text-[10px] font-mono font-bold text-slate-400 group-hover:text-[#0b132b] dark:group-hover:text-white transition-colors">
              <span>WORKSTATIONS OPERATIVAS</span>
              <span className="text-[#00B4D8] font-bold">DELL & HP</span>
            </div>
          </motion.div>

          {/* Division Card 3: Consumíveis Premium (md:col-span-2) */}
          <motion.div
            variants={cardVariants}
            className="md:col-span-2 bg-white/60 dark:bg-[#1C2541]/60 backdrop-blur-md border border-white/80 dark:border-slate-800/80 hover:border-[#00B4D8]/35 rounded-3xl p-8 relative overflow-hidden flex flex-col justify-between group transition-[border-color,box-shadow,background-color] duration-300 shadow-md shadow-slate-100/40 hover:shadow-xl text-left"
          >
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-white/90 dark:bg-[#0B132B] border border-[#E2E8F0] dark:border-slate-800 text-[#00B4D8] flex items-center justify-center shadow-sm group-hover:bg-[#0B132B] dark:group-hover:bg-white group-hover:text-white dark:group-hover:text-[#0B132B] transition-all duration-300">
                <RefreshCw className="w-5.5 h-5.5" />
              </div>
              <h3 className="font-sans font-bold text-lg text-[#0B132B] dark:text-white tracking-tight">
                Consumíveis Premium
              </h3>
              <p className="font-sans text-xs sm:text-sm text-slate-500 dark:text-slate-300 leading-relaxed font-light">
                Vinis adesivos de recorte de excelente fixação flexível, fitas de estampagem têxtil, rolos de filme DTF de alta transferência térmica e pigmentações.
              </p>
            </div>
            <div className="pt-6 border-t border-[#E2E8F0]/60 dark:border-slate-800/60 mt-6 flex justify-between items-center text-[10px] font-mono font-bold text-slate-400 group-hover:text-[#00B4D8] transition-colors">
              <span>ALTA DURABILIDADE</span>
              <span>QUALIDADE MÁXIMA</span>
            </div>
          </motion.div>

          {/* Division Card 4: Equipamentos de Escritório (md:col-span-2) */}
          <motion.div
            variants={cardVariants}
            className="md:col-span-2 bg-white/60 dark:bg-[#1C2541]/60 backdrop-blur-md border border-white/80 dark:border-slate-800/80 hover:border-[#00B4D8]/35 rounded-3xl p-8 relative overflow-hidden flex flex-col justify-between group transition-[border-color,box-shadow,background-color] duration-300 shadow-md shadow-slate-100/40 hover:shadow-xl text-left"
          >
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-white/90 dark:bg-[#0B132B] border border-[#E2E8F0] dark:border-slate-800 text-[#00B4D8] flex items-center justify-center shadow-sm group-hover:bg-[#0B132B] dark:group-hover:bg-white group-hover:text-white dark:group-hover:text-[#0B132B] transition-all duration-300">
                <CheckSquare className="w-5.5 h-5.5" />
              </div>
              <h3 className="font-sans font-bold text-lg text-[#0B132B] dark:text-white tracking-tight">
                Equipamentos de Escritório
              </h3>
              <p className="font-sans text-xs sm:text-sm text-slate-500 dark:text-slate-300 leading-relaxed font-light">
                Destruidoras de documentos de corte cruzado (padrão de segurança de dados), máquinas de plastificar rápidas e guilhotinas de carril.
              </p>
            </div>
            <div className="pt-6 border-t border-[#E2E8F0]/60 dark:border-slate-800/60 mt-6 flex justify-between items-center text-[10px] font-mono font-bold text-slate-400 group-hover:text-[#0b132b] dark:group-hover:text-white transition-colors">
              <span>SUPORTE ARQUIVÍTICO</span>
              <span className="text-[#00B4D8] font-bold">SEGURANÇA CORPORATIVA</span>
            </div>
          </motion.div>

          {/* Division Card 5: Importação (md:col-span-2) */}
          <motion.div
            variants={cardVariants}
            className="md:col-span-2 bg-white/60 dark:bg-[#1C2541]/60 backdrop-blur-md border border-white/80 dark:border-slate-800/80 hover:border-[#00B4D8]/35 rounded-3xl p-8 relative overflow-hidden flex flex-col justify-between group transition-[border-color,box-shadow,background-color] duration-300 shadow-md shadow-slate-100/40 hover:shadow-xl text-left"
          >
            <div className="absolute top-0 right-0 w-24 h-24 rounded-full bg-[#00B4D8]/3 blur-xl pointer-events-none" />
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-white/90 dark:bg-[#0B132B] border border-[#E2E8F0] dark:border-slate-800 text-[#00B4D8] flex items-center justify-center shadow-sm group-hover:bg-[#0B132B] dark:group-hover:bg-white group-hover:text-white dark:group-hover:text-[#0B132B] transition-all duration-300">
                <Globe className="w-5.5 h-5.5" />
              </div>
              <h3 className="font-sans font-bold text-lg text-[#0B132B] dark:text-white tracking-tight">
                Importação Alfandegária
              </h3>
              <p className="font-sans text-xs sm:text-sm text-slate-500 dark:text-slate-300 leading-relaxed font-light">
                Serviço llave-en-mano para importações autorizadas de peças industriais grandes e maquinaria pesada sob canais oficiais de importação direta de forma ágil.
              </p>
            </div>
            <div className="pt-6 border-t border-[#E2E8F0]/60 dark:border-slate-800/60 mt-6 flex justify-between items-center text-[10px] font-mono font-bold text-[#00B4D8]">
              <span>CANAIS CERTIFICADOS</span>
              <span className="text-slate-400 font-bold uppercase">Porta-a-Porta</span>
            </div>
          </motion.div>

          {/* Division Card 6: Revenda B2B (md:col-span-2) */}
          <motion.div
            variants={cardVariants}
            className="md:col-span-2 bg-white/60 dark:bg-[#1C2541]/60 backdrop-blur-md border border-white/80 dark:border-slate-800/80 hover:border-[#00B4D8]/35 rounded-3xl p-8 relative overflow-hidden flex flex-col justify-between group transition-[border-color,box-shadow,background-color] duration-300 shadow-md shadow-slate-100/40 hover:shadow-xl text-left"
          >
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-white/90 dark:bg-[#0B132B] border border-[#E2E8F0] dark:border-slate-800 text-[#00B4D8] flex items-center justify-center shadow-sm group-hover:bg-[#0B132B] dark:group-hover:bg-white group-hover:text-white dark:group-hover:text-[#0B132B] transition-all duration-300">
                <Landmark className="w-5.5 h-5.5" />
              </div>
              <h3 className="font-sans font-bold text-lg text-[#0B132B] dark:text-white tracking-tight">
                Rede de Revendedores
              </h3>
              <p className="font-sans text-xs sm:text-sm text-slate-500 dark:text-slate-300 leading-relaxed font-light">
                Disponibilização preferencial de faturas de revendedor com volumes e termos ajustados à tesouraria, com incentivo e descontos competitivos.
              </p>
            </div>
            <div className="pt-6 border-t border-[#E2E8F0]/60 dark:border-slate-800/60 mt-6 flex justify-between items-center text-[10px] font-mono font-bold text-slate-400 group-hover:text-[#0b132b] dark:group-hover:text-white transition-colors">
              <span>REVENDAS PARCEIRAS</span>
              <span className="text-[#00B4D8] font-bold">DESCONTOS ESCALONADOS</span>
            </div>
          </motion.div>

        </motion.div>
      </div>
    </section>
  );
}
