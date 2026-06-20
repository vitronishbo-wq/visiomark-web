import React, { useState } from 'react';
import { Mail, Phone, Globe, MapPin, Send, MessageSquare, Check, Sparkles, Map } from 'lucide-react';
import { SERVICES_DATA } from '../../data/mockData';

export default function ContactForm() {
  const [nome, setNome] = useState('');
  const [empresa, setEmpresa] = useState('');
  const [telefone, setTelefone] = useState('');
  const [email, setEmail] = useState('');
  const [selectedService, setSelectedService] = useState('');
  const [mensagem, setMensagem] = useState('');
  const [isSuccess, setIsSuccess] = useState(false);

  const flatServices = SERVICES_DATA.flatMap((cat) => cat.items.map((i) => i.title));

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();

    // Create the pre-filled message for WhatsApp (B2B integration)
    const whatsappBaseUrl = 'https://api.whatsapp.com/send';
    const recipientPhone = '244925471378'; // Target phone number from prompt
    
    const formattedMessage = `*Novo Contacto - VISIOMARK*%0A%0A` +
      `*Nome:* ${nome}%0A` +
      `*Empresa:* ${empresa || 'Particular'}%0A` +
      `*Telefone:* ${telefone}%0A` +
      `*E-mail:* ${email}%0A` +
      `*Serviço Pretendido:* ${selectedService || 'Consulta Geral'}%0A` +
      `*Mensagem:* ${mensagem}`;

    const finalUrl = `${whatsappBaseUrl}?phone=${recipientPhone}&text=${formattedMessage}`;
    
    // Open in new tab securely
    window.open(finalUrl, '_blank');

    setIsSuccess(true);
    // Reset inputs
    setNome('');
    setEmpresa('');
    setTelefone('');
    setEmail('');
    setSelectedService('');
    setMensagem('');

    setTimeout(() => {
      setIsSuccess(false);
    }, 6000);
  };
  return (
    <section className="bg-[#F8FAFC] pt-28 pb-20 min-h-screen text-[#0B132B] relative">
      <div className="absolute top-0 right-0 w-[450px] h-[450px] rounded-full bg-[#00B4D8]/3 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 space-y-16">
        
        {/* Header */}
        <div className="text-left space-y-4 max-w-2xl border-b border-[#E2E8F0] pb-8">
          <span className="font-mono text-xs text-[#00B4D8] font-bold tracking-widest uppercase">
            Canais de Comunicação
          </span>
          <h1 className="font-sans font-bold text-3xl sm:text-5xl text-[#0B132B] tracking-tight leading-none">
            Fale com a VISIOMARK
          </h1>
          <p className="font-sans text-sm sm:text-base text-[#1C2541]/70">
            Dúvidas, suporte B2B ou encomendas sob medida? Use o nosso formulário integrado ao WhatsApp para obter uma resposta imediata ou contacte-nos pelos meios tradicionais.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 font-sans">
          
          {/* Contacts + Map Column (Span 5) */}
          <div className="lg:col-span-5 space-y-8 text-left">
            <h3 className="font-mono text-xs font-bold text-[#00B4D8] uppercase tracking-wider pl-1.5">
              INFORMAÇÕES DIRECTAS
            </h3>

            <div className="space-y-6">
              {/* Phone contact */}
              <div className="flex items-start gap-4 p-5 rounded-2xl bg-white border border-[#E2E8F0] shadow-sm hover:shadow-md transition-all duration-200">
                <div className="w-10 h-10 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-[#0B132B] flex items-center justify-center shrink-0">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <span className="block text-[10px] font-mono text-slate-400 uppercase tracking-widest font-bold">
                    Terminal Telefónico
                  </span>
                  <a href="tel:+244925471378" className="block text-base sm:text-lg font-bold text-[#0B132B] hover:text-[#00B4D8] transition-colors mt-0.5">
                    +244 925 471 378
                  </a>
                </div>
              </div>

              {/* Email contact */}
              <div className="flex items-start gap-4 p-5 rounded-2xl bg-white border border-[#E2E8F0] shadow-sm hover:shadow-md transition-all duration-200">
                <div className="w-10 h-10 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-[#0B132B] flex items-center justify-center shrink-0">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <span className="block text-[10px] font-mono text-slate-400 uppercase tracking-widest font-bold">
                    E-mail Oficial
                  </span>
                  <a href="mailto:info@visiomark.co.ao" className="block text-base sm:text-lg font-bold text-[#0B132B] hover:text-[#00B4D8] transition-colors mt-0.5">
                    info@visiomark.co.ao
                  </a>
                </div>
              </div>

              {/* Website */}
              <div className="flex items-start gap-4 p-5 rounded-2xl bg-white border border-[#E2E8F0] shadow-sm hover:shadow-md transition-all duration-200">
                <div className="w-10 h-10 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-[#0B132B] flex items-center justify-center shrink-0">
                  <Globe className="w-5 h-5" />
                </div>
                <div>
                  <span className="block text-[10px] font-mono text-slate-400 uppercase tracking-widest font-bold">
                    Domínio Digital
                  </span>
                  <a href="http://www.visiomark.co.ao" target="_blank" rel="noopener noreferrer" className="block text-base sm:text-lg font-bold text-[#0B132B] hover:text-[#00B4D8] transition-colors mt-0.5">
                    www.visiomark.co.ao
                  </a>
                </div>
              </div>

              {/* Sede Address */}
              <div className="flex items-start gap-4 p-5 rounded-2xl bg-white border border-[#E2E8F0] shadow-sm hover:shadow-md transition-all duration-200">
                <div className="w-10 h-10 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-[#0B132B] flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <span className="block text-[10px] font-mono text-slate-400 uppercase tracking-widest font-bold">
                    Localização Física / Sede
                  </span>
                  <span className="block text-sm sm:text-base font-bold text-[#0B132B] mt-1 leading-relaxed">
                    Huambo, Cidade Alta, Avenida Norton de Matos, Prédio dos Soviéticos
                  </span>
                </div>
              </div>
            </div>

            {/* BLOCK 05 (Map placeholder area built professionally with styled graphic elements) */}
            <div className="space-y-3 font-sans pt-4">
              <span className="text-[10px] font-mono text-slate-400 uppercase tracking-widest flex items-center gap-1.5 font-bold">
                <Map className="w-4 h-4 text-[#00B4D8]" />
                Visualização de Mapa Geográfico
              </span>
              
              <div className="rounded-2xl border border-[#E2E8F0] bg-white p-6 flex flex-col justify-between h-56 relative overflow-hidden shadow-sm hover:shadow-md transition-all">
                <div className="absolute top-0 right-0 w-44 h-44 rounded-full bg-[#00B4D8]/10 blur-3xl pointer-events-none" />
                
                <div className="space-y-2">
                  <span className="text-xs font-mono font-bold text-[#00B4D8] uppercase tracking-widest">
                    ZONA ALTA — HUAMBO
                  </span>
                  <h4 className="text-sm font-semibold text-[#0B132B] leading-normal">
                    Cruzamento Avenida Norton de Matos com Rua Dr. Alberto Cardoso
                  </h4>
                  <p className="text-[11px] text-slate-500 leading-relaxed font-light">
                    Prédio dos Soviéticos, R/C Central. Junto à Biblioteca Municipal do Huambo.
                  </p>
                </div>

                <div className="pt-4 border-t border-[#E2E8F0] flex items-center justify-between text-xs">
                  <span className="font-mono text-[10.5px] text-slate-400">
                    S 12° 46' 18" | E 15° 44' 9"
                  </span>
                  <a
                    href="https://maps.google.com/?q=Huambo,+Avenida+Norton+de+Matos"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-3.5 py-1.5 rounded-lg bg-[#0B132B] text-white font-bold text-[10.5px] uppercase tracking-wider hover:bg-[#1C2541] transition-colors"
                  >
                    Abrir no GPS
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Message Form (Span 7) */}
          <div className="lg:col-span-7 bg-white border border-[#E2E8F0] rounded-3xl p-6 sm:p-10 text-left relative overflow-hidden shadow-sm">
            <div className="absolute top-0 right-0 w-64 h-64 rounded-full bg-[#00B4D8]/2 blur-[60px] pointer-events-none" />
            
            <div className="space-y-2 mb-8">
              <h3 className="font-sans font-bold text-xl sm:text-2xl text-[#0B132B] tracking-tight">
                Submeter Pedido Digital
              </h3>
              <p className="text-xs sm:text-sm text-slate-500 select-none leading-relaxed">
                Preencha os campos abaixo. Ao enviar, preparará de forma totalmente segura a sua mensagem personalizada para disparo instantâneo no nosso WhatsApp de Atendimento.
              </p>
            </div>

            <form onSubmit={handleSendMessage} className="space-y-6">
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {/* Nome */}
                <div className="space-y-2 text-left">
                  <label htmlFor="form-nome" className="block text-xs font-mono font-bold text-[#0B132B] uppercase tracking-wider">
                    Nome Completo / Representante *
                  </label>
                  <input
                    id="form-nome"
                    type="text"
                    required
                    value={nome}
                    onChange={(e) => setNome(e.target.value)}
                    placeholder="Ex: João Faustino"
                    className="w-full bg-[#F8FAFC] border border-[#E2E8F0] rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#00B4D8] focus:ring-1 focus:ring-[#00B4D8] text-[#0B132B]"
                  />
                </div>

                {/* Empresa */}
                <div className="space-y-2 text-left">
                  <label htmlFor="form-empresa" className="block text-xs font-mono font-bold text-[#0B132B] uppercase tracking-wider">
                    Empresa / Organização
                  </label>
                  <input
                    id="form-empresa"
                    type="text"
                    value={empresa}
                    onChange={(e) => setEmpresa(e.target.value)}
                    placeholder="Ex: Luanda Foods, LDA"
                    className="w-full bg-[#F8FAFC] border border-[#E2E8F0] rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#00B4D8] focus:ring-1 focus:ring-[#00B4D8] text-[#0B132B]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {/* Telefone */}
                <div className="space-y-2 text-left">
                  <label htmlFor="form-telefone" className="block text-xs font-mono font-bold text-[#0B132B] uppercase tracking-wider">
                    Terminal de Telefone / WhatsApp *
                  </label>
                  <input
                    id="form-telefone"
                    type="tel"
                    required
                    value={telefone}
                    onChange={(e) => setTelefone(e.target.value)}
                    placeholder="Ex: +244 925 471 378"
                    className="w-full bg-[#F8FAFC] border border-[#E2E8F0] rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#00B4D8] focus:ring-1 focus:ring-[#00B4D8] text-[#0B132B]"
                  />
                </div>

                {/* E-mail */}
                <div className="space-y-2 text-left">
                  <label htmlFor="form-email" className="block text-xs font-mono font-bold text-[#0B132B] uppercase tracking-wider">
                    Endereço de Correio Electrónico *
                  </label>
                  <input
                    id="form-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Ex: correio@empresa.com"
                    className="w-full bg-[#F8FAFC] border border-[#E2E8F0] rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#00B4D8] focus:ring-1 focus:ring-[#00B4D8] text-[#0B132B]"
                  />
                </div>
              </div>

              {/* Dynamic Service Choice Dropdown */}
              <div className="space-y-2 text-left">
                <label htmlFor="form-servico" className="block text-xs font-mono font-bold text-[#0B132B] uppercase tracking-wider">
                  Que Serviço ou Categoria Deseja?
                </label>
                <select
                  id="form-servico"
                  value={selectedService}
                  onChange={(e) => setSelectedService(e.target.value)}
                  className="w-full bg-[#F8FAFC] border border-[#E2E8F0] rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#00B4D8] focus:ring-1 focus:ring-[#00B4D8] text-[#0B132B] appearance-none cursor-pointer"
                >
                  <option value="" disabled className="text-slate-400">Escolha uma opção profissional...</option>
                  {flatServices.map((service, idx) => (
                    <option key={idx} value={service} className="bg-white text-[#0B132B]">
                      {service}
                    </option>
                  ))}
                  <option value="Suporte Técnico / Suprimentos B2B" className="bg-white text-[#0B132B]">Suporte Técnico / Suprimentos B2B</option>
                  <option value="Outro Assunto / Parcerias" className="bg-white text-[#0B132B]">Outro Assunto / Parcerias</option>
                </select>
              </div>

              {/* Mensagem */}
              <div className="space-y-2 text-left">
                <label htmlFor="form-mensagem" className="block text-xs font-mono font-bold text-[#0B132B] uppercase tracking-wider">
                  Especificações do Detalhe da Mensagem *
                </label>
                <textarea
                  id="form-mensagem"
                  rows={4}
                  required
                  value={mensagem}
                  onChange={(e) => setMensagem(e.target.value)}
                  placeholder="Descreva as quantidades, materiais ou as suas dúvidas gerais detalhadamente para podermos agilizar o atendimento..."
                  className="w-full bg-[#F8FAFC] border border-[#E2E8F0] rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#00B4D8] focus:ring-1 focus:ring-[#00B4D8] text-[#0B132B] placeholder-slate-400 resize-none"
                />
              </div>

              {/* Action trigger button */}
              <button
                type="submit"
                className="w-full py-4 rounded-xl bg-[#0B132B] hover:bg-[#1C2541] text-white font-bold text-sm transition-all duration-300 shadow-md flex items-center justify-center gap-2 cursor-pointer"
              >
                <MessageSquare className="w-4 h-4" />
                ENVIAR SEGURO POR WHATSAPP
              </button>

              {/* Success Notification Alert banner */}
              {isSuccess && (
                <div className="p-4 rounded-xl bg-[#00B4D8]/10 border border-[#00B4D8]/30 text-[#00B4D8] text-xs font-sans flex items-center gap-2 animate-pulse mt-4">
                  <Check className="w-4 h-4 shrink-0" />
                  <span>Sua mensagem foi gerada e redirecionada para o nosso WhatsApp. Se preferir ligue para <strong>+244 925 471 378</strong>!</span>
                </div>
              )}
            </form>
          </div>

        </div>
      </div>
    </section>
  );
}
