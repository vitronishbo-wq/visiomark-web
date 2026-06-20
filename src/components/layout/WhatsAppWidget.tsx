import React, { useState, useEffect } from 'react';
import { MessageSquare, Send, X, ShieldCheck, Sparkles, AlertCircle } from 'lucide-react';

export default function WhatsAppWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [customMsg, setCustomMsg] = useState('');
  const [showNotification, setShowNotification] = useState(false);

  // Play a soft notification pop after 5 seconds to invite WhatsApp contact
  useEffect(() => {
    const timer = setTimeout(() => {
      setShowNotification(true);
    }, 4500);
    return () => clearTimeout(timer);
  }, []);

  const whatsappPhone = '244925471378';

  const quickMessages = [
    { label: 'Pedir Orçamento', text: 'Olá! Gostaria de solicitar um orçamento para fardamentos, brindes ou papelaria corporativa.' },
    { label: 'Suporte Técnico', text: 'Olá! Preciso de assistência sobre equipamentos de impressão, DTF ou suprimentos.' },
    { label: 'Facturação AGT', text: 'Olá! Gostaria de saber mais sobre a impressão de blocos de facturação certificados pela AGT.' }
  ];

  const handleSendMessage = (messageText: string) => {
    const text = encodeURIComponent(messageText || 'Olá! Gostaria de conversar com a equipa de atendimento da Visiomark.');
    const whatsappUrl = `https://wa.me/${whatsappPhone}?text=${text}`;
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
    setIsOpen(false);
  };

  return (
    <div className="fixed bottom-6 right-6 z-[100] flex flex-col items-end gap-3 font-sans">
      
      {/* Expanded Interactive Chat Modal Card */}
      {isOpen && (
        <div 
          className="bg-white dark:bg-[#0B132B] border border-slate-200 dark:border-slate-800/80 rounded-3xl w-[340px] shadow-2xl overflow-hidden animate-scale-up" 
          id="whatsapp-chat-bubble"
        >
          {/* Header */}
          <div className="bg-gradient-to-r from-[#00B4D8] to-[#073B4C] p-5 text-white relative">
            <button 
              onClick={() => setIsOpen(false)}
              className="absolute top-4 right-4 text-white/80 hover:text-white hover:bg-white/10 p-1 rounded-full transition-colors cursor-pointer"
              aria-label="Minimizar chat"
            >
              <X className="w-4 h-4" />
            </button>
            
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center font-bold text-lg text-[#073B4C] shadow-md border-2 border-[#00B4D8] shrink-0">
                VM
              </div>
              <div>
                <h4 className="font-bold text-sm tracking-tight flex items-center gap-1.5">
                  Visiomark Suporte
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                </h4>
                <p className="text-[11px] text-slate-100 font-light mt-0.5">Huambo • Normalmente responde na hora</p>
              </div>
            </div>
          </div>

          {/* Quick Body Chat Message */}
          <div className="p-4 bg-slate-50 dark:bg-[#1C2541]/20 max-h-[280px] overflow-y-auto space-y-4">
            
            {/* Representative welcome bubble */}
            <div className="p-3 bg-white dark:bg-[#1C2541] rounded-2xl rounded-tl-none border border-slate-100 dark:border-slate-800 text-xs text-slate-600 dark:text-slate-300 shadow-sm leading-relaxed text-left">
              Olá! Seja muito bem-vindo à <strong className="text-[#00B4D8]">Visiomark</strong>. Como podemos acelerar o seu projeto corporativo no Huambo ou em outra província?
            </div>

            {/* Quick selectors triggers */}
            <div className="space-y-2 pt-2">
              <span className="block text-[10px] font-mono font-bold text-slate-400 uppercase tracking-widest text-left">Escolha um assunto:</span>
              <div className="flex flex-col gap-1.5">
                {quickMessages.map((msg, index) => (
                  <button
                    key={index}
                    onClick={() => handleSendMessage(msg.text)}
                    className="w-full text-left py-2 px-3 bg-white hover:bg-slate-50 dark:bg-[#1C2541]/50 dark:hover:bg-[#1C2541] border border-slate-200 dark:border-slate-800 hover:border-[#00B4D8]/65 dark:hover:border-[#00B4D8]/60 rounded-xl transition-all font-medium text-xs text-[#0B132B] dark:text-slate-200 flex items-center justify-between cursor-pointer group"
                  >
                    <span>{msg.label}</span>
                    <Send className="w-3 h-3 text-[#00B4D8] opacity-0 group-hover:opacity-100 transform translate-x-1 group-hover:translate-x-0 transition-all shrink-0 ml-1" />
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Direct Custom Input Form */}
          <div className="p-3 border-t border-slate-100 dark:border-slate-800/60 bg-white dark:bg-[#0B132B]">
            <form 
              onSubmit={(e) => {
                e.preventDefault();
                if (customMsg.trim()) {
                  handleSendMessage(customMsg);
                  setCustomMsg('');
                }
              }}
              className="flex gap-2"
            >
              <input
                type="text"
                placeholder="Escreva a sua mensagem..."
                value={customMsg}
                onChange={(e) => setCustomMsg(e.target.value)}
                className="flex-grow bg-slate-50 dark:bg-[#1C2541]/40 border border-slate-200 dark:border-slate-800 rounded-xl px-3 py-2 text-xs text-[#0B132B] dark:text-white placeholder-slate-400 focus:outline-none focus:border-[#00B4D8]"
                id="whatsapp-custom-input"
              />
              <button
                type="submit"
                disabled={!customMsg.trim()}
                className="bg-[#25D366] hover:bg-[#20ba59] active:scale-95 disabled:opacity-40 disabled:scale-100 text-white p-2 rounded-xl transition-all cursor-pointer shadow-md shrink-0 flex items-center justify-center"
                aria-label="Enviar para o WhatsApp"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
            <div className="flex items-center justify-center gap-1.5 mt-2.5 text-[9px] font-mono text-slate-400 uppercase tracking-widest text-center">
              <ShieldCheck className="w-3.5 h-3.5 text-[#00B4D8]" />
              Atendimento Comercial Directo
            </div>
          </div>
        </div>
      )}

      {/* Bubble Trigger (Floating Action Button) */}
      <div className="flex items-center gap-3 relative">
        
        {/* Subtle invite card popover */}
        {showNotification && !isOpen && (
          <div 
            onClick={() => {
              setIsOpen(true);
              setShowNotification(false);
            }}
            className="bg-white dark:bg-[#0B132B] border border-slate-200 dark:border-slate-800 rounded-2xl p-3 pr-8 shadow-xl text-left font-sans text-xs max-w-[210px] animate-fade-in relative cursor-pointer hover:border-[#00B4D8]"
            id="whatsapp-invite-toast"
          >
            <button
              onClick={(e) => {
                e.stopPropagation();
                setShowNotification(false);
              }}
              className="absolute top-2 right-2 text-slate-400 hover:text-slate-600 dark:hover:text-white p-0.5"
              aria-label="Fechar convite"
            >
              <X className="w-3 h-3" />
            </button>
            <span className="font-bold text-[#00B4D8] block">Atendimento Online</span>
            <p className="text-slate-500 dark:text-slate-300 mt-0.5 font-light leading-snug">Precisa de orçamento? Fale connosco por WhatsApp!</p>
          </div>
        )}

        {/* Primary Glowing Button */}
        <button
          onClick={() => {
            setIsOpen(!isOpen);
            setShowNotification(false);
          }}
          className="w-14 h-14 rounded-full bg-[#25D366] hover:bg-[#20ba59] text-white flex items-center justify-center shadow-2xl transition-all duration-300 hover:scale-105 active:scale-95 cursor-pointer relative group"
          aria-label="Contactar no WhatsApp"
          title="Fale Connosco no WhatsApp"
          id="whatsapp-floating-trigger"
        >
          {/* Pulsing outer rings for direct high visibility */}
          <span className="absolute inset-0 rounded-full bg-[#25D366]/35 animate-ping opacity-60 pointer-events-none" />
          <span className="absolute -inset-1.5 rounded-full border-2 border-emerald-400/20 group-hover:border-emerald-400/40 transition-colors pointer-events-none" />
          
          <MessageSquare className="w-6 h-6 fill-white stroke-[#25D366] group-hover:rotate-6 transition-transform" />

          {/* Badge indicator count */}
          {!isOpen && (
            <span className="absolute top-0 right-0 w-3.5 h-3.5 bg-red-500 rounded-full border-2 border-white dark:border-[#0B132B] flex items-center justify-center text-[8px] font-bold text-white z-10" />
          )}
        </button>
      </div>

    </div>
  );
}
