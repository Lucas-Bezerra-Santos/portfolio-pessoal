export type Language = 'pt' | 'en'
export type System = 'home' | 'login' | 'users' | 'backoffice'

export const content = {
  pt: {
    navCases: 'Projetos',
    navAbout: 'Trajetória',
    navContact: 'Contato',
    openMenu: 'Abrir menu de navegação',
    closeMenu: 'Fechar menu de navegação',
    role: 'Engenheiro de Software Sênior · Full Stack · Plataformas Educacionais',
    portraitAlt: 'Retrato de Lucas Bezerra dos Santos',
    headline: 'Modernizo plataformas educacionais',
    headlineAccent: 'em produção.',
    subhead:
      'Atuo de ponta a ponta em plataformas educacionais: arquitetura de frontend, serviços em Node.js e Kotlin, integrações AWS, observabilidade e analytics para apoiar decisões de produto e engenharia.',
    ctaCases: 'Conheça os projetos',
    ctaEmail: 'Fale comigo',
    location: 'Icó, CE · Brasil',
    platformGroup: 'Plataforma educacional · modernização',
    workflowGroup: 'Fluxo de progressão · contribuição em cinco projetos',
    ecosystem: 'pessoas alcançadas pelo ecossistema',
    apps: 'aplicações modernizadas',
    issues: 'issues especificadas',
    shipped: 'implementadas por mim',
    mapCenter: 'PLATAFORMA',
    mapDetails: {
      home: ['Home', 'Entrada para a experiência educacional'],
      login: ['Login', 'Identidade e acesso'],
      users: ['Cadastro', 'Gestão de usuários'],
      backoffice: ['Backoffice', 'Operação e suporte'],
    } as Record<System, [string, string]>,
    mapHint: 'Selecione um domínio',
    impactLine:
      'São recortes de trabalhos específicos, não totais acumulados da carreira. 5M+ indica o alcance informado do ecossistema, não usuários deste fluxo.',
    diagramNote: 'Representação conceitual; issues privadas não exibidas.',
    sectionCases: 'Projetos em contexto',
    progressionTitle: 'Como organizei um fluxo escolar para implementação paralela.',
    progressionIntro:
      'Dividi um fluxo crítico da rotina escolar em issues com escopo, dependências e critérios de revisão explícitos para execução assistida por agentes de IA.',
    context: 'O desafio',
    contextProgression:
      'Entregar um fluxo de progressão de estudantes em massa, mantendo o escopo compreensível, revisável e seguro para a operação escolar.',
    approach: 'Minha contribuição',
    approachProgression:
      'Desenhei o fluxo e delimitei mais de 60 issues, com especificações, bloqueios e dependências. Implementei mais de 20; coordenei a execução e revisei as demais.',
    outcome: 'Entrega e validação',
    outcomeProgression:
      'As especificações e dependências explícitas deram aos agentes de IA tarefas delimitadas e revisáveis. As métricas apresentadas aqui não quantificam adoção nem prazo; descrevo a entrega pelo escopo e pela contribuição técnica.',
    legacyTitle: 'Modernização de quatro aplicações legadas.',
    legacyIntro:
      'Home, Login, Cadastro de Usuários e Backoffice sustentavam partes essenciais da plataforma educacional. Trabalhei na modernização da base mantendo a continuidade das operações.',
    legacyApproach:
      'Organização por domínios de negócio, arquitetura modular de microfrontends e práticas compartilhadas de desenvolvimento.',
    legacyOutcome:
      'A arquitetura separou as quatro aplicações em domínios independentes. Os resultados operacionais não estão quantificados neste material.',
    domainNames: ['Home', 'Login', 'Cadastro', 'Backoffice'],
    aiEyebrow: 'Engenharia assistida por IA',
    aiTitle: 'Tarefas delimitadas, execução acompanhada e revisão técnica.',
    aiBody:
      'Neste fluxo escolar, usei especificações e dependências explícitas para orientar a implementação de tarefas por agentes de IA. Minha atuação incluiu definir o escopo, implementar mais de 20 issues e coordenar e revisar as demais.',
    sddText:
      'Uso desenvolvimento guiado por especificações (SDD): registro objetivo, critérios de aceite, dependências e bloqueios para que tarefas possam ser implementadas e revisadas com contexto.',
    strengths: [
      ['Arquitetura de frontend', 'React · Microfrontends · Module Federation · Design systems'],
      ['Desenvolvimento full stack', 'Node.js · Kotlin · BFFs · APIs REST'],
      ['AWS e sistemas distribuídos', 'Lambda · SQS · S3 · Integração entre serviços'],
      [
        'Observabilidade e analytics',
        'New Relic · Grafana · Metabase · Instrumentação de analytics',
      ],
      ['Engenharia assistida por IA', 'Especificações · Agentes · Revisão técnica'],
    ],
    expertiseIndex: 'FRONTEND / FULL STACK / AWS / ANALYTICS',
    aboutTitle: 'Arquitetura e evolução de produtos em produção.',
    aboutText:
      'Sou engenheiro de software com atuação full stack e trabalho como Engenheiro de Software Front-end Sênior na Arco Educação desde 2021. Minha experiência inclui React, Node.js e Kotlin, serviços AWS (Lambda, SQS e S3), além de observabilidade com New Relic e Grafana, análise de produto com Metabase e implementação de analytics.',
    arcoRole: 'Engenheiro de Software Front-end Sênior',
    arcoDesc:
      'Atuação em plataformas educacionais, arquitetura modular e evolução de aplicações legadas.',
    g4Role: 'Desenvolvedor Front-end Pleno',
    g4Desc:
      'Evolução de plataforma omnichannel com mais de 40 mil interações mensais, React, Socket.IO e integrações multicanal.',
    familyRole: 'Desenvolvedor Full Stack · Projeto FamilyFoods',
    familyDesc:
      'Solução de delivery para pequenos produtores e comércios locais, com backend Laravel, frontend Vue.js e aplicativo React Native.',
    education: 'Sistemas de Informação · IFCE',
    contactTitle: 'Vamos conversar sobre o próximo desafio?',
    contactBody:
      'Tenho interesse em oportunidades de engenharia de software com foco em frontend e arquitetura de plataformas. Para contato profissional:',
    email: 'Enviar e-mail',
    emailAddress: 'lucassantoscrfbezerra@gmail.com',
    themeToDark: 'Ativar tema escuro',
    themeToLight: 'Ativar tema claro',
    langToEn: 'Switch to English',
    langToPt: 'Mudar para português',
    skip: 'Pular para o conteúdo',
    footer: 'Software com intenção. Sistemas feitos para evoluir.',
    top: 'Voltar ao topo',
  },
  en: {
    navCases: 'Work',
    navAbout: 'Journey',
    navContact: 'Contact',
    openMenu: 'Open navigation menu',
    closeMenu: 'Close navigation menu',
    role: 'Senior Software Engineer · Full Stack · Education Platforms',
    portraitAlt: 'Portrait of Lucas Bezerra dos Santos',
    headline: 'Modernizing education platforms',
    headlineAccent: 'in production.',
    subhead:
      'I work across the stack on education platforms: frontend architecture, Node.js and Kotlin services, AWS integrations, observability, and analytics that support product and engineering decisions.',
    ctaCases: 'Explore my work',
    ctaEmail: 'Get in touch',
    location: 'Icó, CE · Brazil',
    platformGroup: 'Education platform · modernization',
    workflowGroup: 'Student progression workflow · contribution to one project',
    ecosystem: 'people reached across the ecosystem',
    apps: 'applications modernized',
    issues: 'issues specified',
    shipped: 'implemented by me',
    mapCenter: 'PLATFORM',
    mapDetails: {
      home: ['Home', 'Entry point to the education experience'],
      login: ['Login', 'Identity and access'],
      users: ['Registration', 'User management'],
      backoffice: ['Backoffice', 'Operations and support'],
    } as Record<System, [string, string]>,
    mapHint: 'Select a domain',
    impactLine:
      'These figures describe specific projects, not career totals. 5M+ is the reported reach of the ecosystem, not the user count for this workflow.',
    diagramNote: 'Conceptual diagram; private issues are not shown.',
    sectionCases: 'Work in context',
    progressionTitle: 'How I structured a school workflow for parallel implementation.',
    progressionIntro:
      'I broke a critical school workflow into issues with explicit scope, dependencies, and review criteria for AI-assisted implementation.',
    context: 'The challenge',
    contextProgression:
      'Deliver a mass student progression workflow while keeping its scope understandable, reviewable, and safe for school operations.',
    approach: 'My contribution',
    approachProgression:
      'I designed the workflow and scoped 60+ issues with specifications, blockers, and dependencies. I implemented 20+ and coordinated and reviewed the remaining work.',
    outcome: 'Delivery and validation',
    outcomeProgression:
      'Explicit specifications and dependencies gave AI agents bounded, reviewable tasks. The metrics presented here do not quantify adoption or delivery time, so I describe the work through its scope and technical contribution.',
    legacyTitle: 'Modernizing four legacy applications.',
    legacyIntro:
      'Home, Login, User Registration, and Backoffice supported essential parts of the education platform. I worked on modernizing the foundation while keeping operations running.',
    legacyApproach:
      'Business-domain boundaries, modular microfrontend architecture, and shared development practices.',
    legacyOutcome:
      'The architecture separated the four applications into independent domains. Operational outcomes are not quantified in this material.',
    domainNames: ['Home', 'Login', 'Registration', 'Backoffice'],
    aiEyebrow: 'AI-assisted engineering',
    aiTitle: 'Scoped tasks, guided execution, and technical review.',
    aiBody:
      'In this school workflow, I used explicit specifications and dependencies to guide AI agents implementing bounded tasks. My work included defining scope, implementing 20+ issues, and coordinating and reviewing the rest.',
    sddText:
      'I use spec-driven development (SDD): documenting scope, acceptance criteria, dependencies, and blockers so tasks can be implemented and reviewed with context.',
    strengths: [
      ['Frontend architecture', 'React · Microfrontends · Module Federation · Design systems'],
      ['Full-stack development', 'Node.js · Kotlin · BFFs · REST APIs'],
      ['AWS and distributed systems', 'Lambda · SQS · S3 · Service integration'],
      ['Observability and analytics', 'New Relic · Grafana · Metabase · Analytics instrumentation'],
      ['AI-assisted engineering', 'Specifications · Agents · Technical review'],
    ],
    expertiseIndex: 'FRONTEND / FULL STACK / AWS / ANALYTICS',
    aboutTitle: 'Architecture and evolution of production products.',
    aboutText:
      'I’m a full-stack software engineer and have worked as a Senior Front-end Software Engineer at Arco Educação since 2021. My experience includes React, Node.js, and Kotlin; AWS services (Lambda, SQS, and S3); observability with New Relic and Grafana; product analysis with Metabase; and analytics instrumentation.',
    arcoRole: 'Senior Front-end Software Engineer',
    arcoDesc: 'Education platforms, modular architecture, and legacy application evolution.',
    g4Role: 'Mid-level Front-end Developer',
    g4Desc:
      'Omnichannel platform serving 40,000+ monthly interactions, built with React, Socket.IO, and channel integrations.',
    familyRole: 'Full Stack Developer · FamilyFoods Project',
    familyDesc:
      'Delivery solution for small producers and local businesses, with a Laravel backend, Vue.js frontend, and React Native app.',
    education: 'Information Systems · IFCE',
    contactTitle: 'Let’s talk about the next challenge.',
    contactBody:
      'I’m interested in software engineering roles focused on frontend and platform architecture. For professional inquiries:',
    email: 'Send an email',
    emailAddress: 'lucassantoscrfbezerra@gmail.com',
    themeToDark: 'Switch to dark theme',
    themeToLight: 'Switch to light theme',
    langToEn: 'Switch to English',
    langToPt: 'Switch to Portuguese',
    skip: 'Skip to content',
    footer: 'Software with intent. Systems built to evolve.',
    top: 'Back to top',
  },
} as const
