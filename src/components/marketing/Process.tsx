import { ShoppingCart, UploadCloud, FileCheck, Cpu, CheckCircle } from 'lucide-react';

export default function Process() {
  const steps = [
    {
      step: '1',
      icon: ShoppingCart,
      title: 'Escolha o Produto',
      desc: 'Navegue pelo nosso catálogo de produtos personalizáveis ou sugira um material específico que deseja encomendar.',
    },
    {
      step: '2',
      icon: UploadCloud,
      title: 'Envie a sua Arte / Logo',
      desc: 'Submeta o seu ficheiro de design ou rascunho. Se não tiver arte, a nossa divisão de Branding pode desenhá-la por si.',
    },
    {
      step: '3',
      icon: FileCheck,
      title: 'Aprovação Digital',
      desc: 'Enviamos-lhe um mockup digital em 3D realista para que possa visualizar como ficará o produto final antes da estampa.',
    },
    {
      step: '4',
      icon: Cpu,
      title: 'Produção Industrial',
      desc: 'Iniciamos o processo de estamparia térmica, bordado ou impressão de grande formato utilizando maquinaria moderna.',
    },
    {
      step: '5',
      icon: CheckCircle,
      title: 'Entrega Rápida',
      desc: 'A sua encomenda é rigorosamente embalada e disponibilizada para recolha ou enviada diretamente à sede da sua empresa.',
    },
  ];

  return (
    <section className="bg-white dark:bg-[#0B132B] py-24 relative overflow-hidden border-b border-[#E2E8F0] dark:border-[#1C2541]/70 transition-colors duration-300">
      {/* Background decoration line */}
      <div className="absolute top-[35%] left-[5%] right-[5%] h-px bg-gradient-to-r from-transparent via-[#E2E8F0] dark:via-[#1C2541]/50 to-transparent hidden lg:block" />

      <div className="max-w-7xl mx-auto px-6 relative z-10 space-y-16">
        <div className="max-w-2xl mx-auto text-center space-y-4">
          <span className="font-mono text-xs text-[#00B4D8] font-bold tracking-widest uppercase bg-[#00B4D8]/5 px-3 py-1.5 rounded-full border border-[#00B4D8]/10 inline-block">
            Passo a Passo
          </span>
          <h2 className="font-sans font-bold text-3xl sm:text-4xl text-[#0B132B] dark:text-white tracking-tight">
            Como funciona a Personalização?
          </h2>
          <p className="font-sans text-sm text-slate-500 dark:text-slate-300 leading-relaxed font-light">
            Acompanhe o nosso fluxo de trabalho seguro que garante a máxima precisão da sua marca desde o rascunho até à entrega.
          </p>
        </div>

        {/* Timeline steps grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
          {steps.map((item, index) => {
            const Icon = item.icon;
            return (
              <div key={index} className="flex flex-col items-center text-center space-y-4 relative group">
                {/* Step circle */}
                <div className="relative z-10 w-16 h-16 rounded-full bg-white dark:bg-[#1C2541] border border-[#E2E8F0] dark:border-slate-800 flex items-center justify-center text-[#0B132B] dark:text-slate-200 group-hover:bg-[#0B132B] dark:group-hover:bg-white group-hover:text-white dark:group-hover:text-[#0B132B] group-hover:scale-110 group-hover:shadow-[0_8px_20px_rgba(0,180,216,0.15)] transition-all duration-300">
                  <Icon className="w-5 h-5 animate-pulse group-hover:animate-none" />
                  <span className="absolute -top-1 -right-1 w-6 h-6 rounded-full bg-[#F8FAFC] dark:bg-[#0B132B] border border-[#E2E8F0] dark:border-slate-800 leading-none text-[10px] font-mono font-bold flex items-center justify-center text-[#0B132B] dark:text-slate-200 shadow-sm">
                    {item.step}
                  </span>
                </div>

                {/* Text */}
                <div className="space-y-2">
                  <h3 className="font-sans font-bold text-base text-[#0B132B] dark:text-white tracking-tight group-hover:text-[#00B4D8] transition-colors">
                    {item.title}
                  </h3>
                  <p className="font-sans text-xs text-slate-500 dark:text-slate-400 leading-relaxed px-2">
                    {item.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
