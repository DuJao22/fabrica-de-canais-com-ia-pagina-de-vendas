/**
 * Conteúdo oficial da página de vendas do curso "Fábrica de Canais com IA".
 *
 * ATENÇÃO PARA PUBLICAÇÃO:
 * Substitua o valor de CHECKOUT_URL abaixo pelo link oficial do checkout da Kiwify
 * assim que o produto estiver publicado.
 */
export const CHECKOUT_URL = '#checkout-kiwify'; // Trocar pelo link do checkout da Kiwify que será criado

export const COURSE_STATS = {
  modulesCount: 14,
  lessonsCount: 49,
  priceFormatted: 'R$ 39,90',
  starterCode: 'DXNLXV',
};

export const MARQUEE_ITEMS = [
  'Instagram',
  'TikTok',
  'YouTube',
  'TikTok Shop',
  'Shopee Afiliados',
  'Mercado Livre Afiliados',
  'Muse',
];

export interface PainPoint {
  id: string;
  thought: string;
  reality: string;
  shift: string;
}

export const PAIN_POINTS: PainPoint[] = [
  {
    id: 'sem-ideia',
    thought: '"Abro o celular para criar e fico olhando a tela sem saber o que postar."',
    reality:
      'Quando cada vídeo depende de inspiração do dia, a criação trava antes mesmo de começar.',
    shift: 'No método, você parte de formatos estruturados e pautas organizadas por categoria.',
  },
  {
    id: 'comeco-e-paro',
    thought: '"Começo animado numa segunda-feira, posto três vezes e sumo por semanas."',
    reality:
      'Falta de rotina clara transforma o esforço em cansaço mental e sensação de recomeço eterno.',
    shift: 'Você monta uma esteira simples de produção em lotes para manter frequência real.',
  },
  {
    id: 'vergonha-camera',
    thought: '"Tenho trava ou vergonha de gravar meu rosto e ouvir minha própria voz."',
    reality:
      'Muita gente adia entrar no digital achando que só existe o caminho de virar influenciador.',
    shift: 'Os canais funcionam com formatos sem aparecer, narração estruturada e apoio visual de IA.',
  },
  {
    id: 'afiliados-confuso',
    thought: '"Vejo todo mundo falando de Shopee, TikTok Shop e Mercado Livre, mas não entendo o processo."',
    reality:
      'Sem critério para escolher produtos e conectar ao conteúdo certo, você apenas copia links aleatórios.',
    shift: 'Você aprende a minerar produtos com critério e ligar cada achado ao formato adequado.',
  },
  {
    id: 'falta-tempo',
    thought: '"Trabalho ou estudo o dia inteiro e não tenho horas livres para editar vídeo por vídeo."',
    reality:
      'Fazer tudo manualmente — da ideia à legenda — esgota quem tem rotina apertada.',
    shift: 'Com o Muse, roteiros, organização e fluxo assistido trabalham junto com você.',
  },
];

export interface ContentFormatCard {
  title: string;
  platform: string;
  angle: string;
  structure: string;
}

export const FORMAT_ROW_TOP: ContentFormatCard[] = [
  {
    title: 'Achadinhos Úteis do Dia',
    platform: 'TikTok · Reels',
    angle: 'Demonstração direta de problema cotidiano e solução prática.',
    structure: 'Gancho visual · Uso real · Indicação limpa',
  },
  {
    title: 'Comparativo Lado a Lado',
    platform: 'YouTube Shorts · TikTok',
    angle: 'Ajuda quem já está pesquisando entre duas opções parecidas.',
    structure: 'Critério claro · Diferenças · Escolha por perfil',
  },
  {
    title: 'Listas Temáticas em Série',
    platform: 'Instagram · YouTube',
    angle: 'Episódios numerados que criam hábito de retorno no perfil.',
    structure: 'Tema fechado · 3 a 5 itens · Continuidade',
  },
  {
    title: 'Review Sem Aparecer',
    platform: 'TikTok Shop · Shorts',
    angle: 'Narração objetiva guiada por detalhes e ficha técnica do item.',
    structure: 'O que entrega · Pontos fortes · Para quem serve',
  },
  {
    title: 'Micro-Tutorial Resolutivo',
    platform: 'Reels · YouTube',
    angle: 'Ensina como configurar, montar ou aproveitar melhor um produto.',
    structure: 'Dúvida comum · Passo visual · Aplicação',
  },
];

export const FORMAT_ROW_BOTTOM: ContentFormatCard[] = [
  {
    title: 'Curadoria por Faixa de Uso',
    platform: 'Shopee Afiliados · Reels',
    angle: 'Seleção organizada para casa, escritório, cozinha ou rotina.',
    structure: 'Ambiente · Necessidade · Seleção prática',
  },
  {
    title: 'Guia Antes de Comprar',
    platform: 'Mercado Livre · YouTube',
    angle: 'Explica o que observar em especificações para evitar erro na escolha.',
    structure: 'Erro comum · Checklist · Indicação segura',
  },
  {
    title: 'Cortes de Tendência Adaptados',
    platform: 'TikTok · Instagram',
    angle: 'Pega formatos em alta e traduz para o catálogo do seu canal.',
    structure: 'Ritmo atual · Contexto próprio · Clareza',
  },
  {
    title: 'Série Organizando Espaços',
    platform: 'Instagram · TikTok',
    angle: 'Conteúdo visual satisfatório conectando vários itens no mesmo tema.',
    structure: 'Antes e depois · Itens em cena · Organização',
  },
  {
    title: 'Checklist de Descobertas',
    platform: 'YouTube · Reels',
    angle: 'Resumo rápido para quem quer praticidade sem vídeos longos.',
    structure: 'Abertura direta · Pontos-chave · Salvamento',
  },
];

export interface AffiliatePlatform {
  name: string;
  role: string;
  summary: string;
  methodFocus: string[];
  accentTag: string;
}

export const AFFILIATE_PLATFORMS: AffiliatePlatform[] = [
  {
    name: 'TikTok Shop',
    role: 'Descoberta nativa dentro do vídeo curto',
    summary:
      'Entenda como funciona a vitrine integrada ao vídeo curto, como identificar itens com boa aceitação visual e como estruturar demonstrações claras respeitando as diretrizes da plataforma.',
    methodFocus: [
      'Leitura de produtos com apelo visual imediato',
      'Alinhamento entre formato do vídeo e intenção de busca',
      'Boas práticas para manter a conta saudável e dentro das regras',
    ],
    accentTag: 'Integração nativa em vídeo',
  },
  {
    name: 'Shopee Afiliados',
    role: 'Catálogo amplo de achadinhos e volume temático',
    summary:
      'Aprenda a garimpar produtos úteis no dia a dia, organizar coleções por nicho e criar conteúdos de utilidade e curiosidade para direcionar o público de forma transparente.',
    methodFocus: [
      'Critérios de seleção: avaliações reais, clareza do anúncio e utilidade',
      'Criação de séries temáticas por ambiente ou rotina',
      'Organização de links e rastreamento para saber o que atrai atenção',
    ],
    accentTag: 'Achadinhos e séries recorrentes',
  },
  {
    name: 'Mercado Livre Afiliados',
    role: 'Produtos de maior pesquisa, comparativos e confiança',
    summary:
      'Explore categorias em que o público busca segurança antes de decidir — eletrônicos, casa, ferramentas e rotina — usando guias comparativos e análises diretas.',
    methodFocus: [
      'Construção de conteúdo de comparação e tira-dúvidas',
      'Seleção de ofertas e categorias com demanda contínua',
      'Ponte entre vídeos curtos e vídeos de aprofundamento no YouTube',
    ],
    accentTag: 'Comparativos e pesquisa ativa',
  },
];

export interface MuseStage {
  step: string;
  title: string;
  shortDesc: string;
  humanRole: string;
  museRole: string;
  outputPreview: string;
}

export const MUSE_STAGES: MuseStage[] = [
  {
    step: '01',
    title: 'Ideias',
    shortDesc: 'Mapeamento de ângulos e pautas por canal e produto.',
    humanRole: 'Você escolhe o tema do canal, o público e os produtos minerados.',
    museRole: 'O Muse desdobra cada produto em múltiplos ganchos e ângulos diferentes.',
    outputPreview: '12 variações de pauta separadas para Reels, TikTok e Shorts',
  },
  {
    step: '02',
    title: 'Roteiros',
    shortDesc: 'Estruturação de abertura, corpo visual e chamada limpa.',
    humanRole: 'Você revisa o tom de voz e ajusta detalhes reais do produto.',
    museRole: 'O Muse redige roteiros enxutos com marcação de cena e narração.',
    outputPreview: 'Roteiro de 35 segundos com gancho inicial e lista de tomadas',
  },
  {
    step: '03',
    title: 'Produção',
    shortDesc: 'Montagem ágil de peças visuais, legendas e variações.',
    humanRole: 'Você aprova o ritmo, escolhe as cenas e garante a qualidade final.',
    museRole: 'O Muse apoia na geração de elementos, variações de texto e adaptações.',
    outputPreview: 'Peça principal + adaptações verticais prontas para revisão',
  },
  {
    step: '04',
    title: 'Organização e Agendamento',
    shortDesc: 'Fila distribuída entre suas páginas sem confusão de pastas.',
    humanRole: 'Você define os horários e a cadência sustentável para sua semana.',
    museRole: 'O Muse organiza o calendário editorial e agrupa legendas e tags.',
    outputPreview: 'Grade semanal distribuída nos canais ativos sem sobreposição',
  },
  {
    step: '05',
    title: 'Análise',
    shortDesc: 'Leitura calma de retenção, cliques e formatos que funcionam.',
    humanRole: 'Você observa o comportamento real da audiência sem achismo.',
    museRole: 'O Muse ajuda a resumir padrões entre os conteúdos que performam melhor.',
    outputPreview: 'Relatório de formatos com maior retenção nos primeiros 3 segundos',
  },
  {
    step: '06',
    title: 'Repetir e Melhorar',
    shortDesc: 'Ajuste contínuo da esteira para ganhar consistência real.',
    humanRole: 'Você decide o que manter, o que descartar e quando abrir nova frente.',
    museRole: 'O Muse transforma os aprendizados em novos modelos de roteiro.',
    outputPreview: 'Ciclo refinado para a semana seguinte com menos atrito',
  },
];

export interface CourseModule {
  number: string;
  title: string;
  lessons: number;
  summary: string;
  topics: string[];
  highlight?: boolean;
}

export const COURSE_MODULES: CourseModule[] = [
  {
    number: '01',
    title: 'Começo, Instalação e Ativação DXNLXV',
    lessons: 3,
    highlight: true,
    summary:
      'Primeiros passos práticos para baixar, instalar as ferramentas do fluxo e aplicar o código DXNLXV com um milhão de tokens, conforme informado na oferta.',
    topics: [
      'Visão geral da Fábrica de Canais e mapa das aulas',
      'Passo a passo para baixar e instalar o ambiente de trabalho',
      'Como inserir e utilizar o código DXNLXV (1 milhão de tokens conforme informado)',
    ],
  },
  {
    number: '02',
    title: 'Mentalidade de Sistema e Arquitetura de Canais',
    lessons: 3,
    summary:
      'Por que criar uma operação estruturada supera depender de sorte ou inspiração isolada.',
    topics: [
      'Do perfil improvisado à linha de produção organizada',
      'Como escolher nichos e subnichos sem travar na decisão',
      'Separação inteligente entre canais de teste e canais principais',
    ],
  },
  {
    number: '03',
    title: 'Estruturação de Páginas no Instagram',
    lessons: 4,
    summary:
      'Configuração profissional de perfis focados em conteúdo temático e Reels consistentes.',
    topics: [
      'Nome, bio clara e identidade visual sem complicação',
      'Organização de destaques e links com foco em clareza',
      'Dinâmica de Reels, carrosséis e consistência no Instagram',
    ],
  },
  {
    number: '04',
    title: 'Estruturação de Canais no TikTok',
    lessons: 4,
    summary:
      'Como preparar contas no TikTok para formatos rápidos, testes de gancho e descoberta orgânica.',
    topics: [
      'Configuração inicial e aquecimento saudável de conta',
      'Leitura de retenção, ritmo e linguagem nativa do TikTok',
      'Cuidados com diretrizes da comunidade desde o primeiro dia',
    ],
  },
  {
    number: '05',
    title: 'Estruturação de Canais no YouTube',
    lessons: 4,
    summary:
      'Uso estratégico de YouTube Shorts e vídeos buscáveis para construir acervo duradouro.',
    topics: [
      'Criação e padronização do canal no YouTube',
      'Títulos, descrições e miniatura limpa para busca e descoberta',
      'Integração entre Shorts e vídeos de comparativo ou review',
    ],
  },
  {
    number: '06',
    title: 'Criação de Conteúdo com IA sem Precisar Aparecer',
    lessons: 4,
    summary:
      'Técnicas para produzir vídeos dinâmicos com voz, cortes, roteiros e visual gerado por IA.',
    topics: [
      'Engenharia prática de roteiros curtos que prendem atenção',
      'Produção sem câmera: narração, b-rolls e demonstrações',
      'Como manter naturalidade e evitar conteúdo robótico ou genérico',
    ],
  },
  {
    number: '07',
    title: 'Banco de Formatos Replicáveis',
    lessons: 3,
    summary:
      'Modelos prontos de estrutura narrativa para adaptar a qualquer categoria de produto.',
    topics: [
      'Achadinhos, listas, comparativos e tutoriais rápidos',
      'Como variar o mesmo produto em 5 formatos diferentes',
      'Criação do seu catálogo próprio de referências',
    ],
  },
  {
    number: '08',
    title: 'Mineração Inteligente de Produtos',
    lessons: 4,
    summary:
      'Critérios objetivos para encontrar produtos com potencial real de interesse e conteúdo.',
    topics: [
      'Como avaliar demanda, utilidade e apelo visual antes de produzir',
      'Filtros práticos para evitar produtos sem saída ou com reclamações',
      'Planilha e organização do seu estoque de ideias mineradas',
    ],
  },
  {
    number: '09',
    title: 'Operação com TikTok Shop',
    lessons: 4,
    summary:
      'Entendimento completo de como conectar conteúdos curtos à vitrine do TikTok Shop.',
    topics: [
      'Regras, requisitos e funcionamento da vitrine para afiliados',
      'Formatos de demonstração direta que explicam o produto sem exagero',
      'Cuidados com moderação e qualidade dos vídeos enviados',
    ],
  },
  {
    number: '10',
    title: 'Operação com Shopee Afiliados',
    lessons: 3,
    summary:
      'Estratégia prática para atuar com achadinhos e coleções temáticas usando a Shopee.',
    topics: [
      'Cadastro, geração organizada de links e boas práticas',
      'Seleção de itens úteis com boas avaliações na plataforma',
      'Ponte entre Instagram, TikTok, YouTube e suas seleções',
    ],
  },
  {
    number: '11',
    title: 'Operação com Mercado Livre Afiliados',
    lessons: 3,
    summary:
      'Como trabalhar categorias de pesquisa ativa e comparativos pelo programa do Mercado Livre.',
    topics: [
      'Uso correto dos links de afiliado e organização de campanhas',
      'Roteiros de comparação e guia de escolha para itens mais técnicos',
      'Combinação entre conteúdo curto de descoberta e vídeo explicativo',
    ],
  },
  {
    number: '12',
    title: 'Fluxo Completo e Automação Assistida no Muse',
    lessons: 4,
    summary:
      'Coração operacional do curso: centralizar roteiros, produção e fila de canais com o Muse.',
    topics: [
      'Configuração do fluxo passo a passo dentro do Muse',
      'Padronização de prompts e projetos por canal para ganhar velocidade',
      'Revisão humana assistida antes de publicar qualquer peça',
    ],
  },
  {
    number: '13',
    title: 'Rotina Semanal de Produção em Lotes',
    lessons: 3,
    summary:
      'Como encaixar toda a operação em blocos de tempo realistas mesmo com rotina cheia.',
    topics: [
      'Divisão semanal: dia de mineração, dia de roteiro e dia de fila',
      'Checklist diário de 30 a 60 minutos para manter tudo rodando',
      'Como evitar acúmulo de tarefas e cansaço criativo',
    ],
  },
  {
    number: '14',
    title: 'Leitura de Métricas e Escala Responsável',
    lessons: 3,
    summary:
      'Como analisar os números reais das suas páginas e expandir com critério e segurança.',
    topics: [
      'O que observar em retenção, comentários e cliques sem neurose',
      'Quando dobrar a aposta em um formato ou encerrar um teste',
      'Crescimento sustentável de múltiplos canais dentro das regras',
    ],
  },
];

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'aparecer',
    question: 'Preciso aparecer nos vídeos ou usar minha própria voz?',
    answer:
      'Não. Todo o método foi pensado para quem prefere construir canais e páginas sem precisar mostrar o rosto. Você aprende a estruturar conteúdos com demonstrações, cenas de apoio, legendas claras e narração assistida por IA, mantendo uma linha visual limpa e organizada.',
  },
  {
    id: 'programar',
    question: 'Preciso saber programar ou já dominar inteligência artificial?',
    answer:
      'Não é necessário nenhum conhecimento em programação. As aulas mostram os cliques, a instalação inicial e o uso do Muse de forma guiada, passo a passo, em linguagem direta para quem nunca trabalhou com ferramentas técnicas.',
  },
  {
    id: 'iniciante',
    question: 'Funciona para quem está começando totalmente do zero?',
    answer:
      'Sim. A trilha começa na preparação do ambiente e passa pela criação e configuração de cada canal no Instagram, TikTok e YouTube antes de entrar em mineração de produtos, afiliados e automação assistida. Ainda assim, o avanço depende de você assistir às aulas e aplicar com consistência.',
  },
  {
    id: 'anuncios',
    question: 'Preciso investir dinheiro em anúncios pagos (tráfego pago)?',
    answer:
      'Não. O foco do método é construção de canais e distribuição orgânica de conteúdo em vídeo curto e médio conectados a programas de afiliados. Você não precisa comprar anúncios para seguir as aulas.',
  },
  {
    id: 'tempo',
    question: 'Quanto tempo por dia preciso dedicar para montar minha fábrica de canais?',
    answer:
      'Não existe um tempo fixo igual para todo mundo, porque cada pessoa tem um ritmo e disponibilidade. O módulo de rotina mostra como organizar a produção em blocos (mineração, roteiros no Muse e agendamento) para que até quem tem poucas horas na semana consiga manter regularidade sem improvisar todos os dias.',
  },
  {
    id: 'sem-produto',
    question: 'E se eu não tiver nenhum produto próprio para divulgar?',
    answer:
      'Você não precisa ter produto próprio nem estoque. Uma parte central do método ensina justamente a minerar produtos existentes e trabalhar como afiliado em ecossistemas como TikTok Shop, Shopee Afiliados e Mercado Livre Afiliados, sempre respeitando as regras de cada programa.',
  },
  {
    id: 'codigo-dxnlxv',
    question: 'O que é o código DXNLXV mostrado no módulo inicial?',
    answer:
      'No módulo inicial do curso, há um passo a passo específico explicando onde baixar, como instalar e como aplicar o código DXNLXV, com um milhão de tokens conforme informado na oferta do curso. As regras de ativação e uso dentro da ferramenta são explicadas diretamente na aula introdutória.',
  },
  {
    id: 'acesso',
    question: 'Como recebo o acesso após a compra?',
    answer:
      'Após a confirmação do pagamento pela plataforma de checkout, os dados de acesso são enviados automaticamente para o e-mail informado no momento da compra, permitindo entrar na área de membros e começar pelo módulo inicial.',
  },
];

export const FOR_WHO = [
  'Quem se sente travado olhando páginas dos outros e quer um processo claro do zero ao ar.',
  'Quem tem pouco tempo livre e precisa de produção em lotes com apoio de IA e do Muse.',
  'Quem prefere construir páginas e canais temáticos sem depender de aparecer na câmera.',
  'Quem quer entender como conectar Instagram, TikTok e YouTube a programas de afiliados de forma organizada.',
  'Quem está disposto a executar as etapas, testar formatos e manter constância semana após semana.',
];

export const NOT_FOR_WHO = [
  'Quem procura dinheiro fácil, botão mágico ou promessa de lucro garantido sem produzir.',
  'Quem não pretende assistir às aulas passo a passo nem colocar a mão na massa.',
  'Quem quer burlar regras do Instagram, TikTok, YouTube, Shopee, TikTok Shop ou Mercado Livre.',
  'Quem desiste na primeira semana quando um vídeo ainda está em fase de ajuste e aprendizado.',
];
