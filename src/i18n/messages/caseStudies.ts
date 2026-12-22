const en = {
  meta: {
    title: "Case Studies",
    descriptionLead:
      "Client proof: Urban Stone Collective lead system and Queen City Soundboard platform. Echo and Grok operator notes are studio research that informs client agent integrations.",
  },
  list: {
    eyebrow: "Client proof · studio research",
    headingStart: "Lead systems and platforms",
    headingAccent: "we already run",
    intro:
      "Primary ICP: local trade and service (Urban Stone). Secondary: local listings (Queen City Soundboard). Echo and Grok notes below are studio research — the same class of agent can be integrated when discovery names it.",
    timeline: "Timeline: ",
    readFull: "Read full case study",
    ctaHeading: "Want to be the next case study?",
    ctaBody:
      "Start with a discovery sprint. Pricing is custom to each business — send an inquiry or book discovery and we'll share a written quote.",
  },
  detail: {
    allCaseStudies: "All Case Studies",
    allCaseStudiesBack: "← All Case Studies",
    client: "Client: ",
    timeline: "Timeline: ",
    problem: "The Problem",
    approach: "Our Approach",
    architecture: "Architecture Snapshot",
    outcomes: "Project Outcomes",
    nextIteration: "Next Iteration Roadmap",
    ctaHeading: "Build something similar?",
    ctaBody:
      "Book a discovery call to scope this pattern for your business, or review the lead system and platform offers.",
    openSample: "Open CEO guided sample",
  },
  featured: {
    eyebrow: "Case Studies",
    heading: "Client proof first. Studio research labeled.",
    allCaseStudies: "All case studies",
    readCaseStudy: "Read case study",
    visitProject: "Visit project",
    projects: {
      "urban-stone": {
        title: "Urban Stone Collective",
        subtitle: "Countertop Fabrication — Website & Lead System",
        category: "Lead system · live client",
        description:
          "Website and lead system for a granite, quartz, and quartzite countertop fabricator serving greater Cincinnati and Northern Kentucky. Quote requests and the Onyx chat email sales@. Onyx uses Ollama. A permit lead-sourcer runs unattended, and new leads are filed in a private CRM.",
        tags: ["Lead Capture", "Permit sourcer", "CRM"],
        stack: ["Next.js", "Ollama", "Supabase"],
      },
      "queen-city-soundboard": {
        title: "Queen City Soundboard",
        subtitle: "Cincinnati & NKY Live Events Guide",
        category: "Platform · live client",
        description:
          "A guide to live music, comedy, and cultural events across Cincinnati and Northern Kentucky. Local calendar, official ticket links, city pages, and event submissions held for review. Social images are hosted by the site. Posting them is not automated yet.",
        tags: ["Event Calendar", "Structured Data", "Local SEO"],
        stack: ["Next.js 16", "Supabase", "Vercel"],
      },
      "openclaw-agent": {
        title: "OpenClaw, private Echo runtime",
        subtitle: "Cloud network, sandbox, gated tools",
        category: "Studio research",
        description:
          "Echo keeps OpenClaw in a private cloud network. The session is sandboxed, and tool use sits behind gates. Studio research that informs how we integrate agents for clients — not a client brand for sale.",
        tags: ["Sandbox", "Gated tools", "Private network"],
        stack: ["OpenClaw", "Cloud network", "Owner approval"],
      },
      "grok-operators": {
        title: "Grok operator environments",
        subtitle: "Isolated checkouts, review before any push",
        category: "Studio research",
        description:
          "Grok sessions work inside one checkout per project, and a Python virtual environment when the runtime needs one. They draft changes, then stop for approval. The same class of agent can be integrated into a client build when discovery names it.",
        tags: ["Human review", "Isolated environments", "Native workflows"],
        stack: ["Grok", "Python venv", "Per-project checkout"],
      },
    },
  },
  studies: {
    "urban-stone": {
      title: "Urban Stone Collective — Countertop Website & Lead System",
      client: "Urban Stone Collective (Amazon Granite LLC)",
      category: "Lead system",
      tags: ["Local Business", "Lead Capture", "Automation"],
      summary:
        "Website and lead system for Urban Stone Collective, a granite, quartz, and quartzite countertop fabrication and installation company serving greater Cincinnati and Northern Kentucky.",
      problem:
        "Urban Stone Collective fabricates and installs custom countertops for homeowners, remodelers, and builders, with a 3–5 day turnaround from deposit to install. It needed a fast, credible web presence that turns local search traffic into quote requests and routes every lead to the sales inbox without manual copying.",
      approach:
        "We built a Next.js site on Vercel. Quote requests, the on-site Onyx chat, and contractor estimates email sales@ through Resend. After that email succeeds, the contact and intake are saved into a private Supabase CRM and matched to an existing contact by email, phone, or company. Onyx answers through Ollama, using Urban Stone's playbook. Trade partners use a contractor portal with magic-link sign-in. A permit-only lead-sourcer emails matched Hamilton County, Cincinnati, and Butler County permits to sales@, then files them in that same CRM. It does not contact the contractor.",
      architecture: [
        "Next.js Pages router on Vercel, React 19",
        "Onyx chat → Ollama, with the Urban Stone playbook as the prompt",
        "Quote form, Onyx chat, and contractor estimates → Resend email to sales@, then a private Supabase CRM intake",
        "Contractor portal with Supabase access control and Resend mail",
        "Spanish-language page (/es) and coverage page",
        "Schema.org HomeAndConstructionBusiness, Service, and FAQPage markup",
        "Lead-sourcer for Hamilton County, Cincinnati, and Butler County permits only",
      ],
      timeline: "Live at urbanstone.co; ongoing iteration",
      impactHeading: "What's live",
      impact: [
        "Permit leads from Hamilton County, Cincinnati, and Butler County are emailed to sales@ and saved to the CRM",
        "Website quote, chat, and contractor-estimate leads go to sales@ by email and into the same CRM",
        "Onyx, the on-site chat, answers through Ollama and can hand a project to the sales inbox",
        "Trade partners have a dedicated contractor portal",
        "English- and Spanish-speaking customers are served from one site",
      ],
      nextIteration: "",
    },
    "queen-city-soundboard": {
      title: "Queen City Soundboard",
      client: "Queen City Soundboard",
      category: "Platform",
      tags: ["Local Events", "Event Calendar", "Structured Data"],
      summary:
        "\"Sounds of the Queen City\" — a guide to live music, comedy, and cultural events across Cincinnati and Northern Kentucky, with a local event calendar and official ticket links.",
      problem:
        "Event listings for Cincinnati and Northern Kentucky are scattered across venue sites, ticketing platforms, and social feeds. Fans needed one local calendar that points to official tickets, and venues and promoters needed a simple way to get their shows listed.",
      approach:
        "We built a Next.js 16 event guide with a filterable calendar, Cincinnati and Covington city pages, English and Spanish copy, live local sports scores, and forms that store event and promotion requests for editorial review. Checkout stays with the venue or ticket seller.",
      architecture: [
        "Next.js 16 App Router on Vercel, React 19, TypeScript",
        "Supabase for published events and submissions waiting on review",
        "Official ticket links. Listings that use Ticketmaster are wrapped for attribution",
        "Schema.org Event markup and a share image per event when the show has artwork",
        "Locale cookie for English and Spanish. No separate language URLs",
        "Cincinnati sports scores card",
        "Profile and cover images hosted by the site. Posting them is still a manual step",
      ],
      timeline: "Live at queencitysoundboard.com; ongoing iteration",
      impactHeading: "What's live",
      impact: [
        "Current events across Cincinnati and Northern Kentucky with official ticket links",
        "Venues, promoters, and artists can submit events for review",
        "Promoted placements are clearly labeled as promoted",
      ],
      nextIteration:
        "Add a native publisher inside Queen City Soundboard so social images and captions are scheduled by this app. An operator may draft them, but the project should own the job.",
    },
    "openclaw-agent": {
      title: "OpenClaw, private Echo runtime",
      client: "Internal runtime",
      category: "Studio research",
      tags: ["OpenClaw", "Sandbox", "Gated tools"],
      summary:
        "Echo is the private OpenClaw deployment. It runs in a private cloud network, with the session sandboxed and tool use behind gates. This note states that boundary only. It is not a client deployment, and no measured result is published.",
      problem:
        "An assistant that can review repositories and draft work also needs a place to run where a mistake stays inside the network, and where a high-impact action cannot proceed on its own.",
      approach:
        "Echo keeps OpenClaw inside a private cloud network. The session runs in a sandbox. If that sandbox network is not there, the session does not fall back to an open network. Tool use is gated: ordinary work stays in the sandbox, and high-impact actions wait for the owner. Other agents cannot grant that approval.",
      architecture: [
        "Private cloud network. Echo is not a public service",
        "Container sandbox for the session, with no fallback to the host network",
        "Gates on tool use. Host execution is denied unless the owner approves",
        "Separate from the CEO Executive Orchestrator sampler and from Grok operator sessions",
        "Private configuration stays in the private repository",
      ],
      timeline: "Private runtime; ongoing",
      impactHeading: "Scope and limits",
      impact: [
        "Contained in a private cloud network, with a sandbox and gated tools",
        "No measured productivity or reliability result is published",
        "No client deployment is claimed",
      ],
      nextIteration:
        "Keep the private runtime unpublished here. A public demonstration would need its own reviewed copy and evidence.",
    },
    "grok-operators": {
      title: "Grok operator environments",
      client: "Internal studio workflow",
      category: "Studio research",
      tags: ["Grok", "Virtual environments", "Human review"],
      summary:
        "Grok sessions run in an isolated checkout, and in a Python virtual environment when the project needs one. They review the studio repos, draft changes, and stop for a person to approve. They do not post, purchase, or deploy on their own.",
      problem:
        "Urban Stone, Queen City Soundboard, and the agent prototypes move on different clocks. One shared environment would mix credentials, and a social post or a code change would be hard to trace back to the project that owns it.",
      approach:
        "Each project keeps its own checkout. Python runtimes, including the CEO orchestrator, keep their own virtual environment. A Grok operator reads that repo, proposes a diff, and a person approves it before anything is pushed. Scheduled work such as social publishing is meant to live in that project's backend, with the operator drafting rather than posting from outside.",
      architecture: [
        "One checkout per project, with that project's own environment variables",
        "Python virtual environments for the CEO orchestrator and similar runtimes",
        "Grok sessions propose changes. A person approves before a push",
        "Separate from the CEO Executive Orchestrator sampler and from the OpenClaw exploration",
        "Native project jobs own anything that should run on a schedule, including social posts",
      ],
      timeline: "In use across the studio repos; ongoing",
      impactHeading: "Scope and limits",
      impact: [
        "Used to review and update the Wayalabs, Queen City Soundboard, and Urban Stone repositories",
        "No unattended posting, purchasing, or deployment",
        "Credentials stay with the project that owns them",
      ],
      nextIteration:
        "Give each live product a native scheduler for its own social and lead workflows, and keep the Grok operator on drafting and review.",
    },
  },
};

const es: typeof en = {
  meta: {
    title: "Casos de estudio",
    descriptionLead:
      "Prueba con clientes: el sistema de clientes potenciales nuevos de Urban Stone Collective y la plataforma de Queen City Soundboard. Las notas de Echo y de los operadores Grok son investigación del estudio que informa nuestras integraciones de agentes para clientes.",
  },
  list: {
    eyebrow: "Prueba con clientes · investigación del estudio",
    headingStart: "Sistemas de clientes potenciales nuevos y plataformas",
    headingAccent: "que ya operamos",
    intro:
      "ICP principal: oficios y servicios locales (Urban Stone). Secundario: listados locales (Queen City Soundboard). Las notas de Echo y Grok a continuación son investigación del estudio: el mismo tipo de agente se puede integrar cuando el descubrimiento lo defina.",
    timeline: "Cronograma: ",
    readFull: "Leer el caso de estudio completo",
    ctaHeading: "¿Quieres ser el próximo caso de estudio?",
    ctaBody:
      "Empieza con un sprint de descubrimiento. Los precios se definen a la medida de cada negocio: envía una consulta o reserva una llamada de descubrimiento y te compartiremos una cotización por escrito.",
  },
  detail: {
    allCaseStudies: "Todos los casos de estudio",
    allCaseStudiesBack: "← Todos los casos de estudio",
    client: "Cliente: ",
    timeline: "Cronograma: ",
    problem: "El problema",
    approach: "Nuestro enfoque",
    architecture: "Resumen de la arquitectura",
    outcomes: "Resultados del proyecto",
    nextIteration: "Hoja de ruta de la siguiente iteración",
    ctaHeading: "¿Quieres construir algo similar?",
    ctaBody:
      "Reserva una llamada de descubrimiento para definir el alcance de este patrón en tu negocio, o revisa las ofertas de sistema de clientes potenciales nuevos y plataforma a la medida.",
    openSample: "Abrir la muestra guiada del CEO",
  },
  featured: {
    eyebrow: "Casos de estudio",
    heading: "Primero la prueba con clientes. Investigación del estudio claramente señalada.",
    allCaseStudies: "Todos los casos de estudio",
    readCaseStudy: "Leer caso de estudio",
    visitProject: "Visitar el proyecto",
    projects: {
      "urban-stone": {
        title: "Urban Stone Collective",
        subtitle: "Fabricación de cubiertas — sitio web y sistema de clientes potenciales nuevos",
        category: "Sistema de clientes potenciales nuevos · cliente activo",
        description:
          "Sitio web y sistema de clientes potenciales nuevos para un fabricante de cubiertas de granito, cuarzo y cuarcita que atiende el área metropolitana de Cincinnati y el norte de Kentucky. Las solicitudes de cotización y el chat de Onyx envían correo a sales@. Onyx usa Ollama. Un buscador de clientes potenciales nuevos de permisos opera sin supervisión, y los clientes potenciales nuevos se archivan en un CRM privado.",
        tags: ["Captación de clientes potenciales nuevos", "Buscador de permisos", "CRM"],
        stack: ["Next.js", "Ollama", "Supabase"],
      },
      "queen-city-soundboard": {
        title: "Queen City Soundboard",
        subtitle: "Guía de eventos en vivo de Cincinnati y el norte de Kentucky",
        category: "Plataforma · cliente activo",
        description:
          "Una guía de música en vivo, comedia y eventos culturales en Cincinnati y el norte de Kentucky. Calendario local, enlaces oficiales de boletos, páginas por ciudad y envíos de eventos en espera de revisión. Las imágenes para redes sociales las aloja el sitio. Su publicación aún no está automatizada.",
        tags: ["Calendario de eventos", "Datos estructurados", "SEO local"],
        stack: ["Next.js 16", "Supabase", "Vercel"],
      },
      "openclaw-agent": {
        title: "OpenClaw, entorno privado de Echo",
        subtitle: "Red en la nube, sandbox y herramientas con controles",
        category: "Investigación del estudio",
        description:
          "Echo mantiene OpenClaw en una red privada en la nube. La sesión corre en un sandbox y el uso de herramientas está detrás de controles. Es investigación del estudio que informa cómo integramos agentes para clientes; no es una marca de cliente a la venta.",
        tags: ["Sandbox", "Herramientas con controles", "Red privada"],
        stack: ["OpenClaw", "Red en la nube", "Aprobación del propietario"],
      },
      "grok-operators": {
        title: "Entornos de operadores Grok",
        subtitle: "Copias de trabajo aisladas, revisión antes de cualquier push",
        category: "Investigación del estudio",
        description:
          "Las sesiones de Grok trabajan dentro de una copia de trabajo por proyecto y, cuando el entorno de ejecución lo necesita, en un entorno virtual de Python. Redactan cambios y se detienen a la espera de aprobación. El mismo tipo de agente se puede integrar en un proyecto de cliente cuando el descubrimiento lo defina.",
        tags: ["Revisión humana", "Entornos aislados", "Flujos nativos"],
        stack: ["Grok", "Python venv", "Copia de trabajo por proyecto"],
      },
    },
  },
  studies: {
    "urban-stone": {
      title: "Urban Stone Collective — Sitio web y sistema de clientes potenciales nuevos para cubiertas",
      client: "Urban Stone Collective (Amazon Granite LLC)",
      category: "Sistema de clientes potenciales nuevos",
      tags: ["Negocio local", "Captación de clientes potenciales nuevos", "Automatización"],
      summary:
        "Sitio web y sistema de clientes potenciales nuevos para Urban Stone Collective, una empresa de fabricación e instalación de cubiertas de granito, cuarzo y cuarcita que atiende el área metropolitana de Cincinnati y el norte de Kentucky.",
      problem:
        "Urban Stone Collective fabrica e instala cubiertas a la medida para propietarios, remodeladores y constructores, con un plazo de 3 a 5 días desde el depósito hasta la instalación. Necesitaba una presencia web rápida y creíble que convirtiera el tráfico de búsqueda local en solicitudes de cotización y enviara cada cliente potencial nuevo a la bandeja de ventas sin copiado manual.",
      approach:
        "Construimos un sitio en Next.js sobre Vercel. Las solicitudes de cotización, el chat Onyx del sitio y los presupuestos de contratistas envían correo a sales@ mediante Resend. Una vez que ese correo se envía con éxito, el contacto y la solicitud se guardan en un CRM privado en Supabase y se asocian a un contacto existente por correo, teléfono o empresa. Onyx responde a través de Ollama, usando el manual de Urban Stone. Los socios del oficio usan un portal de contratistas con inicio de sesión por enlace mágico. Un buscador de clientes potenciales nuevos solo de permisos envía por correo a sales@ los permisos coincidentes de Hamilton County, Cincinnati y Butler County, y luego los archiva en ese mismo CRM. No contacta al contratista.",
      architecture: [
        "Next.js Pages router en Vercel, React 19",
        "Chat Onyx → Ollama, con el manual de Urban Stone como prompt",
        "Formulario de cotización, chat Onyx y presupuestos de contratistas → correo con Resend a sales@, y luego ingreso a un CRM privado en Supabase",
        "Portal de contratistas con control de acceso de Supabase y correo de Resend",
        "Página en español (/es) y página de cobertura",
        "Marcado Schema.org HomeAndConstructionBusiness, Service y FAQPage",
        "Buscador de clientes potenciales nuevos solo para permisos de Hamilton County, Cincinnati y Butler County",
      ],
      timeline: "En vivo en urbanstone.co; iteración continua",
      impactHeading: "Lo que está en vivo",
      impact: [
        "Los clientes potenciales nuevos de permisos de Hamilton County, Cincinnati y Butler County se envían por correo a sales@ y se guardan en el CRM",
        "Los clientes potenciales nuevos de cotizaciones del sitio, del chat y de presupuestos de contratistas llegan a sales@ por correo y al mismo CRM",
        "Onyx, el chat del sitio, responde a través de Ollama y puede pasar un proyecto a la bandeja de ventas",
        "Los socios del oficio tienen un portal de contratistas dedicado",
        "Los clientes de habla inglesa y española son atendidos desde un solo sitio",
      ],
      nextIteration: "",
    },
    "queen-city-soundboard": {
      title: "Queen City Soundboard",
      client: "Queen City Soundboard",
      category: "Plataforma",
      tags: ["Eventos locales", "Calendario de eventos", "Datos estructurados"],
      summary:
        "\"Sounds of the Queen City\": una guía de música en vivo, comedia y eventos culturales en Cincinnati y el norte de Kentucky, con un calendario local de eventos y enlaces oficiales de boletos.",
      problem:
        "Los listados de eventos de Cincinnati y el norte de Kentucky están dispersos entre sitios de recintos, plataformas de boletos y redes sociales. Los fans necesitaban un solo calendario local que apuntara a los boletos oficiales, y los recintos y promotores necesitaban una forma sencilla de publicar sus shows.",
      approach:
        "Construimos una guía de eventos en Next.js 16 con un calendario filtrable, páginas de ciudad para Cincinnati y Covington, contenido en inglés y español, resultados deportivos locales en vivo y formularios que guardan solicitudes de eventos y de promoción para revisión editorial. El pago se queda con el recinto o el vendedor de boletos.",
      architecture: [
        "Next.js 16 App Router en Vercel, React 19, TypeScript",
        "Supabase para eventos publicados y envíos en espera de revisión",
        "Enlaces oficiales de boletos. Los listados que usan Ticketmaster se envuelven para atribución",
        "Marcado Schema.org Event e imagen para compartir por evento cuando el show tiene arte",
        "Cookie de idioma para inglés y español. Sin URLs de idioma separadas",
        "Tarjeta de resultados deportivos de Cincinnati",
        "Imágenes de perfil y portada alojadas por el sitio. Publicarlas sigue siendo un paso manual",
      ],
      timeline: "En vivo en queencitysoundboard.com; iteración continua",
      impactHeading: "Lo que está en vivo",
      impact: [
        "Eventos actuales en Cincinnati y el norte de Kentucky con enlaces oficiales de boletos",
        "Recintos, promotores y artistas pueden enviar eventos para revisión",
        "Los espacios promocionados se identifican claramente como promocionados",
      ],
      nextIteration:
        "Agregar un publicador nativo dentro de Queen City Soundboard para que esta app programe las imágenes y los textos para redes sociales. Un operador puede redactarlos, pero el proyecto debe ser dueño de la tarea.",
    },
    "openclaw-agent": {
      title: "OpenClaw, entorno privado de Echo",
      client: "Entorno interno",
      category: "Investigación del estudio",
      tags: ["OpenClaw", "Sandbox", "Herramientas con controles"],
      summary:
        "Echo es el despliegue privado de OpenClaw. Corre en una red privada en la nube, con la sesión en un sandbox y el uso de herramientas detrás de controles. Esta nota describe únicamente ese límite. No es un despliegue de cliente y no se publica ningún resultado medido.",
      problem:
        "Un asistente que puede revisar repositorios y redactar trabajo también necesita un lugar donde ejecutarse en el que un error se quede dentro de la red y donde una acción de alto impacto no pueda avanzar por sí sola.",
      approach:
        "Echo mantiene OpenClaw dentro de una red privada en la nube. La sesión corre en un sandbox. Si esa red del sandbox no está disponible, la sesión no recurre a una red abierta. El uso de herramientas tiene controles: el trabajo ordinario se queda en el sandbox y las acciones de alto impacto esperan al propietario. Otros agentes no pueden otorgar esa aprobación.",
      architecture: [
        "Red privada en la nube. Echo no es un servicio público",
        "Sandbox en contenedor para la sesión, sin recurrir a la red del host",
        "Controles sobre el uso de herramientas. La ejecución en el host se niega salvo que el propietario la apruebe",
        "Separado del muestrario del CEO Executive Orchestrator y de las sesiones de operadores Grok",
        "La configuración privada permanece en el repositorio privado",
      ],
      timeline: "Entorno privado; continuo",
      impactHeading: "Alcance y límites",
      impact: [
        "Contenido en una red privada en la nube, con un sandbox y herramientas con controles",
        "No se publica ningún resultado medido de productividad o confiabilidad",
        "No se declara ningún despliegue de cliente",
      ],
      nextIteration:
        "Mantener el entorno privado sin publicar aquí. Una demostración pública necesitaría su propio texto revisado y evidencia.",
    },
    "grok-operators": {
      title: "Entornos de operadores Grok",
      client: "Flujo de trabajo interno del estudio",
      category: "Investigación del estudio",
      tags: ["Grok", "Entornos virtuales", "Revisión humana"],
      summary:
        "Las sesiones de Grok corren en una copia de trabajo aislada y, cuando el proyecto lo necesita, en un entorno virtual de Python. Revisan los repositorios del estudio, redactan cambios y se detienen para que una persona los apruebe. No publican, compran ni despliegan por su cuenta.",
      problem:
        "Urban Stone, Queen City Soundboard y los prototipos de agentes avanzan a ritmos distintos. Un solo entorno compartido mezclaría credenciales, y una publicación en redes o un cambio de código sería difícil de rastrear hasta el proyecto al que pertenece.",
      approach:
        "Cada proyecto mantiene su propia copia de trabajo. Los entornos de Python, incluido el orquestador del CEO, mantienen su propio entorno virtual. Un operador Grok lee ese repositorio, propone un diff y una persona lo aprueba antes de que se envíe cualquier cosa. El trabajo programado, como la publicación en redes sociales, está pensado para vivir en el backend de ese proyecto, con el operador redactando en lugar de publicar desde afuera.",
      architecture: [
        "Una copia de trabajo por proyecto, con las variables de entorno propias de ese proyecto",
        "Entornos virtuales de Python para el orquestador del CEO y entornos similares",
        "Las sesiones de Grok proponen cambios. Una persona aprueba antes de un push",
        "Separado del muestrario del CEO Executive Orchestrator y de la exploración de OpenClaw",
        "Los trabajos nativos del proyecto se encargan de todo lo que deba correr de forma programada, incluidas las publicaciones en redes",
      ],
      timeline: "En uso en los repositorios del estudio; continuo",
      impactHeading: "Alcance y límites",
      impact: [
        "Se usa para revisar y actualizar los repositorios de Wayalabs, Queen City Soundboard y Urban Stone",
        "Sin publicaciones, compras ni despliegues sin supervisión",
        "Las credenciales se quedan con el proyecto que es dueño de ellas",
      ],
      nextIteration:
        "Dar a cada producto en vivo un programador nativo para sus propios flujos de redes sociales y de clientes potenciales nuevos, y mantener al operador Grok en redacción y revisión.",
    },
  },
};

export const caseStudies = { en, es };
