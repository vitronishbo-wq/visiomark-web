import React, { useState, useEffect } from 'react';
import { 
  Play, 
  Volume2, 
  Image as ImageIcon, 
  Video as VideoIcon, 
  PlusCircle, 
  ExternalLink, 
  Copy, 
  Check, 
  Trash2, 
  Sparkles, 
  VolumeX, 
  Pause, 
  Lock, 
  Eye, 
  ArrowUpRight 
} from 'lucide-react';

interface AudiovisualItem {
  id: string;
  title: string;
  type: 'video' | 'audio' | 'photo';
  description: string;
  url: string; // The link to media file, YouTube, soundcloud or image
  thumbnail?: string; // Optional image to display as cover
  author: string;
  date: string;
}

export default function Audiovisuais() {
  const [items, setItems] = useState<AudiovisualItem[]>([]);
  const [selectedFilter, setSelectedFilter] = useState<'all' | 'video' | 'audio' | 'photo'>('all');
  
  // States for the Publishing Form
  const [showPublishForm, setShowPublishForm] = useState(false);
  const [formTitle, setFormTitle] = useState('');
  const [formType, setFormType] = useState<'video' | 'audio' | 'photo'>('video');
  const [formDescription, setFormDescription] = useState('');
  const [formUrl, setFormUrl] = useState('');
  const [formThumbnail, setFormThumbnail] = useState('');
  const [formAuthor, setFormAuthor] = useState('Administração Visiomark');
  
  // Audio state
  const [playingAudioId, setPlayingAudioId] = useState<string | null>(null);
  const audioElementsRef = React.useRef<Record<string, HTMLAudioElement>>({});

  // Copy success feedback state
  const [copiedId, setCopiedId] = useState<string | null>(null);
  
  // Photo Lightbox state
  const [activePhoto, setActivePhoto] = useState<AudiovisualItem | null>(null);

  // Default rich preset items
  const presetItems: AudiovisualItem[] = [
    {
      id: 'v1',
      title: 'Workshop de Impressão Digital de Grandes Formatos - Huambo',
      type: 'video',
      description: 'Vídeo institucional demonstrando os bastidores da maquinaria de alta performance na Cidade Alta, Huambo. Veja a fidelidade cromática e a robustez do processo de laminação de lonas comerciais.',
      url: 'https://assets.mixkit.co/videos/preview/mixkit-mechanical-printer-running-in-printing-house-39933-large.mp4',
      thumbnail: 'https://images.unsplash.com/photo-1513258496099-48168024aec0?q=80&w=800&auto=format&fit=crop',
      author: 'Equipa de Marketing Visiomark',
      date: '2026-06-15'
    },
    {
      id: 'v2',
      title: 'Amostra Operacional da Máquina de Corte a Laser para Acrílicos',
      type: 'video',
      description: 'Recorte automático milimétrico inteligente para a nossa divisão de reclames luminosos e sinalização de luxo B2B. Maquinaria de última geração instalada.',
      url: 'https://assets.mixkit.co/videos/preview/mixkit-laser-cutting-metal-in-factory-40913-large.mp4',
      thumbnail: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?q=80&w=800&auto=format&fit=crop',
      author: 'Controlo Industrial Huambo',
      date: '2026-05-20'
    },
    {
      id: 'a1',
      title: 'Spot de Rádio Oficial Huambo — Campanha Boas-Vindas Visiomark',
      type: 'audio',
      description: 'Anúncio de rádio de 30 segundos divulgado originalmente na Emissora Provincial do Huambo da Rádio Nacional de Angola. Focado nas nossas novas faturas certificadas pela AGT.',
      url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3',
      author: 'Direcção de Relações Públicas',
      date: '2026-04-10'
    },
    {
      id: 'a2',
      title: 'Apresentação Institucional de Serviços de Customização Digital',
      type: 'audio',
      description: 'Audioguia detalhado sobre sublimação têxtil DTF inteligente, tempos de secagem e especificações de fios de tecidos indicados para marcas corporativas.',
      url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3',
      author: 'Eng. Ricardo Silva (Director de Operações)',
      date: '2026-05-18'
    },
    {
      id: 'p1',
      title: 'Impressão Final de Lonas para Conferência Provincial',
      type: 'photo',
      description: 'Fotografia tirada após a impressão e montagem de estruturas de metal com ilhós integrados, prontas para entrega direta em Luanda.',
      url: 'https://images.unsplash.com/photo-1509281373149-e957c6296406?q=80&w=1200&auto=format&fit=crop',
      author: 'Divisão de Acabamentos',
      date: '2026-06-01'
    },
    {
      id: 'p2',
      title: 'Fardamento Premium com Tecido 100% Algodão Estampado em Alta Definição',
      type: 'photo',
      description: 'Lote de t-shirts desportivas e camisas polo bordadas executivas encomendadas por banca privada angolana.',
      url: 'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?q=80&w=1200&auto=format&fit=crop',
      author: 'Ateliê de Costura Visiomark',
      date: '2026-06-12'
    },
    {
      id: 'p3',
      title: 'Estação de Trabalho Workstations Gráficas de Máxima Performance',
      type: 'photo',
      description: 'Designers seniores trabalhando na concepção e tratamento vetorial de logótipos corporativos e identidades de marcas estatais.',
      url: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1200&auto=format&fit=crop',
      author: 'Estúdio de Design',
      date: '2026-06-10'
    }
  ];

  // Load from localstorage to make publishing persistent!
  useEffect(() => {
    const saved = localStorage.getItem('visiomark_audiovisuals');
    if (saved) {
      try {
        setItems(JSON.parse(saved));
      } catch (e) {
        setItems(presetItems);
      }
    } else {
      setItems(presetItems);
      localStorage.setItem('visiomark_audiovisuals', JSON.stringify(presetItems));
    }
  }, []);

  // Cleanup audios on unmount
  useEffect(() => {
    return () => {
      const elements = audioElementsRef.current;
      for (const key in elements) {
        if (elements[key]) {
          elements[key].pause();
        }
      }
    };
  }, []);

  const saveItems = (updated: AudiovisualItem[]) => {
    setItems(updated);
    localStorage.setItem('visiomark_audiovisuals', JSON.stringify(updated));
  };

  // Publish handle
  const handlePublish = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formTitle.trim() || !formUrl.trim()) return;

    // Guess a default thumbnail if type is photo but url is provided
    let thumb = formThumbnail;
    if (formType === 'photo' && !thumb) {
      thumb = formUrl;
    } else if (formType === 'video' && !thumb) {
      thumb = 'https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?q=80&w=800&auto=format&fit=crop';
    } else if (formType === 'audio' && !thumb) {
      thumb = 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?q=80&w=800&auto=format&fit=crop';
    }

    const newItem: AudiovisualItem = {
      id: `custom_${Date.now()}`,
      title: formTitle,
      type: formType,
      description: formDescription || 'Nenhuma descrição fornecida pelo publicador.',
      url: formUrl,
      thumbnail: thumb,
      author: formAuthor || 'Administrador',
      date: new Date().toISOString().split('T')[0]
    };

    const updatedList = [newItem, ...items];
    saveItems(updatedList);

    // Reset Form
    setFormTitle('');
    setFormDescription('');
    setFormUrl('');
    setFormThumbnail('');
    setShowPublishForm(false);
  };

  // Delete published item
  const handleDeleteItem = (id: string) => {
    // Soft feedback warning normally, but let's delete
    if (playingAudioId === id) {
      audioElementsRef.current[id]?.pause();
      setPlayingAudioId(null);
    }
    const filtered = items.filter(item => item.id !== id);
    saveItems(filtered);
  };

  // Play audio toggle
  const togglePlayAudio = (item: AudiovisualItem) => {
    const audioElements = audioElementsRef.current;
    if (playingAudioId === item.id) {
      audioElements[item.id]?.pause();
      setPlayingAudioId(null);
    } else {
      // Pause any active
      if (playingAudioId && audioElements[playingAudioId]) {
        audioElements[playingAudioId].pause();
      }
      
      // Initialize or reuse HTML5 Audio object
      if (!audioElements[item.id]) {
        audioElements[item.id] = new Audio(item.url);
        audioElements[item.id].addEventListener('ended', () => {
          setPlayingAudioId(null);
        });
      }
      
      audioElements[item.id].play()
        .then(() => {
          setPlayingAudioId(item.id);
        })
        .catch(() => {
          alert('Não foi possível reproduzir este ficheiro de áudio. Verifique se o link é válido.');
        });
    }
  };

  // Copy link to clipboard
  const handleCopyLink = (item: AudiovisualItem) => {
    navigator.clipboard.writeText(item.url);
    setCopiedId(item.id);
    setTimeout(() => {
      setCopiedId(null);
    }, 2000);
  };

  // Filter items
  const filteredItems = items.filter((item) => {
    if (selectedFilter === 'all') return true;
    return item.type === selectedFilter;
  });

  return (
    <section className="bg-[#F8FAFC] dark:bg-[#0B132B] pt-28 pb-24 min-h-screen text-[#0B132B] dark:text-slate-100 transition-colors duration-300 relative text-left">
      <div className="absolute top-12 right-0 w-[450px] h-[450px] rounded-full bg-[#00B4D8]/3 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 space-y-12 relative z-10">
        
        {/* Page Title Block */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 border-b border-slate-200 dark:border-slate-800 pb-8">
          <div className="space-y-4 max-w-2xl">
            <span className="font-mono text-xs text-[#00B4D8] font-bold tracking-widest uppercase bg-[#00B4D8]/5 px-3 py-1.5 rounded-full border border-[#00B4D8]/10 inline-block">
              CENTRAIS MULTIMÉDIA
            </span>
            <h1 className="font-sans font-bold text-3xl sm:text-5xl text-[#0B132B] dark:text-white tracking-tight leading-none">
              Divisão de Audiovisuais
            </h1>
            <p className="font-sans text-sm sm:text-base text-slate-500 dark:text-slate-300 font-light max-w-xl">
              Aceda a spots publicitários de rádio, demonstrações em alta definição de processos industriais gráficos e as últimas fotos de obras acabadas prontas a despachar.
            </p>
          </div>

          <button
            onClick={() => setShowPublishForm(!showPublishForm)}
            className="flex items-center gap-2 px-5 py-3 rounded-xl bg-[#00B4D8] hover:bg-[#00B4D8]/90 text-white font-sans text-xs font-bold transition-all uppercase tracking-wider cursor-pointer shadow-md hover:shadow-lg hover:scale-101"
            id="publish-media-btn"
          >
            <PlusCircle className="w-4 h-4" />
            {showPublishForm ? 'Fechar Publicação' : 'Publicar Media B2B'}
          </button>
        </div>

        {/* CMS Interactive Self-Publishing Form Accordion */}
        {showPublishForm && (
          <form 
            onSubmit={handlePublish}
            className="bg-white dark:bg-[#1C2541]/40 border border-slate-200 dark:border-[#1C2541] rounded-3xl p-6 sm:p-8 space-y-6 shadow-xl animate-scale-up"
            id="publishing-form-element"
          >
            <div className="flex items-center gap-2 text-xs font-mono font-bold text-[#00B4D8] uppercase tracking-wider">
              <Sparkles className="w-4 h-4" />
              SISTEMA DE GESTÃO E ADMINISTRAÇÃO MULTIMÉDIA LOCAL
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Left Group */}
              <div className="space-y-5">
                <div>
                  <label className="block text-xs font-bold font-mono text-slate-400 dark:text-slate-400 mb-2 uppercase tracking-wide">Título do Conteúdo *</label>
                  <input
                    type="text"
                    required
                    placeholder="Ex: Novo Lote de Brindes de Fim de Ano"
                    value={formTitle}
                    onChange={(e) => setFormTitle(e.target.value)}
                    className="w-full bg-slate-50 dark:bg-[#0B132B] border border-slate-200 dark:border-slate-800 rounded-xl px-4 py-3 text-sm font-sans focus:outline-none focus:border-[#00B4D8]"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold font-mono text-slate-400 dark:text-slate-400 mb-2 uppercase tracking-wide">Tipo de Mídia *</label>
                    <select
                      value={formType}
                      onChange={(e) => setFormType(e.target.value as any)}
                      className="w-full bg-slate-50 dark:bg-[#0B132B] border border-slate-200 dark:border-slate-800 rounded-xl px-4 py-3 text-sm font-sans focus:outline-none focus:border-[#00B4D8] font-semibold text-slate-600 dark:text-slate-300"
                    >
                      <option value="video">Vídeo (MP4, Link)</option>
                      <option value="audio">Áudio (MP3, Spot)</option>
                      <option value="photo">Foto (Unsplash, URL)</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold font-mono text-slate-400 dark:text-slate-400 mb-2 uppercase tracking-wide">Autor da Publicação</label>
                    <input
                      type="text"
                      placeholder="Ex: Engenharia / Design"
                      value={formAuthor}
                      onChange={(e) => setFormAuthor(e.target.value)}
                      className="w-full bg-slate-50 dark:bg-[#0B132B] border border-slate-200 dark:border-slate-800 rounded-xl px-4 py-3 text-sm font-sans focus:outline-none focus:border-[#00B4D8]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold font-mono text-slate-400 dark:text-slate-400 mb-2 uppercase tracking-wide">Resumo / Descrição Corporativa</label>
                  <textarea
                    rows={3}
                    placeholder="Descreva brevemente o conteúdo para os clientes corporativos..."
                    value={formDescription}
                    onChange={(e) => setFormDescription(e.target.value)}
                    className="w-full bg-slate-50 dark:bg-[#0B132B] border border-slate-200 dark:border-slate-800 rounded-xl px-4 py-3 text-sm font-sans focus:outline-none focus:border-[#00B4D8] resize-none"
                  />
                </div>
              </div>

              {/* Right Group */}
              <div className="space-y-5">
                <div>
                  <label className="block text-xs font-bold font-mono text-slate-400 dark:text-slate-400 mb-2 uppercase tracking-wide">Link / URL de Acesso *</label>
                  <input
                    type="url"
                    required
                    placeholder="Cole aqui o link do vídeo, MP3 ou imagem (ex: https://...)"
                    value={formUrl}
                    onChange={(e) => setFormUrl(e.target.value)}
                    className="w-full bg-slate-50 dark:bg-[#0B132B] border border-slate-200 dark:border-slate-800 rounded-xl px-4 py-3 text-sm font-sans focus:outline-none focus:border-[#00B4D8] font-mono text-xs text-[#00B4D8]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold font-mono text-slate-400 dark:text-slate-400 mb-2 uppercase tracking-wide">Capa / Miniatura (Thumbnail URL)</label>
                  <input
                    type="url"
                    placeholder="URL de imagem para servir de capa ao item (opcional)"
                    value={formThumbnail}
                    onChange={(e) => setFormThumbnail(e.target.value)}
                    className="w-full bg-slate-50 dark:bg-[#0B132B] border border-slate-200 dark:border-slate-800 rounded-xl px-4 py-3 text-sm font-sans focus:outline-none focus:border-[#00B4D8] text-xs font-mono"
                  />
                  <span className="text-[10px] text-slate-400 dark:text-slate-500 mt-1 block">Deixe em branco para utilizarmos capas padrão inteligentes associadas ao formato.</span>
                </div>

                <div className="bg-slate-50/50 dark:bg-[#0B132B]/30 border border-dashed border-slate-200 dark:border-slate-800 rounded-xl p-4 flex items-start gap-3">
                  <Lock className="w-5 h-5 text-[#00B4D8] shrink-0 mt-0.5" />
                  <div className="text-xs">
                    <span className="font-bold block text-[#0B132B] dark:text-slate-200">Armazenamento Local Integrado</span>
                    <p className="text-slate-500 dark:text-slate-400 leading-relaxed font-light mt-0.5">
                      Este conteúdo será guardado no simulador de armazenamento do seu browser. Poderá publicar novos links de fotos de redes sociais, vídeos promocionais ou ficheiros reais para testar a entrega final da plataforma de modo estritamente privado e fidedigno.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex justify-end gap-3 pt-4 border-t border-slate-100 dark:border-slate-800/40">
              <button
                type="button"
                onClick={() => setShowPublishForm(false)}
                className="px-5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 text-xs font-sans font-bold hover:bg-slate-50 dark:hover:bg-[#1C2541]/40 transition"
              >
                Cancelar
              </button>
              <button
                type="submit"
                className="px-6 py-2.5 rounded-xl bg-[#0B132B] dark:bg-white text-white dark:text-[#0B132B] hover:bg-[#1C2541] dark:hover:bg-slate-100 text-xs font-sans font-bold transition flex items-center justify-center gap-1.5 cursor-pointer shadow-sm"
              >
                Publicar Agora
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </div>
          </form>
        )}

        {/* Navigation / Filter pills */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap gap-2">
            {[
              { id: 'all', label: 'Ver Tudo', icon: Sparkles },
              { id: 'video', label: 'Vídeos', icon: VideoIcon },
              { id: 'audio', label: 'Áudios (Recortes & Voz)', icon: Volume2 },
              { id: 'photo', label: 'Fotografias e Obras', icon: ImageIcon }
            ].map((filt) => (
              <button
                key={filt.id}
                onClick={() => setSelectedFilter(filt.id as any)}
                className={`px-4 sm:px-5 py-2.5 rounded-xl font-sans text-xs sm:text-sm font-semibold transition-all duration-200 cursor-pointer flex items-center gap-2 ${
                  selectedFilter === filt.id
                    ? 'bg-[#0B132B] dark:bg-white text-white dark:text-[#0B132B] font-bold shadow'
                    : 'bg-white dark:bg-[#1C2541]/30 border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300 hover:text-[#0B132B] dark:hover:text-white hover:bg-slate-50 dark:hover:bg-[#1C2541]'
                }`}
              >
                <filt.icon className="w-4 h-4" />
                {filt.label}
              </button>
            ))}
          </div>

          <div className="text-[10px] sm:text-xs font-mono font-bold text-slate-400 uppercase tracking-widest bg-slate-100 dark:bg-[#1C2541]/40 px-3 py-1.5 rounded-lg border border-slate-200/50 dark:border-slate-800">
            {filteredItems.length} Mídias Publicadas
          </div>
        </div>

        {/* Grid Display Content */}
        {filteredItems.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredItems.map((item) => (
              <div
                key={item.id}
                className="bg-white dark:bg-[#1C2541]/30 border border-slate-200 dark:border-slate-800/80 rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between group"
              >
                
                {/* Media Preview Box */}
                <div className="relative aspect-video bg-black overflow-hidden border-b border-slate-100 dark:border-slate-800/40">
                  
                  {/* Photo category rendering */}
                  {item.type === 'photo' && (
                    <div className="w-full h-full relative cursor-pointer" onClick={() => setActivePhoto(item)}>
                      <img 
                        src={item.url} 
                        alt={item.title} 
                        className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-500" 
                        referrerPolicy="no-referrer"
                      />
                      <div className="absolute inset-0 bg-[#0B132B]/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                        <div className="w-11 h-11 bg-white/90 dark:bg-[#0B132B]/90 rounded-full flex items-center justify-center text-[#00B4D8] shadow-md">
                          <Eye className="w-5 h-5" />
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Video category rendering */}
                  {item.type === 'video' && (
                    <div className="w-full h-full relative">
                      <video 
                        src={item.url} 
                        controls
                        poster={item.thumbnail}
                        className="w-full h-full object-cover focus:outline-none"
                      />
                      <span className="absolute top-3 left-3 px-2 py-1 bg-red-600/90 text-white rounded text-[9px] font-mono font-bold tracking-wider uppercase flex items-center gap-1">
                        <VideoIcon className="w-3 h-3" /> LIVE DEMO
                      </span>
                    </div>
                  )}

                  {/* Audio category rendering */}
                  {item.type === 'audio' && (
                    <div className="w-full h-full bg-gradient-to-br from-[#0B132B] to-[#1C2541] flex flex-col justify-between p-4 relative">
                      <div className="absolute bottom-1 right-2 opacity-5 pointer-events-none">
                        <Volume2 className="w-32 h-32 text-white" />
                      </div>
                      
                      {/* Decorative Audio Waves */}
                      <div className="flex items-center gap-1.5 h-16 justify-center">
                        {[1, 2, 3, 4, 5, 6, 7, 8, 7, 6, 5, 4, 3, 2, 1, 2, 3, 4, 5, 6, 7, 8, 9, 8, 7, 6, 5].map((h, i) => (
                          <span 
                            key={i} 
                            style={{ 
                              height: `${h * 4}px`,
                              animationDelay: `${i * 0.05}s`
                            }}
                            className={`w-1 rounded-full bg-[#00B4D8] transition-all ${playingAudioId === item.id ? 'animate-audio-wave' : 'opacity-45'}`}
                          />
                        ))}
                      </div>

                      {/* Interactive Button */}
                      <button
                        onClick={() => togglePlayAudio(item)}
                        className="w-12 h-12 rounded-full bg-[#00B4D8] hover:bg-[#00B4D8]/80 text-white flex items-center justify-center shadow-lg cursor-pointer transform hover:scale-105 active:scale-95 transition mx-auto"
                        title={playingAudioId === item.id ? 'Pausar Spot' : 'Ouvir de Graça'}
                      >
                        {playingAudioId === item.id ? <Pause className="w-5 h-5 fill-white" /> : <Play className="w-5 h-5 fill-white ml-0.5" />}
                      </button>

                      <div className="flex items-center justify-between text-[10px] font-mono text-slate-300">
                        <span>AUDIO SPOT DIGITAL</span>
                        <span className="flex items-center gap-1 text-[#00B4D8]">
                          <Volume2 className="w-3 h-3" /> ESTÚDIO HQ
                        </span>
                      </div>
                    </div>
                  )}

                  {/* Icon label indicators */}
                  <span className="absolute top-3 right-3 px-2 py-1 bg-[#011627]/80 backdrop-blur text-white rounded-md text-[9px] font-mono font-bold tracking-wider uppercase flex items-center gap-1">
                    {item.type === 'video' ? 'Vídeo' : item.type === 'audio' ? 'Ficheiro Áudio' : 'Fotografia'}
                  </span>
                </div>

                {/* Card Information block */}
                <div className="p-5 flex-grow flex flex-col justify-between space-y-4">
                  <div className="space-y-2">
                    <span className="text-[9px] font-mono uppercase tracking-widest text-slate-400 dark:text-slate-500 font-bold">
                      {item.author} • {item.date}
                    </span>
                    <h3 className="text-base font-bold text-[#0B132B] dark:text-white group-hover:text-[#00B4D8] transition-colors leading-snug">
                      {item.title}
                    </h3>
                    <p className="text-xs text-slate-500 dark:text-slate-400 font-light leading-relaxed line-clamp-3">
                      {item.description}
                    </p>
                  </div>

                  {/* Actions Bar */}
                  <div className="flex items-center justify-between pt-3 border-t border-slate-100 dark:border-slate-800/40">
                    <button
                      onClick={() => handleCopyLink(item)}
                      className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-[#1C2541] transition text-[11px] font-sans font-bold text-[#00B4D8] cursor-pointer"
                      title="Copiar Link para Partilhar"
                    >
                      {copiedId === item.id ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-emerald-500" />
                          <span className="text-emerald-500">Copiado!</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" />
                          <span>Copiar Link</span>
                        </>
                      )}
                    </button>

                    <div className="flex items-center gap-2">
                      <a 
                        href={item.url} 
                        target="_blank" 
                        rel="noreferrer"
                        className="p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-[#1C2541] text-slate-400 hover:text-[#00B4D8] transition cursor-pointer"
                        title="Ver Link Directo na Fonte"
                      >
                        <ExternalLink className="w-4 h-4" />
                      </a>

                      {/* Allow deleting custom published files to test administrative controls */}
                      {item.id.startsWith('custom_') && (
                        <button
                          onClick={() => handleDeleteItem(item.id)}
                          className="p-1.5 rounded-lg hover:bg-red-50 dark:hover:bg-red-950/30 text-slate-400 hover:text-red-500 transition cursor-pointer"
                          title="Remover Conteúdo"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      )}
                    </div>
                  </div>

                </div>

              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-20 px-6 border-2 border-dashed border-slate-200 dark:border-slate-800 rounded-3xl max-w-lg mx-auto space-y-4">
            <span className="text-slate-400 block text-xs font-mono">DIVISÃO SEM ARQUIVOS DISPONÍVEIS</span>
            <p className="text-sm text-slate-500 dark:text-slate-400 font-sans max-w-sm mx-auto">
              Nenhum registo audiovisual atende a estes requisitos. Clique no botão superior para publicar novos links de vídeo, áudio ou fotos para testar.
            </p>
          </div>
        )}

      </div>

      {/* Photobook Lightbox Overlay inside Audiovisual component */}
      {activePhoto && (
        <div 
          onClick={() => setActivePhoto(null)}
          className="fixed inset-0 bg-[#0B132B]/85 dark:bg-[#030712]/95 backdrop-blur-sm z-[150] flex items-center justify-center p-4 sm:p-8 animate-fade-in"
          id="photo-lightbox-modal"
        >
          <div 
            onClick={(e) => e.stopPropagation()}
            className="bg-white dark:bg-[#0B132B] border border-slate-200 dark:border-slate-800 rounded-3xl max-w-4xl w-full flex flex-col sm:flex-row overflow-hidden shadow-2xl relative animate-scale-up text-[#0B132B] dark:text-slate-100"
          >
            
            {/* Split Visual panel */}
            <div className="sm:w-3/5 bg-black aspect-video sm:aspect-auto flex items-center justify-center">
              <img 
                src={activePhoto.url} 
                alt={activePhoto.title} 
                className="w-full h-full object-contain max-h-[80vh]" 
                referrerPolicy="no-referrer"
              />
            </div>

            {/* Split Information Description panel */}
            <div className="sm:w-2/5 p-6 sm:p-8 space-y-6 flex flex-col justify-between font-sans">
              <div className="space-y-4 text-left">
                <span className="text-[10px] font-mono uppercase tracking-widest text-[#00B4D8] font-bold">
                  Fotografia de Obra Concluída
                </span>
                <h3 className="text-lg sm:text-xl font-bold leading-tight">
                  {activePhoto.title}
                </h3>
                <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-300 font-light leading-relaxed">
                  {activePhoto.description}
                </p>
                <div className="pt-3 border-t border-slate-100 dark:border-slate-800/80 text-[10px] font-mono text-slate-400 space-y-1">
                  <div>REGISTADO POR: <span className="text-[#0B132B] dark:text-white font-bold">{activePhoto.author}</span></div>
                  <div>DATA DO FICHEIRO: <span className="text-[#0B132B] dark:text-white font-bold">{activePhoto.date}</span></div>
                </div>
              </div>

              <div className="space-y-2 pt-4">
                <button
                  onClick={() => handleCopyLink(activePhoto)}
                  className="w-full text-center py-2.5 bg-slate-50 hover:bg-slate-100 dark:bg-[#1C2541]/40 dark:hover:bg-[#1C2541] rounded-xl hover:border-slate-300 dark:hover:border-slate-700 text-xs font-semibold cursor-pointer transition border border-slate-200/50 dark:border-slate-800 flex items-center justify-center gap-1.5"
                >
                  <Copy className="w-3.5 h-3.5 text-[#00B4D8]" />
                  Copiar Link da Imagem Obra
                </button>
                <button
                  onClick={() => setActivePhoto(null)}
                  className="w-full text-center py-2.5 rounded-xl bg-[#0B132B] dark:bg-white text-white dark:text-[#0B132B] text-xs font-bold hover:opacity-90 cursor-pointer transition"
                >
                  Voltar ao Catálogo
                </button>
              </div>
            </div>

          </div>
        </div>
      )}

    </section>
  );
}
