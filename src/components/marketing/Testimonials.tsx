import { useState, useEffect } from 'react';
import { Star, ChevronLeft, ChevronRight, Quote, Building2 } from 'lucide-react';
import { TESTIMONIALS_DATA, CLIENT_LOGOS } from '../../data/mockData';

export default function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0);

  const prevTestimonial = () => {
    setActiveIndex((prev) => (prev === 0 ? TESTIMONIALS_DATA.length - 1 : prev - 1));
  };

  const nextTestimonial = () => {
    setActiveIndex((prev) => (prev === TESTIMONIALS_DATA.length - 1 ? 0 : prev + 1));
  };

  // Auto-slide every 8 seconds
  useEffect(() => {
    const interval = setInterval(nextTestimonial, 8000);
    return () => clearInterval(interval);
  }, []);

  const active = TESTIMONIALS_DATA[activeIndex];

  return (
    <section className="bg-white dark:bg-[#0B132B] py-24 border-b border-[#E2E8F0] dark:border-[#1C2541]/70 relative overflow-hidden transition-colors duration-300">
      {/* Background Soft Glows */}
      <div className="absolute top-1/2 left-0 w-[300px] h-[300px] rounded-full bg-[#1C2541]/5 dark:bg-[#1C2541]/10 blur-[130px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10 space-y-24">
        {/* BLOCK 06: Testimonials Slider */}
        <div className="space-y-12">
          <div className="max-w-xl mx-auto text-center space-y-4">
            <span className="font-mono text-xs text-[#00B4D8] font-bold tracking-widest uppercase bg-[#00B4D8]/5 px-3 py-1.5 rounded-full border border-[#00B4D8]/10 inline-block">
              Voz de Quem Confia
            </span>
            <h2 className="font-sans font-bold text-3xl sm:text-4xl text-[#0B132B] dark:text-white tracking-tight">
              O que dizem os nossos clientes?
            </h2>
            <p className="font-sans text-sm text-slate-500 dark:text-slate-300 leading-relaxed font-light">
              Trabalhamos diariamente para elevar marcas angolanas com rigor industrial e sofisticação gráfica.
            </p>
          </div>

          <div className="max-w-4xl mx-auto relative px-6 md:px-12 py-10 rounded-3xl bg-white dark:bg-[#1C2541]/60 backdrop-blur-md border border-[#E2E8F0] dark:border-slate-800/80 shadow-md">
            <Quote className="absolute top-6 left-6 text-[#00B4D8]/10 w-20 h-20 -z-10" />

            {/* Testimonial Active Slider Display */}
            <div className="min-h-[220px] md:min-h-[180px] flex flex-col justify-between transition-all duration-500 text-left">
              <div className="space-y-6">
                <div className="flex gap-1 text-[#00B4D8]">
                  {[...Array(active.rating)].map((_, i) => (
                    <Star key={i} className="w-4.5 h-4.5 fill-[#00B4D8]" />
                  ))}
                </div>
                <p className="font-sans text-sm md:text-base text-[#0B132B] dark:text-slate-200 leading-relaxed italic">
                  "{active.text}"
                </p>
              </div>

              {/* Author info */}
              <div className="flex items-center gap-4 pt-6 border-t border-[#E2E8F0] dark:border-slate-800 mt-6">
                <img
                  src={active.avatar}
                  alt={active.name}
                  className="w-12 h-12 rounded-full object-cover border border-[#00B4D8]/30"
                  referrerPolicy="no-referrer"
                />
                <div className="text-left font-sans">
                  <span className="block text-sm font-bold text-[#0B132B] dark:text-white leading-none">
                    {active.name}
                  </span>
                  <span className="block text-[11px] text-slate-400 mt-1 uppercase tracking-widest leading-none font-mono">
                    {active.role} — {active.company}
                  </span>
                </div>
              </div>
            </div>

            {/* Sliders navigation buttons */}
            <div className="absolute right-6 bottom-8 flex gap-2">
              <button
                onClick={prevTestimonial}
                className="w-10 h-10 rounded-full border border-[#E2E8F0] dark:border-slate-800 hover:border-[#00B4D8] bg-white dark:bg-[#0B132B] hover:text-[#00B4D8] text-[#0B132B] dark:text-slate-200 flex items-center justify-center transition-all cursor-pointer shadow-sm hover:shadow-md"
                aria-label="Previous Testimonial"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                onClick={nextTestimonial}
                className="w-10 h-10 rounded-full border border-[#E2E8F0] dark:border-slate-800 hover:border-[#00B4D8] bg-white dark:bg-[#0B132B] hover:text-[#00B4D8] text-[#0B132B] dark:text-slate-200 flex items-center justify-center transition-all cursor-pointer shadow-sm hover:shadow-md"
                aria-label="Next Testimonial"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>

        {/* BLOCK 07: Client Logos */}
        <div className="space-y-8 text-center">
          <span className="font-mono text-[10px] text-slate-400 font-bold uppercase tracking-widest inline-flex items-center gap-2 bg-[#1C2541]/5 dark:bg-[#1C2541]/20 px-4 py-2 rounded-full border border-[#E2E8F0] dark:border-slate-800">
            <Building2 className="w-4 h-4 text-[#00B4D8]" />
            Grandes Marcas Escolhem a Visiomark
          </span>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-8 items-center justify-items-center opacity-90">
            {CLIENT_LOGOS.map((company) => (
              <div
                key={company.id}
                className="px-6 py-4 rounded-xl border border-[#E2E8F0] dark:border-slate-800/80 bg-white dark:bg-[#1C2541]/80 text-[#1C2541]/70 dark:text-slate-300 font-sans text-xs font-bold tracking-tight uppercase hover:text-[#00B4D8] dark:hover:text-[#00B4D8] hover:border-[#00B4D8]/20 dark:hover:border-[#00B4D8]/40 hover:bg-[#F8FAFC] dark:hover:bg-[#0B132B] transition-all cursor-pointer duration-300 w-full select-none text-center shadow-sm"
              >
                {company.name}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
