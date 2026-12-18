export type Lang = "en" | "es" | "ca";

/* Localized routes: English at the root, Spanish under /es, Catalan
   under /ca. The route is the source of truth for language. */
export function langFromPathname(pathname: string): Lang {
  if (pathname === "/es" || pathname.startsWith("/es/")) return "es";
  if (pathname === "/ca" || pathname.startsWith("/ca/")) return "ca";
  return "en";
}

export function stripLocale(pathname: string): string {
  const stripped = pathname.replace(/^\/(es|ca)(?=\/|$)/, "");
  return stripped === "" ? "/" : stripped;
}

export function localePath(lang: Lang, path: string): string {
  if (lang === "en") return path;
  return path === "/" ? `/${lang}` : `/${lang}${path}`;
}


export const languages: Array<{ code: Lang; name: string }> = [
  { code: "en", name: "english" },
  { code: "es", name: "español" },
  { code: "ca", name: "català" },
];

const en = {
  nav: { home: "home", work: "work", about: "about", contact: "contact" },
  header: {
    homeLabel: "Home",
    mainNav: "Main",
    language: "Language",
    themeToLight: "Switch to light mode",
    themeToDark: "Switch to dark mode",
    themeToMetal: "Switch to gloss mode",
    light: "light",
    dark: "dark",
  },
  footerNav: "Footer",
  home: {
    kicker: "// product engineer",
    lede: "I build AI assistants and SaaS products.",
    viewWork: "view work ->",
    highlighted: "Highlighted projects",
  },
  work: {
    projects: "projects",
    project: "project",
    title: "work",
    filterLabel: "Filter projects",
    filters: {
      all: "all",
      product: "product",
      ai: "ai",
      chatbots: "chatbots",
      mobile: "mobile",
    } as Record<string, string>,
  },
  detail: {
    back: "<- work",
    backToWork: "<- back to work",
    caseStudy: "case study",
    role: "role",
    context: "context",
    period: "period",
    scope: "scope",
    stack: "stack",
    whatIBuilt: "what i built",
    overview: "// overview",
    stackHeading: "// stack",
    next: "next",
    openProject: "open project",
    notFound: "not found",
  },
  about: {
    kicker: "// whoami",
    ledeTop: "Product engineer in Barcelona.",
    ledeBottom: "Multimedia background, full-stack present.",
    facts: [
      ["base", "barcelona"],
      ["languages", "es / ca / en"],
      ["stack", "ts · react · node · nestjs"],
      ["focus", "ai assistants · saas · mobile"],
      ["education", "citm · upc"],
    ] as Array<[string, string]>,
    background: "// background",
    intro:
      "A multimedia graduate from CITM (UPC) with a postgraduate in full-stack web technologies from UPC School. I currently work as a Product Engineer at Polaris Technologies, where I am one of the developers building NEXEN, an AI-powered customer communications platform.",
    paragraphs: [
      [
        "applied AI",
        "is a large part of my work. I build AI assistants for customer service in chat and by voice, a citizen assistant for the public sector with retrieval-augmented generation and live-data tools, and the assistant features inside NEXEN, with MCP tools, human handoff and multilingual support. Outside work I research RAG, embeddings and document search, including Catalan embeddings.",
      ],
      [
        "product engineering",
        "means I work across the whole product: web, mobile and desktop clients, telephony and WebRTC, conversation flows, analytics and internationalisation, with TypeScript, React, React Native, Node.js and NestJS.",
      ],
      [
        "backend and data",
        "covers the systems underneath: PostgreSQL with pgvector for semantic search, Redis, multi-tenant data models, role-based access, payments and integrations with third-party services.",
      ],
      [
        "cloud and delivery",
        "is Docker, Google Cloud and CI/CD pipelines, with the environments, secrets and release process each product needs.",
      ],
      [
        "design and multimedia",
        "is where I started. Before Polaris I worked in web design and development and in HMI UX/UI testing for automotive. My interactive exhibition neuragest, built with p5.js and AI, won an award at the Setmana del Talent and was presented at Integrated Systems Europe. I also maintain notiflow, an open-source React notification library published on npm.",
      ],
    ] as Array<[string, string]>,
    skillsHeading: "// skills",
    skills: [
      "typescript, react & next.js",
      "react native",
      "node.js & nestjs",
      "llm, rag & ai agents",
      "postgresql & pgvector",
      "docker, gcp & ci/cd",
      "product & ux/ui design",
      "telephony & webrtc",
    ],
    profiles: "Profiles",
    contactLink: "contact ->",
  },
  contact: {
    kicker: "// ping",
    title: "let's talk",
    lede: "Tell me what you are building.",
    formLabel: "Contact form",
    profiles: "Profiles",
    name: "name",
    email: "email",
    message: "message",
    company: "company",
    send: "send ->",
    sending: "sending...",
    sent: "message sent.",
    error: "something went wrong. please try again.",
    networkError: "network error. please check your connection and try again.",
    dismiss: "dismiss",
  },
  notFound: {
    title: "not found",
    text: "This page does not exist.",
    home: "home ->",
    work: "work ->",
    backLabel: "Back to site",
  },
  popup: "For a better experience, use a desktop or laptop to explore this site.",
  palette: {
    label: "Command palette",
    placeholder: "type a command or search",
    noResults: "no results",
    pages: "pages",
    projects: "projects",
    actions: "actions",
    toggleTheme: "toggle theme",
    cycleLanguage: "cycle language (en/es/ca)",
    downloadCv: "download cv",
    copyEmail: "copy email",
    copied: "email copied",
    openLinkedin: "open linkedin",
    openGithub: "open github",
    shortcuts: "keyboard shortcuts",
    openPalette: "open command palette",
    hint: "cmd+k",
  },
  keys: {
    title: "// keyboard shortcuts",
    rows: [
      ["cmd/ctrl + k or /", "command palette"],
      ["g then h / w / a / c", "home / work / about / contact"],
      ["1-8", "open project by number"],
      ["t", "toggle theme"],
      ["l", "cycle language"],
      ["j / k", "scroll down / up"],
      ["g g / G", "top / bottom"],
      ["?", "this help"],
      ["esc", "close"],
    ] as Array<[string, string]>,
    close: "esc to close",
  },
};

export type UiStrings = typeof en;

const es: UiStrings = {
  nav: { home: "inicio", work: "proyectos", about: "sobre mí", contact: "contacto" },
  header: {
    homeLabel: "Inicio",
    mainNav: "Principal",
    language: "Idioma",
    themeToLight: "Cambiar a modo claro",
    themeToDark: "Cambiar a modo oscuro",
    themeToMetal: "Cambiar a modo glossy",
    light: "claro",
    dark: "oscuro",
  },
  footerNav: "Pie de página",
  home: {
    kicker: "// ingeniero de producto",
    lede: "Construyo asistentes de IA y productos SaaS.",
    viewWork: "ver proyectos ->",
    highlighted: "Proyectos destacados",
  },
  work: {
    projects: "proyectos",
    project: "proyecto",
    title: "proyectos",
    filterLabel: "Filtrar proyectos",
    filters: {
      all: "todo",
      product: "producto",
      ai: "ia",
      chatbots: "chatbots",
      mobile: "móvil",
    },
  },
  detail: {
    back: "<- proyectos",
    backToWork: "<- volver a proyectos",
    caseStudy: "caso de estudio",
    role: "rol",
    context: "contexto",
    period: "periodo",
    scope: "alcance",
    stack: "stack",
    whatIBuilt: "lo que construí",
    overview: "// resumen",
    stackHeading: "// stack",
    next: "siguiente",
    openProject: "abrir proyecto",
    notFound: "no encontrado",
  },
  about: {
    kicker: "// whoami",
    ledeTop: "Ingeniero de producto en Barcelona.",
    ledeBottom: "Fondo multimedia, presente full-stack.",
    facts: [
      ["base", "barcelona"],
      ["idiomas", "es / ca / en"],
      ["stack", "ts · react · node · nestjs"],
      ["foco", "asistentes de ia · saas · móvil"],
      ["formación", "citm · upc"],
    ],
    background: "// trayectoria",
    intro:
      "Graduado en Multimedia por el CITM (UPC), con un posgrado en tecnologías web full-stack en UPC School. Actualmente trabajo como Product Engineer en Polaris Technologies, donde soy uno de los desarrolladores que construyen NEXEN, una plataforma de comunicaciones con clientes potenciada con IA.",
    paragraphs: [
      [
        "la IA aplicada",
        "es una parte importante de mi trabajo. Construyo asistentes de IA para atención al cliente por chat y por voz, un asistente ciudadano para el sector público con generación aumentada por recuperación y herramientas de datos en tiempo real, y las funciones de asistente dentro de NEXEN, con herramientas MCP, traspaso a agentes humanos y soporte multilingüe. Fuera del trabajo investigo RAG, embeddings y búsqueda documental, incluidos embeddings en catalán.",
      ],
      [
        "la ingeniería de producto",
        "significa trabajar en todo el producto: clientes web, móviles y de escritorio, telefonía y WebRTC, flujos de conversación, analítica e internacionalización, con TypeScript, React, React Native, Node.js y NestJS.",
      ],
      [
        "backend y datos",
        "cubre los sistemas que hay debajo: PostgreSQL con pgvector para búsqueda semántica, Redis, modelos de datos multi-tenant, acceso por roles, pagos e integraciones con servicios de terceros.",
      ],
      [
        "cloud y despliegue",
        "es Docker, Google Cloud y pipelines de CI/CD, con los entornos, secretos y proceso de publicación que cada producto necesita.",
      ],
      [
        "diseño y multimedia",
        "es donde empecé. Antes de Polaris trabajé en diseño y desarrollo web y en testing HMI de UX/UI para automoción. Mi exposición interactiva neuragest, construida con p5.js e IA, ganó un premio en la Setmana del Talent y se presentó en Integrated Systems Europe. También mantengo notiflow, una librería open source de notificaciones para React publicada en npm.",
      ],
    ],
    skillsHeading: "// habilidades",
    skills: [
      "typescript, react y next.js",
      "react native",
      "node.js y nestjs",
      "llm, rag y agentes de ia",
      "postgresql y pgvector",
      "docker, gcp y ci/cd",
      "diseño de producto y ux/ui",
      "telefonía y webrtc",
    ],
    profiles: "Perfiles",
    contactLink: "contacto ->",
  },
  contact: {
    kicker: "// ping",
    title: "hablemos",
    lede: "Cuéntame qué estás construyendo.",
    formLabel: "Formulario de contacto",
    profiles: "Perfiles",
    name: "nombre",
    email: "correo",
    message: "mensaje",
    company: "empresa",
    send: "enviar ->",
    sending: "enviando...",
    sent: "mensaje enviado.",
    error: "algo ha ido mal. inténtalo de nuevo.",
    networkError: "error de red. revisa tu conexión e inténtalo de nuevo.",
    dismiss: "cerrar",
  },
  notFound: {
    title: "no encontrado",
    text: "Esta página no existe.",
    home: "inicio ->",
    work: "proyectos ->",
    backLabel: "Volver a la web",
  },
  popup: "Para una mejor experiencia, usa un ordenador de escritorio o portátil para explorar esta web.",
  palette: {
    label: "Paleta de comandos",
    placeholder: "escribe un comando o busca",
    noResults: "sin resultados",
    pages: "páginas",
    projects: "proyectos",
    actions: "acciones",
    toggleTheme: "cambiar tema",
    cycleLanguage: "cambiar idioma (en/es/ca)",
    downloadCv: "descargar cv",
    copyEmail: "copiar correo",
    copied: "correo copiado",
    openLinkedin: "abrir linkedin",
    openGithub: "abrir github",
    shortcuts: "atajos de teclado",
    openPalette: "abrir paleta de comandos",
    hint: "cmd+k",
  },
  keys: {
    title: "// atajos de teclado",
    rows: [
      ["cmd/ctrl + k o /", "paleta de comandos"],
      ["g y luego h / w / a / c", "inicio / proyectos / sobre mí / contacto"],
      ["1-8", "abrir proyecto por número"],
      ["t", "cambiar tema"],
      ["l", "cambiar idioma"],
      ["j / k", "desplazar abajo / arriba"],
      ["g g / G", "inicio / final"],
      ["?", "esta ayuda"],
      ["esc", "cerrar"],
    ] as Array<[string, string]>,
    close: "esc para cerrar",
  },
};

const ca: UiStrings = {
  nav: { home: "inici", work: "projectes", about: "sobre mi", contact: "contacte" },
  header: {
    homeLabel: "Inici",
    mainNav: "Principal",
    language: "Idioma",
    themeToLight: "Canviar a mode clar",
    themeToDark: "Canviar a mode fosc",
    themeToMetal: "Canviar a mode glossy",
    light: "clar",
    dark: "fosc",
  },
  footerNav: "Peu de pàgina",
  home: {
    kicker: "// enginyer de producte",
    lede: "Construeixo assistents d'IA i productes SaaS.",
    viewWork: "veure projectes ->",
    highlighted: "Projectes destacats",
  },
  work: {
    projects: "projectes",
    project: "projecte",
    title: "projectes",
    filterLabel: "Filtrar projectes",
    filters: {
      all: "tot",
      product: "producte",
      ai: "ia",
      chatbots: "chatbots",
      mobile: "mòbil",
    },
  },
  detail: {
    back: "<- projectes",
    backToWork: "<- tornar als projectes",
    caseStudy: "cas d'estudi",
    role: "rol",
    context: "context",
    period: "període",
    scope: "abast",
    stack: "stack",
    whatIBuilt: "què vaig construir",
    overview: "// resum",
    stackHeading: "// stack",
    next: "següent",
    openProject: "obrir projecte",
    notFound: "no trobat",
  },
  about: {
    kicker: "// whoami",
    ledeTop: "Enginyer de producte a Barcelona.",
    ledeBottom: "Fons multimèdia, present full-stack.",
    facts: [
      ["base", "barcelona"],
      ["idiomes", "es / ca / en"],
      ["stack", "ts · react · node · nestjs"],
      ["focus", "assistents d'ia · saas · mòbil"],
      ["formació", "citm · upc"],
    ],
    background: "// trajectòria",
    intro:
      "Graduat en Multimèdia pel CITM (UPC), amb un postgrau en tecnologies web full-stack a UPC School. Actualment treballo com a Product Engineer a Polaris Technologies, on soc un dels desenvolupadors que construeixen NEXEN, una plataforma de comunicacions amb clients potenciada amb IA.",
    paragraphs: [
      [
        "la IA aplicada",
        "és una part important de la meva feina. Construeixo assistents d'IA per a atenció al client per xat i per veu, un assistent ciutadà per al sector públic amb generació augmentada per recuperació i eines de dades en temps real, i les funcions d'assistent dins de NEXEN, amb eines MCP, traspàs a agents humans i suport multilingüe. Fora de la feina investigo RAG, embeddings i cerca documental, inclosos embeddings en català.",
      ],
      [
        "l'enginyeria de producte",
        "significa treballar en tot el producte: clients web, mòbils i d'escriptori, telefonia i WebRTC, fluxos de conversa, analítica i internacionalització, amb TypeScript, React, React Native, Node.js i NestJS.",
      ],
      [
        "backend i dades",
        "cobreix els sistemes que hi ha a sota: PostgreSQL amb pgvector per a cerca semàntica, Redis, models de dades multi-tenant, accés per rols, pagaments i integracions amb serveis de tercers.",
      ],
      [
        "cloud i desplegament",
        "és Docker, Google Cloud i pipelines de CI/CD, amb els entorns, secrets i procés de publicació que cada producte necessita.",
      ],
      [
        "disseny i multimèdia",
        "és on vaig començar. Abans de Polaris vaig treballar en disseny i desenvolupament web i en testing HMI d'UX/UI per a automoció. La meva exposició interactiva neuragest, construïda amb p5.js i IA, va guanyar un premi a la Setmana del Talent i es va presentar a Integrated Systems Europe. També mantinc notiflow, una llibreria open source de notificacions per a React publicada a npm.",
      ],
    ],
    skillsHeading: "// habilitats",
    skills: [
      "typescript, react i next.js",
      "react native",
      "node.js i nestjs",
      "llm, rag i agents d'ia",
      "postgresql i pgvector",
      "docker, gcp i ci/cd",
      "disseny de producte i ux/ui",
      "telefonia i webrtc",
    ],
    profiles: "Perfils",
    contactLink: "contacte ->",
  },
  contact: {
    kicker: "// ping",
    title: "parlem",
    lede: "Explica'm què estàs construint.",
    formLabel: "Formulari de contacte",
    profiles: "Perfils",
    name: "nom",
    email: "correu",
    message: "missatge",
    company: "empresa",
    send: "enviar ->",
    sending: "enviant...",
    sent: "missatge enviat.",
    error: "alguna cosa ha anat malament. torna-ho a provar.",
    networkError: "error de xarxa. revisa la connexió i torna-ho a provar.",
    dismiss: "tancar",
  },
  notFound: {
    title: "no trobat",
    text: "Aquesta pàgina no existeix.",
    home: "inici ->",
    work: "projectes ->",
    backLabel: "Tornar al web",
  },
  popup: "Per a una millor experiència, fes servir un ordinador d'escriptori o portàtil per explorar aquest web.",
  palette: {
    label: "Paleta de comandes",
    placeholder: "escriu una comanda o cerca",
    noResults: "sense resultats",
    pages: "pàgines",
    projects: "projectes",
    actions: "accions",
    toggleTheme: "canviar tema",
    cycleLanguage: "canviar idioma (en/es/ca)",
    downloadCv: "descarregar cv",
    copyEmail: "copiar correu",
    copied: "correu copiat",
    openLinkedin: "obrir linkedin",
    openGithub: "obrir github",
    shortcuts: "dreceres de teclat",
    openPalette: "obrir paleta de comandes",
    hint: "cmd+k",
  },
  keys: {
    title: "// dreceres de teclat",
    rows: [
      ["cmd/ctrl + k o /", "paleta de comandes"],
      ["g i després h / w / a / c", "inici / projectes / sobre mi / contacte"],
      ["1-8", "obrir projecte per número"],
      ["t", "canviar tema"],
      ["l", "canviar idioma"],
      ["j / k", "desplaçar avall / amunt"],
      ["g g / G", "inici / final"],
      ["?", "aquesta ajuda"],
      ["esc", "tancar"],
    ] as Array<[string, string]>,
    close: "esc per tancar",
  },
};

export const ui: Record<Lang, UiStrings> = { en, es, ca };

export interface ProjectText {
  title: string;
  subtitle: string;
  summary: string;
  description: string[];
  context: string;
  role: string;
  period?: string;
  highlights: string[];
  linkLabel?: string;
}

/* Localized project copy. English lives in data.ts (canonical for crawlers). */
export const projectText: Record<string, Partial<Record<Lang, ProjectText>>> = {
  nexen: {
    es: {
      title: "NEXEN",
      subtitle: "Plataforma de comunicaciones con clientes potenciada con IA",
      summary:
        "Una plataforma multi-tenant que reúne conversaciones con clientes, telefonía, asistentes de IA y analítica en un solo producto, publicado como app web, móvil y de escritorio.",
      description: [
        "NEXEN es una plataforma de comunicaciones con clientes construida en Polaris Technologies. Combina una bandeja de entrada omnicanal, telefonía y llamadas WebRTC, asistentes de IA con herramientas MCP, un motor de flujos de conversación y analítica en un único producto multi-tenant.",
        "El mismo producto se publica como app web, app móvil y app de escritorio. Mi trabajo abarca todo el stack, desde el modelado de datos y las APIs hasta las interfaces en tiempo real, los clientes móvil y de escritorio, la internacionalización y el despliegue en Google Cloud.",
      ],
      context: "Producto de trabajo",
      role: "Ingeniería de producto, full stack, móvil y escritorio",
      highlights: [
        "Bandeja omnicanal con conversaciones actualizadas en tiempo real",
        "Asistentes de IA que llaman a herramientas del producto mediante MCP",
        "Telefonía y llamadas WebRTC en web, móvil y escritorio",
        "Motor de flujos de conversación con analítica e informes",
        "Internacionalización en más de 8 idiomas, incluido soporte de derecha a izquierda",
        "CI/CD y herramientas de publicación para web, móvil y escritorio",
      ],
    },
    ca: {
      title: "NEXEN",
      subtitle: "Plataforma de comunicacions amb clients potenciada amb IA",
      summary:
        "Una plataforma multi-tenant que reuneix converses amb clients, telefonia, assistents d'IA i analítica en un sol producte, publicat com a app web, mòbil i d'escriptori.",
      description: [
        "NEXEN és una plataforma de comunicacions amb clients construïda a Polaris Technologies. Combina una safata d'entrada omnicanal, telefonia i trucades WebRTC, assistents d'IA amb eines MCP, un motor de fluxos de conversa i analítica en un únic producte multi-tenant.",
        "El mateix producte es publica com a app web, app mòbil i app d'escriptori. La meva feina abasta tot l'stack, des del modelatge de dades i les APIs fins a les interfícies en temps real, els clients mòbil i d'escriptori, la internacionalització i el desplegament a Google Cloud.",
      ],
      context: "Producte de feina",
      role: "Enginyeria de producte, full stack, mòbil i escriptori",
      highlights: [
        "Safata omnicanal amb converses actualitzades en temps real",
        "Assistents d'IA que criden eines del producte mitjançant MCP",
        "Telefonia i trucades WebRTC en web, mòbil i escriptori",
        "Motor de fluxos de conversa amb analítica i informes",
        "Internacionalització en més de 8 idiomes, inclòs suport de dreta a esquerra",
        "CI/CD i eines de publicació per a web, mòbil i escriptori",
      ],
    },
  },
  "citizen-ai-assistant": {
    es: {
      title: "asistente ciudadano de IA",
      subtitle: "Asistente para el sector público con RAG y herramientas de datos en tiempo real",
      summary:
        "Un asistente de IA para la ciudadanía de una administración municipal, que responde desde contenido oficial y datos de la ciudad en tiempo real, en el idioma de cada persona.",
      description: [
        "Un asistente ciudadano de IA construido para una administración municipal y servido a través de un canal de comunicaciones con clientes. Responde preguntas desde el corpus web oficial del municipio, mantenido al día por un rastreador incremental semanal e indexado para generación aumentada por recuperación.",
        "Más allá de los documentos, el asistente llama a herramientas de datos en tiempo real de autobuses, trenes, meteorología, calidad del aire y niveles de ruido. Detecta el idioma de la persona entre más de 100 idiomas, avisa de que es una IA y traspasa la conversación a una persona cuando hace falta.",
      ],
      context: "Trabajo, sector público",
      role: "Desarrollo, pipeline de RAG y herramientas de datos en tiempo real",
      period: "2026",
      highlights: [
        "RAG sobre el corpus web municipal con rastreador incremental semanal",
        "Herramientas de datos en tiempo real de transporte, meteorología, aire y ruido",
        "Detección de idioma entre más de 100 idiomas",
        "Aviso de IA y traspaso a agentes humanos",
        "Trabajo de latencia con prefetch, caché de prompts y respuestas en varias partes",
      ],
    },
    ca: {
      title: "assistent ciutadà d'IA",
      subtitle: "Assistent per al sector públic amb RAG i eines de dades en temps real",
      summary:
        "Un assistent d'IA per a la ciutadania d'una administració municipal, que respon des de contingut oficial i dades de la ciutat en temps real, en l'idioma de cada persona.",
      description: [
        "Un assistent ciutadà d'IA construït per a una administració municipal i servit a través d'un canal de comunicacions amb clients. Respon preguntes des del corpus web oficial del municipi, mantingut al dia per un rastrejador incremental setmanal i indexat per a generació augmentada per recuperació.",
        "Més enllà dels documents, l'assistent crida eines de dades en temps real d'autobusos, trens, meteorologia, qualitat de l'aire i nivells de soroll. Detecta l'idioma de la persona entre més de 100 idiomes, avisa que és una IA i traspassa la conversa a una persona quan cal.",
      ],
      context: "Feina, sector públic",
      role: "Desenvolupament, pipeline de RAG i eines de dades en temps real",
      period: "2026",
      highlights: [
        "RAG sobre el corpus web municipal amb rastrejador incremental setmanal",
        "Eines de dades en temps real de transport, meteorologia, aire i soroll",
        "Detecció d'idioma entre més de 100 idiomes",
        "Avís d'IA i traspàs a agents humans",
        "Treball de latència amb prefetch, memòria cau de prompts i respostes en diverses parts",
      ],
    },
  },
  "ai-chat-voice-agents": {
    es: {
      title: "agentes de IA de chat y voz",
      subtitle: "Asistentes de atención al cliente para webs y llamadas telefónicas",
      summary:
        "Una familia de asistentes de IA que he estado desarrollando para atención al cliente, que responden por chat y por voz, con bases de conocimiento, herramientas y traspaso a personas.",
      description: [
        "Una serie de asistentes de IA para atención al cliente en varios sectores, incluidas webs de empresas y una plataforma de servicios multidominio. Cada asistente responde desde su propia base de conocimiento y sus prompts, llama a herramientas cuando necesita información en tiempo real y traspasa la conversación a una persona cuando hace falta.",
        "La misma lógica de agente funciona en chat y en flujos de llamada de voz, así que los clientes reciben respuestas coherentes escriban o llamen. Los asistentes funcionan sobre una plataforma de agentes compartida conectada a un producto de comunicaciones con clientes, con configuración por empresa y aviso de IA en la primera respuesta.",
      ],
      context: "Trabajo, IA aplicada",
      role: "Desarrollo, prompts, herramientas y flujos de voz",
      period: "2025 - actualidad",
      highlights: [
        "Asistentes de chat para webs de empresas y clientes",
        "Bots de voz que se unen a flujos de llamada telefónica",
        "Bases de conocimiento y prompts ajustados por web y sector",
        "Llamadas a herramientas para consultas en tiempo real durante la conversación",
        "Traspaso a personas y gestión de inactividad",
        "Plataforma de agentes compartida con configuración por empresa",
      ],
    },
    ca: {
      title: "agents d'IA de xat i veu",
      subtitle: "Assistents d'atenció al client per a webs i trucades telefòniques",
      summary:
        "Una família d'assistents d'IA que he estat desenvolupant per a atenció al client, que responen per xat i per veu, amb bases de coneixement, eines i traspàs a persones.",
      description: [
        "Una sèrie d'assistents d'IA per a atenció al client en diversos sectors, incloses webs d'empreses i una plataforma de serveis multidomini. Cada assistent respon des de la seva pròpia base de coneixement i els seus prompts, crida eines quan necessita informació en temps real i traspassa la conversa a una persona quan cal.",
        "La mateixa lògica d'agent funciona en xat i en fluxos de trucada de veu, així que els clients reben respostes coherents escriguin o truquin. Els assistents funcionen sobre una plataforma d'agents compartida connectada a un producte de comunicacions amb clients, amb configuració per empresa i avís d'IA en la primera resposta.",
      ],
      context: "Feina, IA aplicada",
      role: "Desenvolupament, prompts, eines i fluxos de veu",
      period: "2025 - actualitat",
      highlights: [
        "Assistents de xat per a webs d'empreses i clients",
        "Bots de veu que s'uneixen a fluxos de trucada telefònica",
        "Bases de coneixement i prompts ajustats per web i sector",
        "Crides a eines per a consultes en temps real durant la conversa",
        "Traspàs a persones i gestió d'inactivitat",
        "Plataforma d'agents compartida amb configuració per empresa",
      ],
    },
  },
  neuragest: {
    es: {
      title: "neuragest",
      subtitle: "Exposición interactiva premiada",
      summary:
        "Una exposición interactiva construida con p5.js e IA, presentada en Integrated Systems Europe 2024 y premiada en la Setmana del Talent.",
      description: [
        "neuragest es una exposición interactiva donde los visitantes crean arte generativo a través de una interfaz en directo. Nació de Generative Splatter Painting, mi proyecto final de grado en el CITM (UPC), una versión digital de las pinturas de salpicaduras de Pollock.",
        "El proyecto recibió el Award for Development del Clúster Audiovisual de Catalunya y se presentó en Integrated Systems Europe (ISE) 2024.",
      ],
      context: "Proyecto independiente",
      role: "Concepto, desarrollo, instalación y análisis",
      period: "2023 - 2024",
      highlights: [
        "Interfaz de pintura generativa en tiempo real para visitantes de la exposición",
        "Evolución de mi proyecto final de grado en el CITM (UPC)",
        "Award for Development, Clúster Audiovisual de Catalunya",
        "Presentado en Integrated Systems Europe (ISE) 2024",
      ],
      linkLabel: "ver el tráiler",
    },
    ca: {
      title: "neuragest",
      subtitle: "Exposició interactiva premiada",
      summary:
        "Una exposició interactiva construïda amb p5.js i IA, presentada a Integrated Systems Europe 2024 i premiada a la Setmana del Talent.",
      description: [
        "neuragest és una exposició interactiva on els visitants creen art generatiu a través d'una interfície en directe. Va néixer de Generative Splatter Painting, el meu projecte final de grau al CITM (UPC), una versió digital de les pintures d'esquitxades de Pollock.",
        "El projecte va rebre l'Award for Development del Clúster Audiovisual de Catalunya i es va presentar a Integrated Systems Europe (ISE) 2024.",
      ],
      context: "Projecte independent",
      role: "Concepte, desenvolupament, instal·lació i anàlisi",
      period: "2023 - 2024",
      highlights: [
        "Interfície de pintura generativa en temps real per a visitants de l'exposició",
        "Evolució del meu projecte final de grau al CITM (UPC)",
        "Award for Development, Clúster Audiovisual de Catalunya",
        "Presentat a Integrated Systems Europe (ISE) 2024",
      ],
      linkLabel: "veure el tràiler",
    },
  },
  notiflow: {
    es: {
      title: "notiflow",
      subtitle: "Librería open source de notificaciones para React",
      summary:
        "Una librería ligera de notificaciones para React y TypeScript publicada en npm, con API de provider y hooks y una web de demo en directo.",
      description: [
        "notiflow es una librería open source de notificaciones para React. Ofrece una API de provider y hooks para que cualquier parte de una app pueda lanzar notificaciones personalizables sin montar su propio sistema de toasts.",
        "Soporta arrastrar para descartar y pausa al pasar el cursor, y se publica con tests, una web de demo y documentación.",
      ],
      context: "Open source",
      role: "Diseño, desarrollo, documentación y publicación",
      period: "2025 - 2026",
      highlights: [
        "API de provider y hooks para notificaciones en cualquier parte de una app",
        "Arrastrar para descartar y pausa al pasar el cursor",
        "Publicada en npm con demo en directo y documentación",
        "Testeada con Vitest y publicada mediante GitHub Actions",
      ],
      linkLabel: "abrir la demo",
    },
    ca: {
      title: "notiflow",
      subtitle: "Llibreria open source de notificacions per a React",
      summary:
        "Una llibreria lleugera de notificacions per a React i TypeScript publicada a npm, amb API de provider i hooks i un web de demo en directe.",
      description: [
        "notiflow és una llibreria open source de notificacions per a React. Ofereix una API de provider i hooks perquè qualsevol part d'una app pugui llançar notificacions personalitzables sense muntar el seu propi sistema de toasts.",
        "Suporta arrossegar per descartar i pausa en passar-hi el cursor, i es publica amb tests, un web de demo i documentació.",
      ],
      context: "Open source",
      role: "Disseny, desenvolupament, documentació i publicació",
      period: "2025 - 2026",
      highlights: [
        "API de provider i hooks per a notificacions a qualsevol part d'una app",
        "Arrossegar per descartar i pausa en passar-hi el cursor",
        "Publicada a npm amb demo en directe i documentació",
        "Testejada amb Vitest i publicada mitjançant GitHub Actions",
      ],
      linkLabel: "obrir la demo",
    },
  },
  "rag-embeddings-research": {
    es: {
      title: "investigación en RAG y embeddings",
      subtitle: "Búsqueda documental con recuperación híbrida y embeddings en catalán",
      summary:
        "Investigación personal sobre generación aumentada por recuperación: búsqueda híbrida sobre documentos, reranking, respuestas en streaming con citas y un modelo de embeddings en catalán ajustado.",
      description: [
        "Una línea de proyectos personales que explora cómo se comporta la generación aumentada por recuperación fuera de las demos. Los sistemas ingieren documentos y feeds, los indexan para recuperación híbrida y emiten respuestas en streaming que citan sus fuentes.",
        "Una rama de la investigación ajusta un modelo de embeddings para catalán con noticias y datos locales, incluidas consultas sintéticas generadas para entrenamiento y evaluación.",
      ],
      context: "Investigación personal",
      role: "Investigación, desarrollo y evaluación",
      period: "En curso",
      highlights: [
        "Recuperación híbrida que combina búsqueda de texto completo y búsqueda vectorial",
        "Reranking con cross-encoder antes de generar la respuesta",
        "Respuestas en streaming con citas a los documentos fuente",
        "Modelo de embeddings en catalán ajustado con datos locales",
      ],
    },
    ca: {
      title: "investigació en RAG i embeddings",
      subtitle: "Cerca documental amb recuperació híbrida i embeddings en català",
      summary:
        "Investigació personal sobre generació augmentada per recuperació: cerca híbrida sobre documents, reranking, respostes en streaming amb cites i un model d'embeddings en català ajustat.",
      description: [
        "Una línia de projectes personals que explora com es comporta la generació augmentada per recuperació fora de les demos. Els sistemes ingereixen documents i feeds, els indexen per a recuperació híbrida i emeten respostes en streaming que citen les seves fonts.",
        "Una branca de la investigació ajusta un model d'embeddings per a català amb notícies i dades locals, incloses consultes sintètiques generades per a entrenament i avaluació.",
      ],
      context: "Investigació personal",
      role: "Investigació, desenvolupament i avaluació",
      period: "En curs",
      highlights: [
        "Recuperació híbrida que combina cerca de text complet i cerca vectorial",
        "Reranking amb cross-encoder abans de generar la resposta",
        "Respostes en streaming amb cites als documents font",
        "Model d'embeddings en català ajustat amb dades locals",
      ],
    },
  },
  "stroke-assessment-toolkit": {
    es: {
      title: "kit de evaluación de ictus",
      subtitle: "Apps móviles y panel clínico para la gestión de casos de ictus",
      summary:
        "Un conjunto de herramientas para la respuesta al ictus: apps de evaluación en campo para personal de emergencias y un panel web para equipos hospitalarios.",
      description: [
        "Un conjunto de herramientas que apoyan la respuesta al ictus y la gestión clínica de casos. Las apps móviles permiten al personal de emergencias hacer evaluaciones estandarizadas de gravedad del ictus en campo y gestionar los casos durante todo su ciclo de vida, desde la creación y asignación hasta el seguimiento del resultado.",
        "Un panel web da a la administración hospitalaria vistas multiorganización, gestión de usuarios y control de acceso por roles.",
      ],
      context: "Trabajo, sector salud",
      role: "Full stack, arquitectura y móvil",
      period: "2024 - actualidad",
      highlights: [
        "Evaluaciones estandarizadas de gravedad del ictus en campo",
        "Creación, asignación y seguimiento de casos",
        "App de evaluación multilingüe con builds para tiendas",
        "Panel hospitalario con control de acceso por roles",
        "Notificaciones push de novedades de los casos",
      ],
    },
    ca: {
      title: "kit d'avaluació d'ictus",
      subtitle: "Apps mòbils i panell clínic per a la gestió de casos d'ictus",
      summary:
        "Un conjunt d'eines per a la resposta a l'ictus: apps d'avaluació en camp per a personal d'emergències i un panell web per a equips hospitalaris.",
      description: [
        "Un conjunt d'eines que donen suport a la resposta a l'ictus i a la gestió clínica de casos. Les apps mòbils permeten al personal d'emergències fer avaluacions estandarditzades de gravetat de l'ictus en camp i gestionar els casos durant tot el seu cicle de vida, des de la creació i assignació fins al seguiment del resultat.",
        "Un panell web dona a l'administració hospitalària vistes multiorganització, gestió d'usuaris i control d'accés per rols.",
      ],
      context: "Feina, sector salut",
      role: "Full stack, arquitectura i mòbil",
      period: "2024 - actualitat",
      highlights: [
        "Avaluacions estandarditzades de gravetat de l'ictus en camp",
        "Creació, assignació i seguiment de casos",
        "App d'avaluació multilingüe amb builds per a botigues",
        "Panell hospitalari amb control d'accés per rols",
        "Notificacions push de novetats dels casos",
      ],
    },
  },
  "funerary-services-platform": {
    es: {
      title: "plataforma de servicios funerarios",
      subtitle: "Plataforma multidominio de comercio y servicios con CMS headless",
      summary:
        "Un solo código que sirve varios dominios con marca propia, con un CMS headless, una tienda online y gestión automatizada de envíos de formularios.",
      description: [
        "Una plataforma multidominio para una empresa de servicios funerarios, donde cada ubicación opera bajo su propio dominio y el enrutado por dominio controla todo el contenido y la lógica desde un único código.",
        "Un CMS headless permite al cliente gestionar el contenido sin tocar código. La plataforma incluye una tienda de comercio electrónico conectada a un sistema de terceros, pagos con tarjeta y enrutado automático de los envíos de formularios al equipo interno.",
      ],
      context: "Trabajo, sector servicios",
      role: "Full stack, arquitectura e integraciones",
      period: "2025",
      highlights: [
        "Enrutado por dominio para varias webs con marca propia en un solo código",
        "CMS headless para que el cliente edite contenido sin cambios de código",
        "Tienda de comercio electrónico sincronizada con un sistema de terceros",
        "Pagos con tarjeta y enrutado automatizado de formularios al equipo interno",
        "Redirecciones SEO y blogs por dominio",
        "Chatbot y bot de voz de IA para consultas de clientes, con traspaso a personas",
      ],
    },
    ca: {
      title: "plataforma de serveis funeraris",
      subtitle: "Plataforma multidomini de comerç i serveis amb CMS headless",
      summary:
        "Un sol codi que serveix diversos dominis amb marca pròpia, amb un CMS headless, una botiga en línia i gestió automatitzada d'enviaments de formularis.",
      description: [
        "Una plataforma multidomini per a una empresa de serveis funeraris, on cada ubicació opera sota el seu propi domini i l'encaminament per domini controla tot el contingut i la lògica des d'un únic codi.",
        "Un CMS headless permet al client gestionar el contingut sense tocar codi. La plataforma inclou una botiga de comerç electrònic connectada a un sistema de tercers, pagaments amb targeta i encaminament automàtic dels enviaments de formularis a l'equip intern.",
      ],
      context: "Feina, sector serveis",
      role: "Full stack, arquitectura i integracions",
      period: "2025",
      highlights: [
        "Encaminament per domini per a diversos webs amb marca pròpia en un sol codi",
        "CMS headless perquè el client editi contingut sense canvis de codi",
        "Botiga de comerç electrònic sincronitzada amb un sistema de tercers",
        "Pagaments amb targeta i encaminament automatitzat de formularis a l'equip intern",
        "Redireccions SEO i blogs per domini",
        "Xatbot i bot de veu d'IA per a consultes de clients, amb traspàs a persones",
      ],
    },
  },
};

/* Per-locale page metadata (titles/descriptions) for SSR wrappers. */
export const pageMeta: Record<
  Lang,
  Record<"home" | "work" | "about" | "contact", { title: string; description: string }>
> = {
  en: {
    home: {
      title: "Marc López, Product Engineer (Full-Stack) in Barcelona",
      description:
        "Portfolio of Marc López Soler, a Product Engineer in Barcelona building SaaS, AI assistants and mobile products with TypeScript, React, React Native, Node.js and NestJS.",
    },
    work: {
      title: "Work | Marc López portfolio",
      description:
        "Projects by Marc López Soler: NEXEN, citizen AI assistant, AI chat and voice agents, neuragest, notiflow, RAG and embeddings research, and health and services platforms.",
    },
    about: {
      title: "About | Marc López portfolio",
      description:
        "About Marc López Soler, Product Engineer in Barcelona. Multimedia and design background, full-stack development, applied AI, chatbots and voice agents, SaaS and mobile products.",
    },
    contact: {
      title: "Contact | Marc López portfolio",
      description:
        "Contact Marc López Soler, Product Engineer (Full-Stack) based in Barcelona.",
    },
  },
  es: {
    home: {
      title: "Marc López, ingeniero de producto (full-stack) en Barcelona",
      description:
        "Portfolio de Marc López Soler, ingeniero de producto en Barcelona. Construye SaaS, asistentes de IA y productos móviles con TypeScript, React, React Native, Node.js y NestJS.",
    },
    work: {
      title: "Proyectos | Portfolio de Marc López",
      description:
        "Proyectos de Marc López Soler: NEXEN, asistente ciudadano de IA, agentes de IA de chat y voz, neuragest, notiflow, investigación en RAG y embeddings, y plataformas de salud y servicios.",
    },
    about: {
      title: "Sobre mí | Portfolio de Marc López",
      description:
        "Sobre Marc López Soler, ingeniero de producto en Barcelona. Fondo multimedia y de diseño, desarrollo full-stack, IA aplicada, chatbots y agentes de voz, SaaS y productos móviles.",
    },
    contact: {
      title: "Contacto | Portfolio de Marc López",
      description:
        "Contacta con Marc López Soler, ingeniero de producto (full-stack) en Barcelona.",
    },
  },
  ca: {
    home: {
      title: "Marc López, enginyer de producte (full-stack) a Barcelona",
      description:
        "Portafoli de Marc López Soler, enginyer de producte a Barcelona. Construeix SaaS, assistents d'IA i productes mòbils amb TypeScript, React, React Native, Node.js i NestJS.",
    },
    work: {
      title: "Projectes | Portafoli de Marc López",
      description:
        "Projectes de Marc López Soler: NEXEN, assistent ciutadà d'IA, agents d'IA de xat i veu, neuragest, notiflow, investigació en RAG i embeddings, i plataformes de salut i serveis.",
    },
    about: {
      title: "Sobre mi | Portafoli de Marc López",
      description:
        "Sobre Marc López Soler, enginyer de producte a Barcelona. Fons multimèdia i de disseny, desenvolupament full-stack, IA aplicada, xatbots i agents de veu, SaaS i productes mòbils.",
    },
    contact: {
      title: "Contacte | Portafoli de Marc López",
      description:
        "Contacta amb Marc López Soler, enginyer de producte (full-stack) a Barcelona.",
    },
  },
};

/* Factual scope/proof line per project, derived only from the existing
   project copy above. No invented metrics. */
export const projectScope: Record<string, Record<Lang, string>> = {
  nexen: {
    en: "web + mobile + desktop / 8+ languages incl. RTL / telephony + WebRTC / MCP tools",
    es: "web + móvil + escritorio / 8+ idiomas incl. RTL / telefonía + WebRTC / herramientas MCP",
    ca: "web + mòbil + escriptori / 8+ idiomes incl. RTL / telefonia + WebRTC / eines MCP",
  },
  "citizen-ai-assistant": {
    en: "100+ language detection / weekly incremental crawler / live transport, weather, air quality and noise tools",
    es: "detección de 100+ idiomas / crawler incremental semanal / datos en vivo de transporte, tiempo, aire y ruido",
    ca: "detecció de 100+ idiomes / crawler incremental setmanal / dades en viu de transport, temps, aire i soroll",
  },
  "ai-chat-voice-agents": {
    en: "chat + voice channels / per-company knowledge bases / tool calling / human handoff",
    es: "canales de chat + voz / bases de conocimiento por empresa / tool calling / traspaso a humanos",
    ca: "canals de xat + veu / bases de coneixement per empresa / tool calling / traspàs a humans",
  },
  neuragest: {
    en: "presented at ISE 2024 / Award for Development, Clúster Audiovisual de Catalunya",
    es: "presentado en ISE 2024 / premio al desarrollo, Clúster Audiovisual de Catalunya",
    ca: "presentat a ISE 2024 / premi al desenvolupament, Clúster Audiovisual de Catalunya",
  },
  notiflow: {
    en: "published on npm / provider + hooks API / tests, demo and docs",
    es: "publicado en npm / API de provider + hooks / tests, demo y documentación",
    ca: "publicat a npm / API de provider + hooks / tests, demo i documentació",
  },
  "rag-embeddings-research": {
    en: "hybrid full-text + vector retrieval / reranking / streamed answers with citations / Catalan embeddings",
    es: "recuperación híbrida texto + vectores / reranking / respuestas en streaming con citas / embeddings en catalán",
    ca: "recuperació híbrida text + vectors / reranking / respostes en streaming amb cites / embeddings en català",
  },
  "stroke-assessment-toolkit": {
    en: "field assessment apps + hospital dashboard / case lifecycle / role-based access / push notifications",
    es: "apps de evaluación en campo + panel hospitalario / ciclo de vida de casos / acceso por roles / notificaciones push",
    ca: "apps d'avaluació al camp + panell hospitalari / cicle de vida de casos / accés per rols / notificacions push",
  },
  "funerary-services-platform": {
    en: "multiple branded domains, one codebase / headless CMS / e-commerce + card payments / AI chatbot + voice bot",
    es: "varios dominios de marca, un codebase / CMS headless / e-commerce + pago con tarjeta / chatbot y voice bot de IA",
    ca: "diversos dominis de marca, un codebase / CMS headless / e-commerce + pagament amb targeta / xatbot i voice bot d'IA",
  },
};
