import { ServiceCategory, ProductItem, PortfolioItem, Testimonial } from '../types';

export const SERVICES_DATA: ServiceCategory[] = [
  {
    id: 'grafica',
    title: 'Gráfica e Impressão',
    iconName: 'Printer',
    description: 'Soluções de impressão de alta precisão e acabamento profissional para a papelaria institucional da sua empresa e grandes formatos.',
    items: [
      {
        id: 'cartoes',
        title: 'Cartões de Visita',
        description: 'Cartões premium com acabamentos especiais, verniz localizado, laminação soft touch e cantos arredondados.',
        benefits: ['Impressão de alta definição', 'Papéis de alta gramagem (350g+)', 'Corte de extrema precisão'],
        applications: ['Networking corporativo', 'Profissionais liberais', 'Apresentação de equipas'],
        image: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?q=80&w=800&auto=format&fit=crop'
      },
      {
        id: 'cartas-timbradas',
        title: 'Cartas Timbradas',
        description: 'Papel de carta oficial personalizado com o logotipo da empresa para correspondência institucional com máxima credibilidade.',
        benefits: ['Papéis compatíveis com impressoras laser', 'Fidelidade de cores da marca', 'Gramagem uniforme'],
        applications: ['Contratos e faturas', 'Comunicados oficiais', 'Correspondência executiva'],
        image: 'https://images.unsplash.com/photo-1512820790803-83ca734da794?q=80&w=800&auto=format&fit=crop'
      },
      {
        id: 'envelopes',
        title: 'Envelopes Editoriais (DL, A5, A4)',
        description: 'Envelopes personalizados de vários tamanhos com fecho de silicone ou autocolante para envio profissional.',
        benefits: ['Excelente colagem e resistência', 'Personalização total da frente e da aba', 'Disponível em papel offset e reciclado'],
        applications: ['Envio de faturas', 'Mailing direto', 'Documentação corporativa'],
        image: 'https://images.unsplash.com/photo-1596701062351-8c2c14d1fcd9?q=80&w=800&auto=format&fit=crop'
      },
      {
        id: 'lonas-vinil',
        title: 'Lonas e Vinil Auto-Adesivo',
        description: 'Impressão de grandes formatos para soluções de exterior e interior de alta durabilidade e cores vibrantes.',
        benefits: ['Tintas resistentes a raios UV e chuva', 'Alta flexibilidade e resistência a rasgos', 'Instalação fácil em qualquer superfície'],
        applications: ['Banners de eventos', 'Painéis exteriores', 'Decoração de vitrines'],
        image: 'https://images.unsplash.com/photo-1513258496099-48168024aec0?q=80&w=800&auto=format&fit=crop'
      },
      {
        id: 'carimbos',
        title: 'Carimbos Profissionais',
        description: 'Carimbos automáticos personalizáveis de alta durabilidade com o logotipo e dados oficiais da empresa.',
        benefits: ['Mecanismo suave', 'Tinta de longa duração', 'Carimbos redondos, retangulares e datadores'],
        applications: ['Validação de faturas', 'Assinaturas administrativas', 'Documentos legais'],
        image: 'https://images.unsplash.com/photo-1589829545856-d10d557cf95f?q=80&w=800&auto=format&fit=crop'
      },
      {
        id: 'blocos-factura',
        title: 'Blocos de Facturação Certificados AGT',
        description: 'Tipografia autorizada e blocos oficiais de faturação em papel autocopiativo configurado segundo os regulamentos da AGT.',
        benefits: ['Numeração sequencial rigorosa', 'Papel autocopiativo de alta reatividade', 'Design adaptado às normas legais'],
        applications: ['Emissão de faturas manuais', 'Notas de entrega e receção', 'Recibos corporativos'],
        image: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?q=80&w=800&auto=format&fit=crop'
      }
    ]
  },
  {
    id: 'personalizacao',
    title: 'Personalização & Brindes',
    iconName: 'Gift',
    description: 'Transforme objetos quotidianos em poderosas ferramentas de marketing ou presentes personalizados inesquecíveis.',
    items: [
      {
        id: 'tshirts',
        title: 'T-Shirts Personalizadas',
        description: 'Estamparia têxtil de alta qualidade usando serigrafia, DTF, sublimação ou vinil flocado.',
        benefits: ['Algodão premium 100%', 'Estampas resistentes a lavagens', 'Corte moderno e confortável'],
        applications: ['Fardas e fardamentos', 'Eventos corporativos', 'Oferta para clientes'],
        image: 'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?q=80&w=800&auto=format&fit=crop'
      },
      {
        id: 'bones',
        title: 'Bonés Corporativos',
        description: 'Bonés personalizados com bordado de alta definição ou estampagem termo-colante premium.',
        benefits: ['Ajuste regulável de alta qualidade', 'Formatos trucker, aba curva ou plana', 'Cores coordenadas com a sua marca'],
        applications: ['Merchandising promocional', 'Equipas de campo', 'Atividades ao ar livre'],
        image: 'https://images.unsplash.com/photo-1588850561407-ed78c282e89b?q=80&w=800&auto=format&fit=crop'
      },
      {
        id: 'chavenas',
        title: 'Chávenas e Canecas',
        description: 'Canecas cerâmicas e chávenas de café personalizadas com gravação por sublimação fotográfica.',
        benefits: ['Pode ir ao microondas e máquina de lavar', 'Sublimação full-color sem relevo', 'Resistente a riscos'],
        applications: ['Cafetaria de escritório', 'Brindes executive de fim de ano', 'Prendas personalizadas'],
        image: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?q=80&w=800&auto=format&fit=crop'
      },
      {
        id: 'agendas-canetas',
        title: 'Agendas, Canetas & Porta-Chaves',
        description: 'Acessórios de escritório personalizados perfeitos para kit de boas-vindas a novos colaboradores.',
        benefits: ['Materiais robustos e com design', 'Logótipo gravado a laser ou serigrafia', 'Excelente relação qualidade-preço'],
        applications: ['Welcome Packs', 'Dias festivos', 'Conferências corporativas'],
        image: 'https://images.unsplash.com/photo-1531346878377-a5be20888e57?q=80&w=800&auto=format&fit=crop'
      },
      {
        id: 'convites-brindes',
        title: 'Convites Especiais & Brindes',
        description: 'Papelaria requintada para eventos corporativos e familiares, casamentos, batizados e festas de gala.',
        benefits: ['Papéis texturizados e especiais', 'Acabamentos em dourado ou Prata (Foil)', 'Corte personalizado'],
        applications: ['Casamentos e Batizados', 'Aniversários de empresa', 'Eventos VIP'],
        image: 'https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?q=80&w=800&auto=format&fit=crop'
      }
    ]
  },
  {
    id: 'identidade-visual',
    title: 'Identidade Visual & Branding',
    iconName: 'Sparkles',
    description: 'Criamos a alma gráfica do seu negócio. Desde logotipos modernos a manuais de identidade corporativa completos.',
    items: [
      {
        id: 'logomarcas',
        title: 'Criação de Logomarca',
        description: 'Desenho vetorial de logotipos originais que traduzem com eficácia o posicionamento estratégico e a essência da sua marca.',
        benefits: ['Várias opções de design inicial', 'Entrega em múltiplos formatos vetoriais (PDF, SVG, EPS)', 'Direito de propriedade intelectual total'],
        applications: ['Lançamento de novas marcas', 'Modernização de logótipos antigos', 'Profissionais liberais'],
        image: 'https://images.unsplash.com/photo-1626785774573-4b799315345d?q=80&w=800&auto=format&fit=crop'
      },
      {
        id: 'manual-branding',
        title: 'Branding e Manuais de Identidade',
        description: 'Guia completo de aplicação de marca: regras cromáticas, fontes tipográficas, uso de fundos e assinaturas corporativas.',
        benefits: ['Garante consistência em todos os suportes', 'Estudos de legibilidade e redução', 'Definição de paleta de cores pantone e RGB'],
        applications: ['Gestão de marketing corporativo', 'Fácil envio de arquivos para parceiros gráficos', 'Criação de uniformidade comercial'],
        image: 'https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?q=80&w=800&auto=format&fit=crop'
      }
    ]
  },
  {
    id: 'academicos',
    title: 'Serviços Académicos',
    iconName: 'GraduationCap',
    description: 'Suporte de alta qualidade em digitação, catalogação, reprodução e acabamento de trabalhos escolares e teses de final de curso.',
    items: [
      {
        id: 'encadernacao',
        title: 'Impressão e Encadernação Espiral ou Térmica',
        description: 'Impressor de alta velocidade e encadernamento de relatórios, monografias e maquetes de projeto.',
        benefits: ['Encadernação rápida em minutos', 'Capa transparente protetora e contra-capa robusta', 'Impressão frente e verso ultra-limpa'],
        applications: ['Relatórios semestrais', 'Monografias universitárias', 'Trabalhos de candidatura'],
        image: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?q=80&w=800&auto=format&fit=crop'
      },
      {
        id: 'capas-licenciatura',
        title: 'Capas de Licenciatura e Emblemas',
        description: 'Gravação dourada ou relevo para capas duras de licenciatura e emblemas personalizados correspondentes aos cursos académcos.',
        benefits: ['Acabamento de prestígio em pele sintética ou veludo', 'Gravação dourada resistente', 'Desenhos padrão das universidades de Angola'],
        applications: ['Defesas de monografia', 'Cerimónias de outorga', 'Arquivo académico pessoal'],
        image: 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?q=80&w=800&auto=format&fit=crop'
      }
    ]
  },
  {
    id: 'sinalizacao',
    title: 'Sinalização e Publicidade',
    iconName: 'Megaphone',
    description: 'Chame a atenção dos seus clientes com sistemas de sinalética elegantes e decoração vistosa.',
    items: [
      {
        id: 'acrilicos-placas',
        title: 'Placas Publicitárias e Acrílicos',
        description: 'Corte e personalização de placas de acrílico cristal, PVC, e alumínio composite (dibond) para recepções e fachadas.',
        benefits: ['Visual corporativo limpo e luxuoso', 'Letras com corte a laser em relevo 3D', 'Alta durabilidade contra intempéries'],
        applications: ['Paredes de recepção corporativa', 'Placas de identificação de sala de reuniões', 'Sinalização de fachada exterior'],
        image: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?q=80&w=800&auto=format&fit=crop'
      },
      {
        id: 'decoracao-viaturas',
        title: 'Decoração de Viaturas Corporativas',
        description: 'Aplicação de vinil de recorte ou microperfurado para transformar as viaturas da sua empresa em autênticos cartazes em movimento.',
        benefits: ['Vinil cast de alta performance para curvas complexas', 'Não danifica a pintura original', 'Protege a viatura contra pequenos riscos'],
        applications: ['Vans de distribuição', 'Carros comerciais', 'Frotas institucionais'],
        image: 'https://images.unsplash.com/photo-1516594798947-e65505dbb29d?q=80&w=800&auto=format&fit=crop'
      }
    ]
  }
];

export const PRODUCTS_DATA: ProductItem[] = [
  {
    id: 'prod-tshirt-premium',
    title: 'T-Shirts Heavy Cotton Premium',
    category: 'personalizados',
    image: 'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?q=80&w=600&auto=format&fit=crop',
    description: 'T-shirt fabricada em algodão 100% penteado com 190g/m². Excelente para estamparia DTF ou bordados pesados.',
    specifications: ['100% Algodão Penteado', 'Gola redonda em rib 1x1 com fita de reforço', 'Costuras duplas reforçadas', 'Gramagem de 190g/m²'],
    minQuantity: 10
  },
  {
    id: 'prod-caneca-ceramica',
    title: 'Canecas Porcelana Extra-White',
    category: 'personalizados',
    image: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?q=80&w=600&auto=format&fit=crop',
    description: 'Caneca cilíndrica de porcelana tratada de alto brilho para reproduções fotográficas fidedignas e durabilidade incrível.',
    specifications: ['Capacidade: 325ml / 11oz', 'Material: Porcelana Premium Tratada AAA', 'Acabamento: Extra-brilho super branco', 'Lavável na máquina de loiça e microondas'],
    minQuantity: 5
  },
  {
    id: 'prod-agenda-eco',
    title: 'Agenda Executiva Semanal Couro Ecológico',
    category: 'personalizados',
    image: 'https://images.unsplash.com/photo-1531346878377-a5be20888e57?q=80&w=600&auto=format&fit=crop',
    description: 'Agenda datada ou neutra com folhas em papel creme, ideal para gravação em baixo relevo ou laser metalizado.',
    specifications: ['Capa rígida em couro sintético ecológico', 'Miolo: Papel offset creme 80g com fitilho', 'Gravação individual a laser ou termo-transfer', 'Formato A5 ideal para viagens'],
    minQuantity: 10
  },
  {
    id: 'prod-impressora-dtf',
    title: 'Máquina de Estampar DTF Visiomark Pro',
    category: 'equipamentos',
    image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=600&auto=format&fit=crop',
    description: 'Equipamento de impressão direta em filme (DTF) ideal para micro e pequenas produções exigentes com alta fidelidade têxtil.',
    specifications: ['Área útil de impressão: Bobina A3+ (33cm)', 'Cabeças de impressão duplas industriais', 'Tintas têxteis elásticas de alta vibração', 'Inclui módulo de cura automática'],
    minQuantity: 1
  },
  {
    id: 'prod-plotter-roland',
    title: 'Plotter de Recorte de Alta Velocidade',
    category: 'equipamentos',
    image: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?q=80&w=600&auto=format&fit=crop',
    description: 'Máquina de corte para vinis autocolantes decorativos e têxteis de elevada precisão e ajuste automático de pressão.',
    specifications: ['Largura máxima de corte: 120cm', 'Sensor ótico para corte de contornos', 'Velocidade de corte até 800mm/s', 'Software de vetores incluído'],
    minQuantity: 1
  },
  {
    id: 'prod-teclado-executive',
    title: 'Kit Teclado e Rato Sem Fios Ultra-Slim',
    category: 'tecnologia',
    image: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?q=80&w=600&auto=format&fit=crop',
    description: 'Periférico tecnológico ergonómico para equipas profissionais, otimizado para longas jornadas administrativas.',
    specifications: ['Conexão Dual Bluetooth 5.0 + 2.4GHz Dongle', 'Bateria interna recarregável por USB-C', 'Teclas tipo tesoura silenciosas e anatómicas', 'Rato ótico de alta sensibilidade regolável (800-2400 DPI)'],
    minQuantity: 3
  },
  {
    id: 'prod-powerbank-metal',
    title: 'Powerbank de Carvalho e Alumínio 10000mAh',
    category: 'tecnologia',
    image: 'https://images.unsplash.com/photo-1609592424085-f5383507d353?q=80&w=600&auto=format&fit=crop',
    description: 'Carregador portátil requintado que funde alumínio aeroespacial e madeira natural tratada para kits executivos.',
    specifications: ['Capacidade real: 10,000 mAh com células de lítio', 'Saídas: USB-A FastCharge + USB-C PowerDelivery (22.5W)', 'Gravação a laser premium de logótipo de alta precisão', 'Eco-friendly e certificado CE/RoHS'],
    minQuantity: 15
  },
  {
    id: 'prod-papel-highgrade',
    title: 'Papel Fotográfico Satin Premium 240g/m²',
    category: 'escritorio',
    image: 'https://images.unsplash.com/photo-1604076913837-52ab5629fba9?q=80&w=600&auto=format&fit=crop',
    description: 'Consumível gráfico topo de gama para impressoras jato de tinta pigmentada e corante. Acabamento brilhante sem reflexos.',
    specifications: ['Pacote com 100 folhas no formato A4', 'Resolução de suporte até 9600 DPI', 'Tecnologia de secagem instantânea das tintas', 'Acabamento satin microporoso luxuoso'],
    minQuantity: 5
  },
  {
    id: 'prod-encadernadora-max',
    title: 'Encadernadora Mecânica Heavy Duty A4/A3',
    category: 'escritorio',
    image: 'https://images.unsplash.com/photo-1516962215378-7fa2e137ae93?q=80&w=600&auto=format&fit=crop',
    description: 'Equipamento de escritório profissional para furação fácil e encadernamento por espiral plástica e metálica (Wire-O).',
    specifications: ['Capacidade de perfuração: até 25 folhas por ciclo (80g)', 'Capacidade de fecho: espirais de até 50mm (450 folhas)', 'Margem regulável em 3 níveis', 'Estrutura robusta totalmente em aço fundido'],
    minQuantity: 1
  }
];

export const PORTFOLIO_DATA: PortfolioItem[] = [
  {
    id: 'port-branding-bna',
    title: 'Identidade Corporativa - Prestígio Soluções',
    category: 'branding',
    image: 'https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?q=80&w=800&auto=format&fit=crop',
    client: 'Prestígio Seguros & Finanças',
    year: '2025',
    description: 'Redesenho completo do logótipo, estacionário corporativo (cartões de visita, folhas A4 timbradas, envelopes) e guidelines digitais.'
  },
  {
    id: 'port-tshirts-fest',
    title: 'Fardamento Premium de Verão',
    category: 'tshirts',
    image: 'https://images.unsplash.com/photo-1554568218-0f1715e72254?q=80&w=800&auto=format&fit=crop',
    client: 'Luanda Beach Club',
    year: '2026',
    description: 'Estampagem DTF de alta elatibilidade em t-shirts de algodão orgânico preto para a equipa operacional.'
  },
  {
    id: 'port-mug-elite',
    title: 'Mugs com Revestimento Mate Executive',
    category: 'canecas',
    image: 'https://images.unsplash.com/photo-1577937927133-66ef06acdf18?q=80&w=800&auto=format&fit=crop',
    client: 'Banco Investimento Sul',
    year: '2025',
    description: 'Canecas cerâmicas personalizadas com o logotipo corporativo em gravação monocromática de elevada resistência ao desgaste quotidiano.'
  },
  {
    id: 'port-caps-trucker',
    title: 'Bonés Bordados Trucker',
    category: 'bones',
    image: 'https://images.unsplash.com/photo-1534215754734-18e55d13e346?q=80&w=800&auto=format&fit=crop',
    client: 'Safari Angola Tour Operators',
    year: '2026',
    description: 'Bordado industrial 3D frontal em bonés trucker vermelhos e azuis para eventos de team building selvagem.'
  },
  {
    id: 'port-convite-gala',
    title: 'Convites Rendados com Stamping Ouro',
    category: 'convites',
    image: 'https://images.unsplash.com/photo-1510074377623-8cf13fb86c08?q=80&w=800&auto=format&fit=crop',
    client: 'Governadoria do Huambo',
    year: '2025',
    description: 'Papel gofrado de 300g com corte a laser em filigrana e gravação a quente em foil metálico dourado de alto relevo.'
  },
  {
    id: 'port-lonas-expo',
    title: 'Lona Blockout para Fachada Principal',
    category: 'lonas',
    image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=800&auto=format&fit=crop',
    client: 'Feira Internacional do Huambo (FIPA)',
    year: '2025',
    description: 'Composição de banners gigantes sem emendas em lona grossa opaca e ilhós reforçados de alta resistência térmica.'
  },
  {
    id: 'port-viaturas-hilux',
    title: 'Decoração em Frota Comercial Hilux',
    category: 'viaturas',
    image: 'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?q=80&w=800&auto=format&fit=crop',
    client: 'Clínica de Engenharia Petrolífera',
    year: '2026',
    description: 'Vinil adesivo Avery Dennison impresso e laminado para resistência acrescida a poeira e raios solares intensivos.'
  },
  {
    id: 'port-acrilics-recep',
    title: 'Logotipo de Acrílico Retroluminoso',
    category: 'acrilicos',
    image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=800&auto=format&fit=crop',
    client: 'AngoTech Labs',
    year: '2025',
    description: 'Logótipo esculpido em acrílico de 10mm retroiluminado com LEDs azuis quentes sobre painel de alumínio escovado cinzento.'
  }
];

export const TESTIMONIALS_DATA: Testimonial[] = [
  {
    id: 't1',
    name: 'Eng. Francisco Manuel',
    role: 'Diretor de Marketing',
    company: 'Angola Telecom',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=150&auto=format&fit=crop',
    text: 'A VISIOMARK transformou as nossas ideias promocionais em produtos reais de excelente qualidade. A entrega no Huambo foi pontualíssima e o fardamento bordado superou a nossa espectativa.',
    rating: 5
  },
  {
    id: 't2',
    name: 'Dra. Sandra Faustino',
    role: 'Coordenadora Geral',
    company: 'Complexo Escolar Central',
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=150&auto=format&fit=crop',
    text: 'Trabalhar com a equipa da Visiomark nos nossos materiais académicos e capas de licenciatura rígidas é um descanso. São rápidos na digitação e a encadernação é extremamente profissional.',
    rating: 5
  },
  {
    id: 't3',
    name: 'Dr. Valter Cassoma',
    role: 'Fundador e CEO',
    company: 'Sul Alimentar LDA',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=150&auto=format&fit=crop',
    text: 'Adquirimos os nossos equipamentos de faturação certificados da AGT e carimbos automáticos com eles. O apoio pós-venda deles para os consumíveis é fabuloso.',
    rating: 5
  }
];

export const CLIENT_LOGOS = [
  { id: 'c1', name: 'Angola Telecom' },
  { id: 'c2', name: 'Banco BIC' },
  { id: 'c3', name: 'Governo do Huambo' },
  { id: 'c4', name: 'ENDE EP' },
  { id: 'c5', name: 'Universidade José Eduardo dos Santos' },
  { id: 'c6', name: 'Sodiam' }
];
