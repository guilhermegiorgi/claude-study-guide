// All content for the Claude Study Guide presentation (Portuguese)

export const models = [
  {
    name: "Claude 3 Opus",
    tag: "Inteligência Máxima",
    priority: "Inteligência",
    intelligence: "Alta",
    speed: "Baixa",
    accent: "oklch(0.5 0.15 38)",
    description:
      "Tarefas complexas de múltiplas etapas, planejamento e raciocínio profundo. A escolha quando o custo cede lugar à qualidade do raciocínio.",
    criteria:
      "Priorize Opus quando a tarefa exigir raciocínio profundo, planejamento multi-etapa ou análise densa.",
    signal: "Raciocínio",
  },
  {
    name: "Claude 3 Sonnet",
    tag: "Equilíbrio Ideal",
    priority: "Equilíbrio",
    intelligence: "Média",
    speed: "Média",
    accent: "oklch(0.62 0.14 42)",
    description:
      "Equilíbrio entre custo e performance. Especialista em codificação precisa. O melhor para a maioria dos casos práticos.",
    criteria:
      "Sonnet é o padrão recomendado — equilibra inteligência, velocidade e custo para a maioria dos fluxos.",
    signal: "Padrão",
  },
  {
    name: "Claude 3 Haiku",
    tag: "Velocidade / Custo",
    priority: "Velocidade",
    intelligence: "Baixa",
    speed: "Alta",
    accent: "oklch(0.75 0.13 85)",
    description:
      "Otimizado para latência extrema e baixo custo em interações em tempo real. Sem as capacidades de raciocínio de Opus/Sonnet.",
    criteria:
      "Haiku brilha em interações em tempo real onde latência e custo dominam a decisão.",
    signal: "Tempo Real",
  },
];

export const apiStages = [
  {
    step: "01",
    title: "Tokenização",
    desc: "Fragmentação do input em tokens — palavras, partes de palavras, símbolos e espaços.",
  },
  {
    step: "02",
    title: "Embedding",
    desc: "Conversão de tokens em vetores numéricos que representam significados semânticos.",
  },
  {
    step: "03",
    title: "Contextualização",
    desc: "Refinamento dos embeddings com base nos tokens vizinhos para capturar contexto.",
  },
  {
    step: "04",
    title: "Geração",
    desc: "A camada de saída calcula probabilidades, seleciona o token e repete o ciclo até end_of_sequence ou max_tokens.",
  },
];

export const quiz = [
  {
    q: "Quais são os três modelos principais da família Claude e qual o critério de seleção para cada um?",
    a: "Os modelos são Opus (maior inteligência para tarefas complexas e raciocínio profundo), Sonnet (equilíbrio ideal entre inteligência, velocidade e custo, sendo o melhor para a maioria dos casos práticos) e Haiku (otimizado para velocidade extrema e baixo custo em interações em tempo real). A escolha deve priorizar inteligência (Opus), velocidade (Haiku) ou um equilíbrio de requisitos (Sonnet).",
    tag: "Modelos",
  },
  {
    q: "Por que é considerada uma má prática de segurança acessar a API da Anthropic diretamente de aplicativos cliente?",
    a: "Nunca se deve acessar a API diretamente do cliente para evitar a exposição da chave de API (API Key). O fluxo correto exige que o cliente envie o texto para um servidor próprio do desenvolvedor, que então faz a requisição segura à Anthropic, mantendo a chave protegida no ambiente de servidor.",
    tag: "Segurança",
  },
  {
    q: "Explique a natureza 'stateless' da API do Claude e como os desenvolvedores resolvem essa limitação.",
    a: "A API não armazena mensagens; cada requisição é independente e não possui memória de interações anteriores. Para criar continuidade, o desenvolvedor deve manter manualmente uma lista do histórico de mensagens no código e enviar toda a conversa de volta à API em cada nova solicitação de acompanhamento.",
    tag: "Arquitetura",
  },
  {
    q: "Qual é o impacto técnico da alteração da 'Temperatura' no processo de geração de texto?",
    a: "A temperatura manipula a distribuição de probabilidade da seleção do próximo token. Valores próximos a 0 tornam o modelo determinístico (seleciona sempre o token mais provável), ideal para tarefas factuais, enquanto valores próximos a 1 aumentam a chance de tokens menos prováveis serem escolhidos, resultando em saídas mais criativas ou inesperadas.",
    tag: "Parâmetros",
  },
  {
    q: "O que é a técnica de 'Pre-filling' (pré-preenchimento) da mensagem do assistente e qual sua principal utilidade?",
    a: "É a técnica de adicionar manualmente uma mensagem parcial ou inicial do assistente ao final da lista de mensagens. Isso permite guiar o modelo a começar sua resposta de uma forma específica, sendo extremamente útil para garantir que o Claude gere apenas dados estruturados (como JSON ou código) sem comentários introdutórios.",
    tag: "Prompting",
  },
  {
    q: "No contexto de RAG (Geração Aumentada de Recuperação), qual a diferença fundamental entre busca semântica e busca lexical (BM25)?",
    a: "A busca semântica utiliza embeddings (vetores numéricos) para encontrar conceitos relacionados pelo significado, mesmo sem palavras idênticas. Já a busca lexical (BM25) foca na correspondência exata de termos, atribuindo maior importância a palavras raras que aparecem no documento, sendo superior para encontrar nomes próprios ou termos técnicos específicos.",
    tag: "RAG",
  },
  {
    q: "Como funciona a técnica de Reciprocal Rank Fusion (RRF) em sistemas de busca híbrida?",
    a: "É uma técnica para combinar resultados de diferentes sistemas de busca (como semântica e lexical). Ela calcula uma pontuação baseada na soma do inverso da posição (rank) de cada documento em ambos os sistemas; documentos que aparecem bem posicionados em múltiplos métodos de busca sobem para o topo da lista final.",
    tag: "RAG",
  },
  {
    q: "Quais são os requisitos técnicos para utilizar a funcionalidade de 'Prompt Caching'?",
    a: "Para ativar o cache, o conteúdo deve atingir um limite mínimo de 1024 tokens. O desenvolvedor deve inserir manualmente 'breakpoints' (pontos de interrupção) usando o campo cache_control com o tipo ephemeral em blocos de mensagens, prompts de sistema ou definições de ferramentas, com um limite de até 4 breakpoints por requisição.",
    tag: "Otimização",
  },
  {
    q: "O que diferencia um 'Workflow' (fluxo de trabalho) de um 'Agente' na arquitetura de IA?",
    a: "Workflows são sequências predeterminadas de chamadas à IA para problemas onde os passos são conhecidos e fixos, oferecendo maior confiabilidade. Agentes possuem a flexibilidade de planejar dinamicamente quais ferramentas usar e quais passos seguir para resolver tarefas cujos detalhes não são claros inicialmente, embora tenham taxas de sucesso geralmente menores.",
    tag: "Agentes",
  },
  {
    q: "Como o Model Context Protocol (MCP) reduz a carga de trabalho dos desenvolvedores na integração de serviços?",
    a: "O MCP elimina a necessidade de o desenvolvedor escrever manualmente inúmeros esquemas JSON e funções de integração para cada serviço externo (como GitHub ou Slack). Através do MCP, o servidor do protocolo lida com a definição e execução das ferramentas, agindo como uma interface padronizada entre o Claude e serviços externos.",
    tag: "MCP",
  },
];

export const essays = [
  {
    num: "01",
    title: "O Dilema da Precisão no RAG",
    prompt:
      "Discuta como a estratégia de fragmentação (chunking) e a adição de contexto situacional impactam a eficácia de sistemas de recuperação de informações em documentos de larga escala.",
    icon: "scan",
  },
  {
    num: "02",
    title: "Evolução da Engenharia de Prompt",
    prompt:
      "Analise a transição de prompts básicos para técnicas avançadas como Few-shot prompting, tags XML e cadeias de pensamento (Chain of Thought) no aumento da performance de modelos de linguagem.",
    icon: "wand",
  },
  {
    num: "03",
    title: "Segurança e Ética no Uso do Computador",
    prompt:
      "Avalie as implicações de permitir que modelos de IA operem interfaces de usuário de forma autônoma e como o ambiente de execução em Docker serve como uma camada de mitigação de riscos.",
    icon: "shield",
  },
  {
    num: "04",
    title: "Sistemas Híbridos de Busca",
    prompt:
      "Explique por que a combinação de modelos probabilísticos como o BM25 com modelos de embeddings vetoriais representa o estado da arte na recuperação de documentos para LLMs.",
    icon: "layers",
  },
  {
    num: "05",
    title: "Arquiteturas Agênticas e o Futuro do Desenvolvimento",
    prompt:
      "Como o Model Context Protocol (MCP) e ferramentas como o Claude Code alteram o papel do engenheiro de software na automação de processos de desenvolvimento e manutenção de código.",
    icon: "git",
  },
];

export const glossary = [
  {
    term: "Token",
    def: "Pedaço de texto (palavra, parte de palavra, símbolo ou espaço) que serve como a unidade básica de processamento do modelo.",
    icon: "hash",
  },
  {
    term: "Embedding",
    def: "Representação numérica de tokens em uma lista (vetor) que captura o significado semântico das palavras.",
    icon: "vector",
  },
  {
    term: "Temperature",
    def: "Parâmetro que controla a aleatoriedade da geração de texto ao manipular as probabilidades de seleção de tokens.",
    icon: "thermometer",
  },
  {
    term: "Stop Sequence",
    def: "Sequência de caracteres que, ao ser gerada pelo modelo, força a interrupção imediata da geração de texto.",
    icon: "octagon",
  },
  {
    term: "System Prompt",
    def: "Instruções de alto nível passadas fora das mensagens do usuário para definir o papel e as diretrizes comportamentais do Claude.",
    icon: "sliders",
  },
  {
    term: "JSON Schema",
    def: "Especificação de validação de dados usada para definir a estrutura de argumentos que o Claude deve fornecer ao usar ferramentas.",
    icon: "braces",
  },
  {
    term: "Streaming",
    def: "Técnica que permite que o servidor envie fragmentos de texto ao cliente conforme são gerados, melhorando a experiência do usuário.",
    icon: "radio",
  },
  {
    term: "RAG",
    def: "Retrieval-Augmented Generation; técnica que fornece ao modelo apenas as partes relevantes de documentos extensos para responder perguntas.",
    icon: "book",
  },
  {
    term: "BM25",
    def: "Algoritmo de busca lexical que classifica documentos com base na frequência e raridade dos termos de pesquisa.",
    icon: "search",
  },
  {
    term: "MCP",
    def: "Model Context Protocol; protocolo aberto que padroniza como aplicações de IA se conectam a servidores de dados e ferramentas externas.",
    icon: "plug",
  },
  {
    term: "Thinking Block",
    def: "Parte da resposta do modelo que exibe o processo de raciocínio interno antes de entregar a resposta final ao usuário.",
    icon: "brain",
  },
  {
    term: "Prompt Caching",
    def: "Recurso que armazena o processamento de mensagens idênticas por até 1 hora, reduzindo latência e custos de entrada.",
    icon: "database",
  },
  {
    term: "Vector Database",
    def: "Banco de dados otimizado para realizar cálculos de similaridade de cosseno entre embeddings vetoriais em alta velocidade.",
    icon: "grid",
  },
  {
    term: "Tool Chaining",
    def: "Processo onde o modelo decide usar múltiplas ferramentas sequencialmente para resolver uma única consulta do usuário.",
    icon: "link",
  },
  {
    term: "Git Work Tree",
    def: "Recurso que permite criar cópias isoladas de um projeto em diretórios diferentes, usado pelo Claude Code para tarefas paralelas.",
    icon: "git",
  },
];

export const technicalSections = [
  {
    id: "fundamentos",
    num: "01",
    title: "Fundamentos e Modelos do Ecossistema Claude",
    kicker: "Arquitetura base",
    blocks: [
      {
        type: "paragraph",
        content:
          "A arquitetura da Anthropic é segmentada por otimizações específicas. A estratégia de \"Uso Multi-Modelo\" é recomendada para otimizar o custo e a latência, direcionando subtarefas para o modelo mais adequado dentro de um mesmo workflow.",
      },
      {
        type: "paragraph",
        content:
          "A geração de texto via API segue quatro estágios determinísticos: Tokenização, Embedding, Contextualização e Geração. Parâmetros mandatórios: model, max_tokens, messages e a respectiva API Key (passada no header ou via SDK).",
      },
      {
        type: "callout",
        label: "Natureza Stateless",
        content:
          "A API do Claude não retém estado entre requisições. A persistência de contexto exige manutenção manual da lista de role/content e o envio do histórico completo a cada nova interação para garantir continuidade semântica.",
      },
    ],
  },
  {
    id: "mensagens",
    num: "02",
    title: "Estrutura de Mensagens e Controle de Comportamento",
    kicker: "System vs. User",
    blocks: [
      {
        type: "split",
        left: {
          label: "System Prompt",
          title: "Controla o \"como\"",
          desc: "Comportamento, tom, regras de segurança. Arquiteturalmente é passado como argumento de nível superior no método create, e não dentro da lista messages.",
        },
        right: {
          label: "User Prompt",
          title: "Define o \"o quê\"",
          desc: "A tarefa imediata ou entrada do usuário. É o conteúdo direto que o modelo deve processar e responder.",
        },
      },
      {
        type: "features",
        items: [
          {
            title: "Pre-filling (Preenchimento Antecipado)",
            desc: "Permite iniciar a resposta do assistant no histórico. O Claude continuará a geração a partir do endpoint exato do pre-fill. O desenvolvedor deve \"costurar\" (stitch) o conteúdo do pre-fill com a resposta gerada para formar a string final.",
          },
          {
            title: "Stop Sequences",
            desc: "Strings que forçam a interrupção da geração (ex: usar \" ou \\n para garantir extração de valores específicos). O texto da sequência de parada não é incluído no output final.",
          },
        ],
      },
    ],
  },
  {
    id: "parametros",
    num: "03",
    title: "Parâmetros de Execução e Performance",
    kicker: "Temperatura · Streaming · Stop",
    blocks: [
      {
        type: "split",
        left: {
          label: "Temperatura ≈ 0",
          title: "Determinístico",
          desc: "Uso: extração de dados, análise técnica e tarefas factuais. Seleciona sempre o token mais provável.",
        },
        right: {
          label: "Temperatura ≈ 1",
          title: "Criativo",
          desc: "Uso: brainstorming, marketing e escrita literária. Aumenta a chance de tokens menos prováveis.",
        },
      },
      {
        type: "streaming",
        events: [
          { step: "1", name: "message_start", desc: "Agradecimento inicial." },
          {
            step: "2",
            name: "content_block_start",
            desc: "Sinalizador para o front-end iniciar a renderização do container de conteúdo.",
          },
          {
            step: "3",
            name: "content_block_delta",
            desc: "Contém os chunks reais de texto que compõem a resposta.",
          },
          { step: "4", name: "message_stop", desc: "Conclusão da geração." },
        ],
      },
      {
        type: "callout",
        label: "Stop Reasons",
        content:
          "O campo stop_reason indica o gatilho de parada: end_of_sequence, max_tokens ou tool_use. O motivo tool_use é o sinal para que o servidor pause a geração e aguarde a execução da lógica local da ferramenta.",
      },
    ],
  },
  {
    id: "tool-use",
    num: "04",
    title: "Tool Use (Function Calling) e Loop de Execução",
    kicker: "Schemas · While Loop · Batch",
    blocks: [
      {
        type: "paragraph",
        content:
          "As ferramentas são declaradas via JSON Schema: name, description (3-4 frases explicando quando usar) e input_schema. Arquitetonicamente, o número de chamadas de ferramentas é imprevisível — a implementação deve seguir um loop de iteração.",
      },
      {
        type: "loop",
        steps: [
          {
            step: "1",
            title: "Chamada Inicial",
            desc: "Envia o prompt e o catálogo de tools para o modelo.",
          },
          {
            step: "2",
            title: "Verificação de Condição",
            desc: "Enquanto stop_reason == \"tool_use\": iterar sobre os blocos do tipo tool_use, executar a lógica local, gerar um tool_result com o tool_use_id correspondente e enviar como mensagem de role: user.",
          },
          {
            step: "3",
            title: "Finalização",
            desc: "Encerrar o loop quando o modelo retornar uma resposta final de texto.",
          },
        ],
      },
      {
        type: "callout",
        label: "Batch Tooling",
        content:
          "Uma abstração de alto nível que permite forçar o Claude a enviar múltiplas intenções de ferramentas em um único bloco de invocação, reduzindo o round-trip da rede e a latência total do sistema.",
      },
    ],
  },
  {
    id: "ferramentas-integradas",
    num: "05",
    title: "Ferramentas Integradas (Server-side)",
    kicker: "Code Execution · Web Search",
    blocks: [
      {
        type: "features",
        items: [
          {
            title: "Code Execution",
            desc: "Executa Python em ambiente isolado (Docker). Permite análise de dados complexa. Integra-se à Files API, onde arquivos gerados (gráficos/relatórios) retornam um File ID para download.",
          },
          {
            title: "Web Search",
            desc: "Utiliza o schema web_search_20250305. Retorna citation_block para verificação de fatos, ligando a resposta diretamente às fontes encontradas.",
          },
        ],
      },
    ],
  },
  {
    id: "mcp",
    num: "06",
    title: "Model Context Protocol (MCP)",
    kicker: "Padronização de integração",
    blocks: [
      {
        type: "paragraph",
        content:
          "O MCP é um protocolo padrão que remove o fardo de manter schemas de ferramentas manualmente. Ele separa a aplicação (Host/Client) da fonte de dados/ferramentas (Server). O SDK Python automatiza a geração de schemas JSON a partir de assinaturas de funções.",
      },
      {
        type: "features",
        items: [
          {
            title: "Tools (@mcp.tool())",
            desc: "Decorador mandatório com Pydantic Field() para fornecer descrições detalhadas de cada argumento.",
          },
          {
            title: "Resources (@mcp.resource())",
            desc: "Dados proativos acessados via URIs. O tipo AnyURL é o padrão para identificação de recursos.",
          },
          {
            title: "Transporte",
            desc: "Suporta stdio (comunicação via input/output padrão) e HTTP para comunicação entre cliente e servidor.",
          },
        ],
      },
    ],
  },
  {
    id: "otimizacao",
    num: "07",
    title: "Otimização e Segurança",
    kicker: "Caching · Thinking · API Key",
    blocks: [
      {
        type: "features",
        items: [
          {
            title: "Prompt Caching",
            desc: "Mecanismo de breakpoints (cache_control: {\"type\": \"ephemeral\"}). Até 4 breakpoints por requisição. Qualquer alteração antes de um breakpoint invalida todo o cache subsequente. Mínimo de 1024 tokens para ativação.",
          },
          {
            title: "Thinking (Raciocínio)",
            desc: "Ativado via thinking_budget (mínimo 1024 tokens). Blocos incluem assinatura criptográfica para garantir integridade. max_tokens deve ser rigorosamente maior que o thinking_budget.",
          },
        ],
      },
      {
        type: "callout",
        label: "A Regra de Ouro",
        content:
          "Nunca acesse a API da Anthropic diretamente do client-side (browser/mobile). A API Key deve residir exclusivamente no servidor de backend para evitar exposição. O vazamento da chave compromete toda a infraestrutura e bilhetagem do projeto.",
        variant: "warning",
      },
    ],
  },
];

export const navSections = [
  { id: "inicio", label: "Início", num: "00" },
  { id: "ecossistema", label: "Ecossistema", num: "01" },
  { id: "questionario", label: "Questionário", num: "02" },
  { id: "redacao", label: "Redação", num: "03" },
  { id: "glossario", label: "Glossário", num: "04" },
  { id: "guia-tecnico", label: "Guia Técnico", num: "05" },
];
