const en = {
  overview: {
    meta: {
      title: "AI Solutions",
      description:
        "Lead systems and platforms for local operators. Chatbots ship inside live builds. Agentic workflows and agent integrations are scoped in discovery.",
    },
    eyebrow: "Solutions",
    headingBefore: "Lead systems, platforms, and",
    headingHighlight: "agentic workflows",
    intro:
      "Chatbots ship inside live lead systems. Agentic workflows and agent integrations are scoped in discovery. Client brands shown are client projects, not products for purchase.",
    learnMorePrefix: "Learn more about",
    architectureLabel: "Architecture considerations",
    primaryServices: [
      {
        title: "AI Chatbots",
        tagline: "Live, custom for the business",
        description:
          "A chatbot grounded in approved sources, with a human handoff. A client deployment is live and actively improved; the client brand is shown as proof.",
        outcomes: ["Approved source material", "Human escalation", "Quality evaluation"],
      },
      {
        title: "AI Agents",
        tagline: "Workflows · integrations · discovery-scoped",
        description:
          "Agentic workflows and agent integrations (OpenClaw, Grok, and similar) with scoped tools, explicit routing, durable job state, and human review. No standalone pilot package — starts with discovery.",
        outcomes: ["Role-aware routing", "Tool boundaries", "Human approvals"],
      },
      {
        title: "AI Integrations",
        tagline: "System integration research",
        description:
          "Explore model connections to existing systems, including identity, data flow, failure handling, and evaluation requirements.",
        outcomes: ["Identity and access", "Data retention", "Observability requirements"],
      },
    ],
    relatedLabel: "Related builds",
    additionalServices: [
      {
        title: "Platform builds",
        description:
          "Site, forms, email, data store, and operator handoff — the published platform offer on /offers.",
      },
      {
        title: "Post-launch care",
        description:
          "Monitoring and scheduled build capacity invited at handoff. Pricing confirmed at close, not as a public SKU list.",
      },
    ],
    cta: {
      title: "Not sure which offer fits?",
      body: "Book a discovery call. We'll map the outcome to a lead system or platform build — or a clear no-go — before anyone builds.",
    },
  },
  chatbots: {
    meta: {
      title: "AI Chatbots",
      description:
        "Custom chatbots are live, grounded in approved sources, with a human handoff.",
    },
    badge: "Conversational AI · Live",
    headingBefore: "A chatbot custom built around",
    headingHighlight: "sources and a handoff",
    intro:
      "On-site chat is live for a client and still being improved. A new chatbot is custom built for the business. The client brand is shown as proof of work. No support rate or response time is claimed.",
    useCasesEyebrow: "What a custom chatbot includes",
    useCasesTitle: "Workflows built for the business",
    useCases: [
      {
        title: "Customer Support AI",
        description:
          "Answers from the sources the business approves, then hands the conversation to a person when the question is outside that scope.",
        industry: "E-commerce · SaaS · Local Services",
      },
      {
        title: "Sales Assistant AI",
        description:
          "Collects the questions the business chooses, then sends that lead to email and a private record.",
        industry: "B2B SaaS · Professional Services · Home Services",
      },
      {
        title: "Onboarding Assistant",
        description:
          "Walks a user through the setup material the business approves, and escalates when the answer is not in that material.",
        industry: "SaaS · Platforms · Marketplaces",
      },
    ],
    designEyebrow: "Design considerations",
    designTitle: "Scope before integration",
    designBody:
      "Each chatbot is scoped to the business: the sources it may use, when a person takes over, and what happens if the model call fails.",
    capabilities: [
      "Approved knowledge sources",
      "Human escalation boundaries",
      "Representative evaluation questions",
      "Data access and retention scope",
      "Failure and fallback behavior",
      "Deployment-specific operational review",
    ],
    cta: {
      title: "Scope a chatbot for the business",
      body: "Bring the sources it should use and the point where a person takes over. The build is custom, and the same approach is available for your business.",
    },
  },
  agents: {
    meta: {
      title: "AI Agents — workflows and integrations",
      description:
        "Wayalabs implements agentic workflows and integrates agents such as OpenClaw and Grok when discovery names them. No standalone agent-pilot SKU — those builds start with discovery.",
    },
    badge: "AI Agents · Scoped builds",
    headingBefore: "Agentic workflows,",
    headingHighlight: "scoped in discovery",
    intro:
      "We implement agentic workflows and integrate agents — including OpenClaw, Grok, and similar runtimes — when the brief names them. There is no standalone agent-pilot package on the public ladder. Those builds start with discovery, the same as a lead system or platform.",
    useCasesEyebrow: "Example directions",
    useCasesTitle: "Workflows we can scope",
    useCasesIntro:
      "Starting points for discovery — not fixed product guarantees. Deployment status, controls, and measured performance are set per engagement.",
    useCases: [
      {
        title: "Operations workflow",
        description:
          "Summarize approved internal updates or flag exceptions for a person to review. Scoped tools, data access, and acceptance checks are set in discovery.",
        industry: "Operations · Finance · HR",
      },
      {
        title: "Triage and routing",
        description:
          "Classify a limited set of inbound requests and suggest a destination. Routing rules and human escalation are tested before go-live.",
        industry: "Support · Sales Ops · Customer Success",
      },
      {
        title: "Research and synthesis",
        description:
          "Organize approved source material into a draft summary. Source coverage, citations, and accuracy require operator review.",
        industry: "Consulting · Legal · Strategy",
      },
    ],
    designEyebrow: "Design considerations",
    designTitle: "Agree on boundaries before automation",
    designBody:
      "Studio research (Echo, operator sessions) informs how we gate tools and keep a person in the loop. Client work uses those patterns inside a named build — not as an unscoped pilot SKU.",
    designConsiderations: [
      "Define one bounded workflow and its owner",
      "Set least-privilege tool access",
      "Agree on acceptance checks before launch",
      "Keep human review for consequential actions",
      "Set explicit data retention and logging rules",
      "Measure outcomes before making performance claims",
    ],
    cta: {
      title: "Start with discovery",
      body: "If an agentic workflow or agent integration is the right next step, we name it in the brief and build it into the engagement — lead system, platform, or scoped integration.",
    },
  },
  integrations: {
    meta: {
      title: "AI Integrations",
      description:
        "Research and development for AI integrations, with project-specific scope, access boundaries, and deployment status stated explicitly.",
    },
    badge: "Integrations · R&D",
    headingBefore: "Integration architecture, scoped to",
    headingHighlight: "your existing systems",
    intro:
      "Currently under research and development. Prototype capabilities, stack choices, and deployment status depend on each system and its access constraints; no integration or reliability result is implied here.",
    useCasesEyebrow: "R&D Directions",
    useCasesTitle: "Integration patterns to evaluate",
    useCases: [
      {
        title: "CRM + AI Intelligence",
        description:
          "An integration study could assess whether approved CRM data supports draft summaries or suggestions, with permissions and human review defined first.",
        industry: "Sales · RevOps · Customer Success",
      },
      {
        title: "Document Intelligence",
        description:
          "A retrieval prototype could test a bounded, approved document set. Access control, citation behavior, and retention need project-specific validation.",
        industry: "Legal · Finance · Operations",
      },
      {
        title: "API + LLM Orchestration",
        description:
          "An orchestration prototype could call explicitly permitted APIs and validate structured responses. It does not guarantee factual correctness or safe external actions.",
        industry: "SaaS · Platforms · Enterprises",
      },
    ],
    designEyebrow: "Design considerations",
    designTitle: "Boundaries before connectivity",
    capabilities: [
      "Existing API and identity boundaries",
      "Data flow and retention requirements",
      "Provider timeouts and usage metering",
      "Structured output validation",
      "Evaluation and failure handling",
      "Operational monitoring requirements",
    ],
    techEyebrow: "Technology in current work",
    techTitle: "Separate stacks, separate projects",
    architectureAreas: [
      "Python · Flask · Socket.IO · LangGraph (CEO R&D prototype)",
      "Next.js · React · TypeScript · Tailwind CSS (Wayalabs site)",
      "Provider selection and pricing verified per deployment",
      "Identity, retention, and egress boundaries defined per project",
      "Acceptance checks and operational monitoring agreed before release",
    ],
    cta: {
      title: "Start with system boundaries",
      body: "Share the systems involved and the access they require. We can discuss a research scope, integration risks, and how to test a candidate safely.",
    },
  },
};

const es: typeof en = {
  overview: {
    meta: {
      title: "Soluciones de IA",
      description:
        "Sistemas de clientes potenciales nuevos y plataformas para operadores locales. Los chatbots se entregan dentro de soluciones en producción. Los flujos agénticos y las integraciones de agentes se definen en el descubrimiento.",
    },
    eyebrow: "Soluciones",
    headingBefore: "Sistemas de clientes potenciales nuevos, plataformas y",
    headingHighlight: "flujos agénticos",
    intro:
      "Los chatbots se entregan dentro de sistemas de clientes potenciales nuevos en producción. Los flujos agénticos y las integraciones de agentes se definen en el descubrimiento. Las marcas de clientes que se muestran son proyectos de clientes, no productos a la venta.",
    learnMorePrefix: "Más información sobre",
    architectureLabel: "Consideraciones de arquitectura",
    primaryServices: [
      {
        title: "Chatbots de IA",
        tagline: "En producción, a la medida del negocio",
        description:
          "Un chatbot basado en fuentes aprobadas, con traspaso a una persona. Una implementación de cliente está en producción y se mejora de forma continua; la marca del cliente se muestra como prueba.",
        outcomes: ["Material de fuentes aprobado", "Escalamiento humano", "Evaluación de calidad"],
      },
      {
        title: "Agentes de IA",
        tagline: "Flujos · integraciones · definidos en el descubrimiento",
        description:
          "Flujos agénticos e integraciones de agentes (OpenClaw, Grok y similares) con herramientas acotadas, enrutamiento explícito, estado de tareas persistente y revisión humana. Sin paquete piloto independiente: se empieza con el descubrimiento.",
        outcomes: ["Enrutamiento según el rol", "Límites de herramientas", "Aprobaciones humanas"],
      },
      {
        title: "Integraciones de IA",
        tagline: "Investigación de integración de sistemas",
        description:
          "Explora conexiones de modelos con sistemas existentes, incluyendo identidad, flujo de datos, manejo de fallos y requisitos de evaluación.",
        outcomes: ["Identidad y acceso", "Retención de datos", "Requisitos de observabilidad"],
      },
    ],
    relatedLabel: "Soluciones relacionadas",
    additionalServices: [
      {
        title: "Plataformas a la medida",
        description:
          "Sitio, formularios, correo, almacén de datos y traspaso al operador: la oferta de plataforma publicada en /offers.",
      },
      {
        title: "Soporte posterior al lanzamiento",
        description:
          "Monitoreo y capacidad de desarrollo programada, que se ofrecen en el traspaso. Los precios se confirman al cierre, no en una lista pública de productos.",
      },
    ],
    cta: {
      title: "¿No estás seguro de cuál oferta te conviene?",
      body: "Reserva una llamada de descubrimiento. Asociaremos el resultado que buscas con un sistema de clientes potenciales nuevos o una plataforma a la medida, o con un no-go claro, antes de que alguien construya.",
    },
  },
  chatbots: {
    meta: {
      title: "Chatbots de IA",
      description:
        "Los chatbots a la medida están en producción, basados en fuentes aprobadas y con traspaso a una persona.",
    },
    badge: "IA conversacional · En producción",
    headingBefore: "Un chatbot a la medida basado en",
    headingHighlight: "fuentes y un traspaso",
    intro:
      "El chat en el sitio está en producción para un cliente y se sigue mejorando. Un chatbot nuevo se construye a la medida del negocio. La marca del cliente se muestra como prueba del trabajo. No se afirma ninguna tasa de soporte ni tiempo de respuesta.",
    useCasesEyebrow: "Qué incluye un chatbot a la medida",
    useCasesTitle: "Flujos construidos para el negocio",
    useCases: [
      {
        title: "IA de atención al cliente",
        description:
          "Responde con las fuentes que el negocio aprueba y luego pasa la conversación a una persona cuando la pregunta queda fuera de ese alcance.",
        industry: "E-commerce · SaaS · Servicios locales",
      },
      {
        title: "IA de asistente de ventas",
        description:
          "Recopila las preguntas que el negocio elige y luego envía ese cliente potencial nuevo por correo y a un registro privado.",
        industry: "SaaS B2B · Servicios profesionales · Servicios para el hogar",
      },
      {
        title: "Asistente de incorporación",
        description:
          "Guía al usuario con el material de configuración que el negocio aprueba y escala cuando la respuesta no está en ese material.",
        industry: "SaaS · Plataformas · Marketplaces",
      },
    ],
    designEyebrow: "Consideraciones de diseño",
    designTitle: "Define el alcance antes de integrar",
    designBody:
      "Cada chatbot se define según el negocio: las fuentes que puede usar, cuándo una persona toma el control y qué pasa si falla la llamada al modelo.",
    capabilities: [
      "Fuentes de conocimiento aprobadas",
      "Límites de escalamiento humano",
      "Preguntas de evaluación representativas",
      "Alcance de acceso y retención de datos",
      "Comportamiento ante fallos y respaldo",
      "Revisión operativa específica de cada implementación",
    ],
    cta: {
      title: "Define un chatbot para tu negocio",
      body: "Trae las fuentes que debe usar y el punto en que una persona toma el control. La construcción es a la medida, y el mismo enfoque está disponible para tu negocio.",
    },
  },
  agents: {
    meta: {
      title: "Agentes de IA — flujos e integraciones",
      description:
        "Wayalabs implementa flujos agénticos e integra agentes como OpenClaw y Grok cuando el descubrimiento los incluye. Sin paquete piloto de agentes independiente: estos proyectos empiezan con el descubrimiento.",
    },
    badge: "Agentes de IA · Proyectos acotados",
    headingBefore: "Flujos agénticos,",
    headingHighlight: "definidos en el descubrimiento",
    intro:
      "Implementamos flujos agénticos e integramos agentes, incluidos OpenClaw, Grok y entornos similares, cuando el alcance los incluye. No hay un paquete piloto de agentes independiente en nuestra escalera pública. Estos proyectos empiezan con el descubrimiento, igual que un sistema de clientes potenciales nuevos o una plataforma.",
    useCasesEyebrow: "Ejemplos de direcciones",
    useCasesTitle: "Flujos que podemos definir",
    useCasesIntro:
      "Puntos de partida para el descubrimiento, no garantías de producto fijas. El estado de implementación, los controles y el rendimiento medido se establecen en cada proyecto.",
    useCases: [
      {
        title: "Flujo de operaciones",
        description:
          "Resume actualizaciones internas aprobadas o señala excepciones para que una persona las revise. Las herramientas, el acceso a datos y las verificaciones de aceptación se definen en el descubrimiento.",
        industry: "Operaciones · Finanzas · Recursos Humanos",
      },
      {
        title: "Clasificación y enrutamiento",
        description:
          "Clasifica un conjunto limitado de solicitudes entrantes y sugiere un destino. Las reglas de enrutamiento y el escalamiento humano se prueban antes de salir a producción.",
        industry: "Soporte · Operaciones de ventas · Éxito del cliente",
      },
      {
        title: "Investigación y síntesis",
        description:
          "Organiza material de fuentes aprobadas en un borrador de resumen. La cobertura de fuentes, las citas y la precisión requieren revisión del operador.",
        industry: "Consultoría · Legal · Estrategia",
      },
    ],
    designEyebrow: "Consideraciones de diseño",
    designTitle: "Acuerda los límites antes de automatizar",
    designBody:
      "La investigación del estudio (Echo, sesiones con operadores) guía cómo controlamos el acceso a las herramientas y mantenemos a una persona en el proceso. El trabajo con clientes usa esos patrones dentro de un proyecto definido, no como un piloto sin alcance.",
    designConsiderations: [
      "Definir un flujo acotado y su responsable",
      "Asignar acceso a herramientas con el mínimo privilegio",
      "Acordar las verificaciones de aceptación antes del lanzamiento",
      "Mantener la revisión humana en las acciones importantes",
      "Establecer reglas explícitas de retención de datos y registros",
      "Medir los resultados antes de hacer afirmaciones de rendimiento",
    ],
    cta: {
      title: "Empieza con el descubrimiento",
      body: "Si un flujo agéntico o una integración de agentes es el siguiente paso adecuado, lo incluimos en el alcance y lo desarrollamos dentro del proyecto: sistema de clientes potenciales nuevos, plataforma o integración acotada.",
    },
  },
  integrations: {
    meta: {
      title: "Integraciones de IA",
      description:
        "Investigación y desarrollo de integraciones de IA, con alcance específico por proyecto, límites de acceso y estado de implementación indicados de forma explícita.",
    },
    badge: "Integraciones · I+D",
    headingBefore: "Arquitectura de integración, adaptada a",
    headingHighlight: "tus sistemas existentes",
    intro:
      "Actualmente en investigación y desarrollo. Las capacidades del prototipo, las decisiones de tecnología y el estado de implementación dependen de cada sistema y sus restricciones de acceso; aquí no se implica ningún resultado de integración ni de confiabilidad.",
    useCasesEyebrow: "Líneas de I+D",
    useCasesTitle: "Patrones de integración por evaluar",
    useCases: [
      {
        title: "CRM + inteligencia de IA",
        description:
          "Un estudio de integración podría evaluar si los datos aprobados del CRM permiten generar borradores de resúmenes o sugerencias, con permisos y revisión humana definidos primero.",
        industry: "Ventas · RevOps · Éxito del cliente",
      },
      {
        title: "Inteligencia de documentos",
        description:
          "Un prototipo de recuperación podría probar un conjunto acotado de documentos aprobados. El control de acceso, el comportamiento de las citas y la retención requieren validación específica para cada proyecto.",
        industry: "Legal · Finanzas · Operaciones",
      },
      {
        title: "Orquestación de API + LLM",
        description:
          "Un prototipo de orquestación podría llamar a APIs permitidas de forma explícita y validar respuestas estructuradas. No garantiza la exactitud de los hechos ni acciones externas seguras.",
        industry: "SaaS · Plataformas · Empresas",
      },
    ],
    designEyebrow: "Consideraciones de diseño",
    designTitle: "Límites antes que conectividad",
    capabilities: [
      "Límites de API e identidad existentes",
      "Requisitos de flujo y retención de datos",
      "Tiempos de espera del proveedor y medición de uso",
      "Validación de salidas estructuradas",
      "Evaluación y manejo de fallos",
      "Requisitos de monitoreo operativo",
    ],
    techEyebrow: "Tecnología en el trabajo actual",
    techTitle: "Stacks separados, proyectos separados",
    architectureAreas: [
      "Python · Flask · Socket.IO · LangGraph (prototipo de I+D del CEO)",
      "Next.js · React · TypeScript · Tailwind CSS (sitio de Wayalabs)",
      "Selección de proveedor y precios verificados en cada implementación",
      "Límites de identidad, retención y salida de datos definidos por proyecto",
      "Verificaciones de aceptación y monitoreo operativo acordados antes del lanzamiento",
    ],
    cta: {
      title: "Empieza por los límites del sistema",
      body: "Comparte los sistemas involucrados y el acceso que requieren. Podemos conversar sobre el alcance de la investigación, los riesgos de integración y cómo probar un candidato de forma segura.",
    },
  },
};

export const aiSolutions = { en, es };
