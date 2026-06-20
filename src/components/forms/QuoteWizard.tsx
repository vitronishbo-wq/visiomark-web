import React, { useState, useEffect } from 'react';
import { SERVICES_DATA, PRODUCTS_DATA } from '../../data/mockData';
import { 
  Check, 
  ArrowRight, 
  ArrowLeft, 
  FileText, 
  ShoppingCart, 
  Upload, 
  CircleUser, 
  Sparkles, 
  Info, 
  Calculator, 
  CheckCircle2,
  Trash2
} from 'lucide-react';

interface QuoteWizardProps {
  preselectedService?: string;
  preselectedProduct?: string;
}

export default function QuoteWizard({ preselectedService, preselectedProduct }: QuoteWizardProps) {
  // Wizard steps: 1. Serviço, 2. Quantidade, 3. Upload/Arte, 4. Dados Contacto, 5. Resumo
  const [currentStep, setCurrentStep] = useState(1);
  
  // Step 1 State: Service/Product choice
  const [serviceType, setServiceType] = useState<string>('');
  
  // Step 2 State: Quantities
  const [quantity, setQuantity] = useState<number>(50);
  const [clientNotes, setClientNotes] = useState<string>('');

  // Step 3 State: Upload simulation
  const [fileName, setFileName] = useState<string>('');
  const [fileSize, setFileSize] = useState<string>('');
  const [isDragging, setIsDragging] = useState(false);

  // Step 4 State: Contact credentials
  const [nom, setNom] = useState('');
  const [phone, setPhone] = useState('');
  const [mail, setMail] = useState('');
  const [comp, setComp] = useState('');

  // Lifecycle to handle pre-filled routing variables from other views
  useEffect(() => {
    if (preselectedService) {
      setServiceType(preselectedService);
      setCurrentStep(1); // Set directly to step 1
    } else if (preselectedProduct) {
      setServiceType(preselectedProduct);
      setCurrentStep(1);
    }
  }, [preselectedService, preselectedProduct]);

  // Unified lists of options
  const allServicesOptions = [
    ...SERVICES_DATA.flatMap((cat) => cat.items.map((i) => ({ title: i.title, min: 10, unit: 'unidades' }))),
    ...PRODUCTS_DATA.map((p) => ({ title: p.title, min: p.minQuantity, unit: 'unidades' })),
  ];

  const matchedOption = allServicesOptions.find(o => o.title === serviceType) || { title: serviceType, min: 10, unit: 'unidades' };

  // Sync range min dynamically when service type updates
  useEffect(() => {
    if (matchedOption) {
      setQuantity(matchedOption.min);
    }
  }, [serviceType]);

  // Simulated Pricing Algorithm (Highly Premium Frontend Simulation!)
  const calculateSimulatedPrice = () => {
    // Basic coefficients
    let basePieceValue = 1500; // in Kwanza (AOA)
    if (serviceType.toLowerCase().includes('t-shirt') || serviceType.toLowerCase().includes('fole')) {
      basePieceValue = 5500;
    } else if (serviceType.toLowerCase().includes('caneca') || serviceType.toLowerCase().includes('chávena')) {
      basePieceValue = 3500;
    } else if (serviceType.toLowerCase().includes('boné')) {
      basePieceValue = 4000;
    } else if (serviceType.toLowerCase().includes('lona') || serviceType.toLowerCase().includes('outdoor')) {
      basePieceValue = 12000;
    } else if (serviceType.toLowerCase().includes('acrílico') || serviceType.toLowerCase().includes('placa')) {
      basePieceValue = 25000;
    } else if (serviceType.toLowerCase().includes('logomarca') || serviceType.toLowerCase().includes('branding')) {
      basePieceValue = 75000; // design is set flat
    } else if (serviceType.toLowerCase().includes('máquina') || serviceType.toLowerCase().includes('plotter')) {
      basePieceValue = 850000;
    }

    // Volume discount factor: more items, cheaper price per unit
    const discountFactor = quantity > 500 ? 0.65 : quantity > 100 ? 0.75 : quantity > 50 ? 0.85 : 1.0;
    
    // Flat branding is fixed
    if (serviceType.toLowerCase().includes('logomarca') || serviceType.toLowerCase().includes('branding')) {
      return basePieceValue;
    }

    return Math.round(basePieceValue * quantity * discountFactor);
  };

  const estimatedPrice = calculateSimulatedPrice();

  // Simulated file drop handlers
  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      const file = e.dataTransfer.files[0];
      setFileName(file.name);
      setFileSize((file.size / (1024 * 1024)).toFixed(2) + ' MB');
    }
  };

  const handleManualFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      const file = e.target.files[0];
      setFileName(file.name);
      setFileSize((file.size / (1024 * 1024)).toFixed(2) + ' MB');
    }
  };

  const handleResetFile = () => {
    setFileName('');
    setFileSize('');
  };

  // WhatsApp click triggers
  const submitFinalQuote = () => {
    const phoneRecipient = '244925471378';
    const whatsappBase = 'https://api.whatsapp.com/send';

    const textPayload = `*Pedido de Orçamento Profissional - VISIOMARK*%0A%0A` +
      `*1. Configurações da Encomenda:*%0A` +
      `- *Serviço/Produto:* ${serviceType}%0A` +
      `- *Quantidade:* ${quantity} unidades%0A` +
      `- *Estrapolação Estimada:* ~${estimatedPrice.toLocaleString('pt-AO')} AOA%0A%0A` +
      `*2. Detalhes de Design / Anexo:*%0A` +
      `- *Ficheiro de Logótipo:* ${fileName ? `${fileName} (${fileSize})` : 'A enviar por chat'}%0A` +
      `- *Observações:* ${clientNotes || 'Nenhuma'}%0A%0A` +
      `*3. Contactos do Requerente:*%0A` +
      `- *Nome:* ${nom}%0A` +
      `- *Empresa:* ${comp || 'Particular'}%0A` +
      `- *E-mail:* ${mail}%0A` +
      `- *Telefone:* ${phone}%0A%0A` +
      `_Pre-visualizado via simulador visiomark.co.ao_`;

    window.open(`${whatsappBase}?phone=${phoneRecipient}&text=${textPayload}`, '_blank');
  };

  const nextStep = () => {
    if (currentStep < 5) setCurrentStep(currentStep + 1);
  };

  const prevStep = () => {
    if (currentStep > 1) setCurrentStep(currentStep - 1);
  };

  // Validations per step (ensure proper UX bounds)
  const isNextDisabled = () => {
    if (currentStep === 1) return !serviceType;
    if (currentStep === 4) return !nom || !phone || !mail;
    return false;
  };

  return (
    <section className="bg-[#F8FAFC] pt-28 pb-20 min-h-screen text-[#0B132B] relative">
      <div className="absolute top-0 left-[-10%] w-[500px] h-[500px] rounded-full bg-[#1C2541]/5 blur-[135px] pointer-events-none" />

      <div className="max-w-4xl mx-auto px-6 space-y-12">
        {/* Header Title */}
        <div className="text-left space-y-4 max-w-2xl border-b border-[#E2E8F0] pb-8">
          <span className="font-mono text-xs text-[#00B4D8] font-bold tracking-widest uppercase flex items-center gap-1.5">
            <Calculator className="w-4 h-4" />
            Simulador de Cotação Dinâmica B2B
          </span>
          <h1 className="font-sans font-bold text-3xl sm:text-5xl text-[#0B132B] tracking-tight leading-none">
            Solicitar Orçamento
          </h1>
          <p className="font-sans text-sm sm:text-base text-[#1C2541]/70">
            Descubra as estimativas de custos de forma digital e transparente. Finalize em 5 etapas rápidas enviando diretamente para a nossa equipa operacional de produção.
          </p>
        </div>

        {/* Progress Tracker Horizontal Indicators bar */}
        <div className="grid grid-cols-5 gap-2 text-center" id="wizard-progress-bar">
          {[
            { step: 1, label: 'Serviço' },
            { step: 2, label: 'Quantidade' },
            { step: 3, label: 'Arte / Anexo' },
            { step: 4, label: 'Contacto' },
            { step: 5, label: 'Resumo' },
          ].map((item) => (
            <div key={item.step} className="space-y-2">
              <div className={`h-1.5 rounded-full transition-all duration-300 ${
                currentStep >= item.step ? 'bg-[#0B132B]' : 'bg-slate-200'
              }`} />
              <span className={`block text-[10px] font-mono uppercase tracking-wider font-bold hidden sm:block ${
                currentStep === item.step ? 'text-[#00B4D8]' : 'text-slate-400'
              }`}>
                {item.label}
              </span>
            </div>
          ))}
        </div>

        {/* Wizard Main Container Panel (Stripe-like Card layout) */}
        <div className="bg-white border border-[#E2E8F0] rounded-3xl p-6 sm:p-10 shadow-sm relative overflow-hidden">
          
          {/* STEP 1: Choose Service Item */}
          {currentStep === 1 && (
            <div className="space-y-6 text-left animate-fade-in">
              <div className="space-y-1">
                <span className="font-mono text-[9px] text-[#00B4D8] uppercase tracking-widest font-bold">Etapa 1 / 5</span>
                <h3 className="text-xl font-bold text-[#0B132B] tracking-tight">Que serviço gráfico ou produto corporativo deseja cotar?</h3>
                <p className="text-xs text-slate-500 font-light">Selecione uma das opções listadas abaixo para carregar as quantidades mínimas de lote.</p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-h-[380px] overflow-y-auto pr-2 border-t border-b border-[#E2E8F0] py-4" id="wizard-select-services">
                {allServicesOptions.map((opt, i) => {
                  const isSelected = serviceType === opt.title;
                  return (
                    <div
                      key={i}
                      onClick={() => setServiceType(opt.title)}
                      className={`p-4 rounded-xl border transition-all cursor-pointer flex items-center justify-between ${
                        isSelected
                          ? 'border-[#00B4D8] bg-[#00B4D8]/5 shadow-sm'
                          : 'border-[#E2E8F0] bg-[#F8FAFC] hover:border-[#1C2541]/40 hover:bg-white'
                      }`}
                    >
                      <div className="space-y-1">
                        <span className="block text-sm font-bold text-[#0B132B] leading-tight">
                          {opt.title}
                        </span>
                        <span className="block text-[10px] font-mono text-slate-400 uppercase tracking-widest">
                          Mínimo: {opt.min} unidades
                        </span>
                      </div>
                      
                      <div className={`w-5 h-5 rounded-full border flex items-center justify-center shrink-0 ${
                        isSelected ? 'border-[#00B4D8] bg-[#00B4D8]' : 'border-slate-300'
                      }`}>
                        {isSelected && <Check className="w-3 h-3 text-[#0B132B] stroke-[3]" />}
                      </div>
                    </div>
                  );
                })}
              </div>

              {serviceType && (
                <div className="p-3.5 rounded-xl bg-[#00B4D8]/10 border border-[#00B4D8]/30 font-sans text-xs flex gap-2 text-slate-700 items-start">
                  <Info className="w-4 h-4 text-[#00B4D8] shrink-0 mt-0.5" />
                  <p>Selecionado com sucesso: <strong>{serviceType}</strong>. Clique em Próximo para definir as quantidades.</p>
                </div>
              )}
            </div>
          )}

          {/* STEP 2: Choose quantity and specs notes */}
          {currentStep === 2 && (
            <div className="space-y-6 text-left animate-fade-in">
              <div className="space-y-1">
                <span className="font-mono text-[9px] text-[#00B4D8] uppercase tracking-widest font-bold">Etapa 2 / 5</span>
                <h3 className="text-xl font-bold text-[#0B132B] tracking-tight">Especifique a quantidade pretendida</h3>
                <p className="text-xs text-[#00B4D8] uppercase tracking-wide font-mono mt-1">Serviço: {serviceType}</p>
              </div>

              <div className="space-y-8 pt-4">
                {/* Visual Number display */}
                <div className="bg-[#F8FAFC] border border-[#E2E8F0] rounded-2xl p-6 text-center space-y-2 relative text-[#0B132B]">
                  <span className="block text-[9px] font-mono text-slate-400 uppercase tracking-widest">Quantidade Escolhida</span>
                  <span className="block text-4xl font-mono font-extrabold text-[#0B132B]">
                    {quantity}
                  </span>
                  <span className="block text-xs uppercase tracking-wider font-mono text-slate-400">Unidades</span>
                  
                  {quantity < matchedOption.min && (
                    <div className="absolute top-2 right-4 bg-red-500/10 border border-red-200 text-red-500 text-[9px] px-2 py-0.5 rounded-full font-mono">
                      Abaixo da Qtd Mínima ({matchedOption.min})
                    </div>
                  )}
                </div>

                {/* Range bar slider selector input */}
                <div className="space-y-2">
                  <div className="flex justify-between text-xs font-mono text-slate-400">
                    <span>{matchedOption.min} (Min)</span>
                    <span>1000 (Lote Grande)</span>
                  </div>
                  <input
                    type="range"
                    min={matchedOption.min}
                    max={1000}
                    step={10}
                    value={quantity}
                    onChange={(e) => setQuantity(Number(e.target.value))}
                    className="w-full h-2 rounded-lg appearance-none bg-slate-200 accent-[#00B4D8] cursor-pointer"
                    id="wizard-range-slider"
                  />
                </div>

                {/* Simulated Pricing Dynamic feedback banner */}
                <div className="p-5 rounded-2xl bg-[#00B4D8]/5 border border-[#00B4D8]/20 flex items-center justify-between">
                  <div className="space-y-1">
                    <span className="text-xs text-slate-500 font-sans block">Estimativa de Preço da Peça / Tiragem:</span>
                    <span className="text-[10px] text-slate-400 font-mono block">Volume Descontado Aplicado</span>
                  </div>
                  <div className="text-right">
                    <span className="text-2xl font-mono font-bold text-[#0B132B]">
                      ~ {estimatedPrice.toLocaleString('pt-AO')}
                    </span>
                    <span className="text-xs font-mono text-[#00B4D8] ml-1.5 uppercase font-bold">AOA</span>
                  </div>
                </div>

                {/* Notes/Instructions */}
                <div className="space-y-2">
                  <label htmlFor="wizard-notes" className="block text-xs font-mono font-bold text-[#0B132B] uppercase tracking-wider">
                    Instruções Especiais de Acabamento (Opcional)
                  </label>
                  <textarea
                    id="wizard-notes"
                    rows={3}
                    value={clientNotes}
                    onChange={(e) => setClientNotes(e.target.value)}
                    placeholder="Ex: Gostaria de verniz localizado nos cartões de visita, ou logo bordado em tamanho médio nos bonés..."
                    className="w-full bg-[#F8FAFC] border border-[#E2E8F0] rounded-xl px-4 py-3 text-xs sm:text-sm text-[#0B132B] focus:outline-none focus:border-[#00B4D8] resize-none placeholder-slate-400"
                  />
                </div>
              </div>
            </div>
          )}

          {/* STEP 3: Simulated Logo File Upload */}
          {currentStep === 3 && (
            <div className="space-y-6 text-left animate-fade-in">
              <div className="space-y-1">
                <span className="font-mono text-[9px] text-[#00B4D8] uppercase tracking-widest font-bold">Etapa 3 / 5</span>
                <h3 className="text-xl font-bold text-[#0B132B] tracking-tight">Envie sua Arte ou Logotipo para Amostra</h3>
                <p className="text-xs text-slate-500 font-light">Se já possuir um logotipo vetorial (.pdf, .ai, .png, .jpg), faça uma simulação de envio abaixo.</p>
              </div>

              {/* Drag and Drop area */}
              <div className="pt-4">
                <div
                  onDragOver={handleDragOver}
                  onDragLeave={handleDragLeave}
                  onDrop={handleDrop}
                  className={`border-2 border-dashed rounded-3xl p-10 text-center space-y-4 transition-all duration-300 relative ${
                    isDragging
                      ? 'border-[#00B4D8] bg-[#00B4D8]/5'
                      : 'border-slate-300 hover:border-[#00B4D8]/40 bg-[#F8FAFC]'
                  }`}
                >
                  <input
                    type="file"
                    id="manual-file-selector"
                    onChange={handleManualFile}
                    accept=".pdf,.ai,.jpg,.png,.jpeg"
                    className="absolute inset-0 opacity-0 cursor-pointer w-full h-full"
                  />

                  <Upload className="w-12 h-12 text-[#1C2541]/30 mx-auto" />
                  
                  <div className="space-y-2">
                    <p className="font-sans text-sm text-slate-600">
                      Arraste o arquivo ou <span className="text-[#00B4D8] font-semibold underline cursor-pointer">clique aqui</span> para pesquisar no computador
                    </p>
                    <p className="text-xs text-slate-400 font-mono">
                      Suporta PDF, JPG, PNG, AI até 25MB
                    </p>
                  </div>
                </div>
              </div>

              {/* Uploaded File display */}
              {fileName && (
                <div className="p-4 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] flex justify-between items-center animate-fade-in">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-lg bg-[#00B4D8]/10 text-[#00B4D8] flex items-center justify-center shrink-0">
                      <FileText className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="block text-xs font-bold text-[#0B132B] truncate max-w-[200px] sm:max-w-xs">{fileName}</span>
                      <span className="block text-[10px] text-slate-400 font-mono">{fileSize} — Pronto a processar</span>
                    </div>
                  </div>
                  <button
                    onClick={handleResetFile}
                    className="text-red-500 hover:text-red-600 transition-colors p-2 cursor-pointer"
                    aria-label="Remove uploaded file"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              )}

              <div className="p-3.5 rounded-xl bg-amber-500/5 border border-amber-500/10 font-sans text-xs text-amber-800 leading-snug">
                <strong>💡 Nota do Designer:</strong> Se não tiver um logotipo pronto, a nossa Divisão de Identidade Visual pode projetar todo o branding de raiz por si. Basta prosseguir e deixar notas no resumo!
              </div>
            </div>
          )}

          {/* STEP 4: Contact details */}
          {currentStep === 4 && (
            <div className="space-y-6 text-left animate-fade-in">
              <div className="space-y-1">
                <span className="font-mono text-[9px] text-[#00B4D8] uppercase tracking-widest font-bold">Etapa 4 / 5</span>
                <h3 className="text-xl font-bold text-[#0B132B] tracking-tight">Insira os dados para contacto posterior</h3>
                <p className="text-xs text-slate-500 font-light">Precisamos desses dados corporativos para enviar o orçamento por PDF oficial timbrado.</p>
              </div>

              <div className="space-y-5 pt-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="space-y-2">
                    <label htmlFor="cred-nom" className="block text-xs font-mono font-bold text-[#0B132B] uppercase tracking-wider">Nome Completo *</label>
                    <input
                      id="cred-nom"
                      type="text"
                      required
                      value={nom}
                      onChange={(e) => setNom(e.target.value)}
                      placeholder="Ex: Valter de Almeida"
                      className="w-full bg-[#F8FAFC] border border-[#E2E8F0] rounded-xl px-4 py-3 text-sm text-[#0B132B] focus:outline-none focus:border-[#00B4D8]"
                    />
                  </div>

                  <div className="space-y-2">
                    <label htmlFor="cred-comp" className="block text-xs font-mono font-bold text-[#0B132B] uppercase tracking-wider">Empresa / Particular</label>
                    <input
                      id="cred-comp"
                      type="text"
                      value={comp}
                      onChange={(e) => setComp(e.target.value)}
                      placeholder="Ex: Sul Construções, LDA"
                      className="w-full bg-[#F8FAFC] border border-[#E2E8F0] rounded-xl px-4 py-3 text-sm text-[#0B132B] focus:outline-none focus:border-[#00B4D8]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="space-y-2">
                    <label htmlFor="cred-phone" className="block text-xs font-mono font-bold text-[#0B132B] uppercase tracking-wider">Telefone / WhatsApp *</label>
                    <input
                      id="cred-phone"
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="Ex: +244 925 471 378"
                      className="w-full bg-[#F8FAFC] border border-[#E2E8F0] rounded-xl px-4 py-3 text-sm text-[#0B132B] focus:outline-none focus:border-[#00B4D8]"
                    />
                  </div>

                  <div className="space-y-2">
                    <label htmlFor="cred-mail" className="block text-xs font-mono font-bold text-[#0B132B] uppercase tracking-wider">Email Executivo *</label>
                    <input
                      id="cred-mail"
                      type="email"
                      required
                      value={mail}
                      onChange={(e) => setMail(e.target.value)}
                      placeholder="Ex: contato@empresa.com"
                      className="w-full bg-[#F8FAFC] border border-[#E2E8F0] rounded-xl px-4 py-3 text-sm text-[#0B132B] focus:outline-none focus:border-[#00B4D8]"
                    />
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* STEP 5: Review & Output WhatsApp */}
          {currentStep === 5 && (
            <div className="space-y-6 text-left animate-fade-in font-sans">
              <div className="space-y-1">
                <span className="font-mono text-[9px] text-[#00B4D8] uppercase tracking-widest font-bold">Etapa 5 / 5 — Conclusão</span>
                <h3 className="text-xl font-bold text-[#0B132B] tracking-tight flex items-center gap-1.5 leading-none">
                  <CheckCircle2 className="w-6 h-6 shrink-0 text-[#00B4D8]" />
                  Resumo Geral Prontinho!
                </h3>
                <p className="text-xs text-slate-500 font-light">Revise os seus parâmetros antes de consolidar o disparo imediato para o nosso e-mail ou WhatsApp.</p>
              </div>

              {/* Recapitulation Sheet cards grids (Sleek card visual formatting) */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pb-4 font-sans">
                
                {/* Product/Specs Card */}
                <div className="p-4 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] space-y-3">
                  <span className="block text-[8px] font-mono uppercase tracking-widest text-[#00B4D8] font-bold">
                    Item de Configuração
                  </span>
                  <div className="space-y-1.5 text-xs text-slate-600">
                    <p><strong>Configuração:</strong> <span className="text-[#0B132B] font-medium">{serviceType}</span></p>
                    <p><strong>Quantidade mínima:</strong> <span className="text-[#0B132B] font-medium">{quantity} Tiragens</span></p>
                    <p><strong>Notas de design:</strong> <span className="text-[#0B132B] italic">{clientNotes || 'Nenhuma nota especial'}</span></p>
                    <p><strong>Logotipo simulado:</strong> <span className="text-[#00B4D8] font-mono">{fileName || 'A enviar posteriormente'}</span></p>
                  </div>
                </div>

                {/* Pricing / Contacts Card */}
                <div className="p-4 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] space-y-3">
                  <span className="block text-[8px] font-mono uppercase tracking-widest text-[#00B4D8] font-bold">
                    Faturação & Requerência
                  </span>
                  <div className="space-y-1.5 text-xs text-slate-600">
                    <p><strong>Nome de Registo:</strong> <span className="text-[#0B132B] font-medium">{nom}</span></p>
                    <p><strong>Empresa Requerente:</strong> <span className="text-[#0B132B] font-medium">{comp || 'Entidade Particular'}</span></p>
                    <p><strong>Telemóvel Correlação:</strong> <span className="text-[#0B132B] font-medium">{phone}</span></p>
                    <p className="text-sm border-t border-[#E2E8F0] pt-1.5 mt-1.5">
                      <strong>Estimativa Total:</strong> <span className="text-[#00B4D8] font-mono font-bold">~ {estimatedPrice.toLocaleString('pt-AO')} AOA</span>
                    </p>
                  </div>
                </div>

              </div>

              {/* Call to action B2B submission */}
              <div className="pt-2">
                <button
                  onClick={submitFinalQuote}
                  className="w-full py-4 rounded-xl bg-[#0B132B] hover:bg-[#1C2541] text-white font-bold text-sm transition-all duration-300 shadow-md flex items-center justify-center gap-2 cursor-pointer uppercase tracking-wider text-[11px]"
                  id="wizard-final-submit"
                >
                  <Sparkles className="w-4.5 h-4.5 text-[#00B4D8]" />
                  EMITIR SIMULAÇÃO & ENVIAR POR WHATSAPP
                </button>
              </div>
            </div>
          )}

          {/* Steer Control Navigation footer buttons */}
          <div className="flex justify-between items-center border-t border-[#E2E8F0] pt-6 mt-8">
            <button
              onClick={prevStep}
              disabled={currentStep === 1}
              className={`px-4 py-2.5 rounded-lg border font-sans text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer ${
                currentStep === 1
                  ? 'opacity-30 cursor-not-allowed text-slate-400 border-slate-200'
                  : 'text-[#0B132B] hover:bg-slate-100 border-[#E2E8F0]'
              }`}
            >
              <ArrowLeft className="w-4 h-4" />
              Anterior
            </button>

            {currentStep < 5 ? (
              <button
                onClick={nextStep}
                disabled={isNextDisabled()}
                className={`px-5 py-2.5 rounded-lg bg-[#0B132B] text-white font-sans text-xs font-bold flex items-center gap-1.5 transition-all cursor-pointer ${
                  isNextDisabled() ? 'opacity-40 cursor-not-allowed hover:bg-[#0B132B]' : 'hover:bg-[#1C2541]'
                }`}
              >
                Próximo
                <ArrowRight className="w-4 h-4" />
              </button>
            ) : (
              <span className="text-[10px] font-mono text-slate-400 uppercase font-bold tracking-widest hidden sm:block">
                VISIOMARK B2B
              </span>
            )}
          </div>

        </div>
      </div>
    </section>
  );
}
