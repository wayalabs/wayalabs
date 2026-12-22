export type InsightTranslation = {
  title: string;
  excerpt: string;
  category: string;
  readTime: string;
  date: string;
  sections?: {
    context: string;
    approach: string;
    checklist: string[];
    metrics: string[];
    takeaway: string;
  };
};

const en = {
  meta: {
    title: "AI Insights",
    descriptionPrefix: "Practical guides from Wayalabs, an AI solutions studio.",
  },
  list: {
    eyebrow: "Insights",
    headingBefore: "Practical AI,",
    headingAccent: "zero fluff",
    intro:
      "Technical guides, case breakdowns, and production patterns from building real AI systems. Written for engineers and operators, not audiences.",
    latest: "Latest",
    readArticle: "Read article",
    read: "Read",
    minRead: "min read",
    subscribeTitle: "Get new posts in your inbox",
    subscribeBlurb:
      "Practical AI content, published when there's something worth saying — typically 2–3 posts a month.",
    emailPlaceholder: "you@company.com",
    subscribe: "Subscribe",
  },
  detail: {
    allInsights: "All Insights",
    by: "By",
    downloadPdf: "Download the PDF",
    whyThisMatters: "Why this matters",
    recommendedApproach: "Recommended approach",
    implementationChecklist: "Implementation checklist",
    metricsToTrack: "Metrics to track",
    keyTakeaway: "Key takeaway",
    fullBrief: "Full brief",
    pdfParagraph: "A typographic PDF accompanies this brief, including charts, tables, and sources.",
    pdfLink: "Download the typographic PDF",
    ctaTitle: "Want this implemented in your stack?",
    ctaBody:
      "We can discuss a scoped project and its research, implementation, and evaluation needs.",
    englishBodyNote: "",
  },
  categories: {
    "AI Chatbots": "AI Chatbots",
    "AI Agents": "AI Agents",
    "AI Integrations": "AI Integrations",
    Infrastructure: "Infrastructure",
    Strategy: "Strategy",
  } as Record<string, string>,
  posts: {} as Record<string, InsightTranslation>,
};

const es: typeof en = {
  meta: {
    title: "Perspectivas de IA",
    descriptionPrefix: "Guías prácticas de Wayalabs, un estudio de soluciones de IA.",
  },
  list: {
    eyebrow: "Perspectivas",
    headingBefore: "IA práctica,",
    headingAccent: "sin relleno",
    intro:
      "Guías técnicas, análisis de casos y patrones de producción de la construcción de sistemas de IA reales. Escritas para ingenieros y operadores, no para audiencias.",
    latest: "Lo último",
    readArticle: "Leer artículo",
    read: "Leer",
    minRead: "min de lectura",
    subscribeTitle: "Recibe las nuevas publicaciones en tu correo",
    subscribeBlurb:
      "Contenido práctico de IA, publicado cuando hay algo que valga la pena decir — normalmente 2–3 publicaciones al mes.",
    emailPlaceholder: "tu@empresa.com",
    subscribe: "Suscribirme",
  },
  detail: {
    allInsights: "Todas las perspectivas",
    by: "Por",
    downloadPdf: "Descargar el PDF",
    whyThisMatters: "Por qué importa",
    recommendedApproach: "Enfoque recomendado",
    implementationChecklist: "Lista de implementación",
    metricsToTrack: "Métricas a seguir",
    keyTakeaway: "Conclusión clave",
    fullBrief: "Informe completo",
    pdfParagraph:
      "Este informe incluye un PDF tipográfico con gráficos, tablas y fuentes.",
    pdfLink: "Descargar el PDF tipográfico",
    ctaTitle: "¿Quieres implementar esto en tu stack?",
    ctaBody:
      "Podemos conversar sobre un proyecto acotado y sus necesidades de investigación, implementación y evaluación.",
    englishBodyNote:
      "Este artículo de investigación está disponible en inglés. El resto de la página está en español.",
  },
  categories: {
    "AI Chatbots": "Chatbots de IA",
    "AI Agents": "Agentes de IA",
    "AI Integrations": "Integraciones de IA",
    Infrastructure: "Infraestructura",
    Strategy: "Estrategia",
  },
  posts: {
    "ai-policy-fragmented-world-dec-2026": {
      title:
        "Política de IA en un mundo fragmentado: gobernanza, la carrera EE. UU.–China y salvaguardas prácticas",
      excerpt:
        "Un análisis verificado de la gobernanza global de la IA, la carrera EE. UU.–China y los movimientos de política de EE. UU. hasta el 7 de diciembre de 2026, traducido a salvaguardas a nivel de proyecto.",
      category: "Estrategia",
      readTime: "16 min de lectura",
      date: "7 dic 2026",
    },
    "ai-policies-us-china-2026": {
      title:
        "La carrera de IA EE. UU.–China: modelos, cómputo, chips y salvaguardas prácticas (noviembre de 2026)",
      excerpt:
        "Un marcador con fuentes, de noviembre de 2026, de la carrera de IA EE. UU.–China: modelos de frontera, cómputo y chips, pesos abiertos, leyes vigentes y una arquitectura ilustrativa de salvaguardas de Wayalabs. Un PDF de 14 páginas acompaña esta publicación.",
      category: "Estrategia",
      readTime: "18 min de lectura",
      date: "26 nov 2026",
    },
    "chatbot-deflection-metrics": {
      title: "Evaluar la calidad de un chatbot más allá de la desviación",
      excerpt:
        "Un marco práctico para evaluar la calidad de resolución, el comportamiento de escalamiento y la retroalimentación de los usuarios en un prototipo de chatbot acotado.",
      category: "Chatbots de IA",
      readTime: "6 min de lectura",
      date: "28 mar 2026",
      sections: {
        context:
          "Con frecuencia los equipos optimizan la desviación de forma aislada y luego descubren que los casos límite sin resolver y un mal traspaso dañan silenciosamente la confianza del cliente. Una desviación alta solo es útil cuando preserva la calidad de la experiencia.",
        approach:
          "Define el éxito como resultados resueltos, no como tickets evitados. Instrumenta las respuestas del asistente por intención, confianza y estado final, y luego vincula esas señales con los resultados posteriores de soporte.",
        checklist: [
          "Mide la tasa de resolución en las 10 intenciones principales",
          "Mide la calidad del escalamiento con puntuación de transcripciones",
          "Compara el CSAT de los flujos asistidos por IA frente a los solo humanos",
          "Etiqueta los modos de falla cada semana y corrige prompts y herramientas",
        ],
        metrics: [
          "Tasa de resolución por intención",
          "Puntaje de calidad del escalamiento",
          "Diferencia de CSAT",
          "Contacto repetido en 7 días",
        ],
        takeaway:
          "La desviación es una métrica de vanidad si no se combina con la calidad de resolución y la percepción del cliente.",
      },
    },
    "rag-vs-finetuning": {
      title: "RAG frente a fine-tuning: cómo elegir un enfoque para un prototipo",
      excerpt:
        "Un marco de decisión para comparar la generación aumentada por recuperación y el fine-tuning según la actualidad de los datos, la trazabilidad y los requisitos de comportamiento.",
      category: "Integraciones de IA",
      readTime: "8 min de lectura",
      date: "14 mar 2026",
      sections: {
        context:
          "RAG y fine-tuning resuelven problemas distintos. RAG ayuda con el conocimiento cambiante y la trazabilidad, mientras que el fine-tuning ayuda con un comportamiento estable y un estilo especializado.",
        approach:
          "Empieza con un árbol de decisión: si los datos cambian cada semana o necesitan citas, usa RAG primero. Si el comportamiento es estable y necesitas un formato determinista, evalúa el fine-tuning después de medir la línea base con RAG.",
        checklist: [
          "Estima los requisitos de actualidad de los datos",
          "Prueba la confiabilidad de las citas con RAG",
          "Valida la estructura de la salida con restricciones de esquema",
          "Haz fine-tuning solo si la línea base no cumple los KPI objetivo",
        ],
        metrics: [
          "Tasa de alucinación",
          "Tasa de aciertos de citas",
          "Costo por tarea exitosa",
          "Latencia en p95",
        ],
        takeaway:
          "RAG es el punto de partida por defecto para la mayoría de las aplicaciones de negocio; el fine-tuning es un paso de optimización, no el primero.",
      },
    },
    "ai-agent-reliability": {
      title: "Cómo integrar confiabilidad en los flujos de trabajo de agentes",
      excerpt:
        "Los contratos de herramientas, el manejo de estado y la revisión humana son temas de arquitectura que hay que atender al investigar y prototipar flujos de trabajo de agentes.",
      category: "Agentes de IA",
      readTime: "10 min de lectura",
      date: "27 feb 2026",
      sections: {
        context:
          "La mayoría de las fallas de los agentes son fallas de sistemas, no del modelo. La confiabilidad depende de los contratos de herramientas, el manejo de estado y los controles de escalamiento.",
        approach:
          "Refuerza las interfaces de las herramientas con esquemas estrictos, reduce el contexto de trabajo a la memoria relevante para la tarea y dirige los estados inciertos a revisión humana con un rastro de auditoría claro.",
        checklist: [
          "Agrega validación de esquema a toda la entrada y salida de herramientas",
          "Registra cada paso de razonamiento y acción con IDs de traza",
          "Define umbrales de confianza para el traspaso a una persona",
          "Reproduce las trazas de fallas cada semana",
        ],
        metrics: [
          "Tasa de éxito de tareas",
          "Tasa de error en llamadas a herramientas",
          "Precisión del traspaso a humanos",
          "Tiempo medio de recuperación",
        ],
        takeaway:
          "Los agentes confiables nacen de la disciplina de ingeniería en la orquestación, no solo de mejores prompts.",
      },
    },
    "llm-observability-stack": {
      title: "Preguntas de observabilidad para un prototipo con LLM",
      excerpt:
        "Una lista inicial para el rastreo de solicitudes, la medición de uso, las fallas de validación y los errores de proveedores durante el desarrollo controlado de IA.",
      category: "Infraestructura",
      readTime: "7 min de lectura",
      date: "10 feb 2026",
      sections: {
        context:
          "Sin observabilidad, los equipos se enteran primero por sus clientes de las regresiones de calidad. Eso es demasiado tarde.",
        approach:
          "Captura IDs de solicitud, versiones de prompts, modelo y proveedor, uso de tokens, latencia y etiquetas de resultado. Agrega alertas de anomalías antes de que el tráfico de lanzamiento aumente.",
        checklist: [
          "Rastrea cada solicitud de usuario de extremo a extremo",
          "Versiona los prompts y la configuración de rutas",
          "Registra las salidas estructuradas y las fallas de validación",
          "Define umbrales de alerta para picos de costo, latencia y errores",
        ],
        metrics: [
          "Latencia en p95",
          "Costo por solicitud",
          "Tasa de fallas de validación",
          "Tasa de errores de proveedor o modelo",
        ],
        takeaway:
          "La observabilidad es la superficie de control que mantiene estables las funciones de IA a medida que crecen el uso y la complejidad.",
      },
    },
    "contact-form-to-ai-qualifier": {
      title: "Cómo diseñar un experimento de calificación de clientes potenciales nuevos con IA",
      excerpt:
        "Un marco de alcance de proyecto para probar la captación estructurada de clientes potenciales nuevos sin asumir mejoras de conversión ni actualizaciones autónomas del CRM.",
      category: "Chatbots de IA",
      readTime: "5 min de lectura",
      date: "22 ene 2026",
      sections: {
        context:
          "Un flujo de calificación con IA propuesto debe compararse con el formulario actual usando medidas acordadas y límites explícitos de consentimiento, datos y enrutamiento.",
        approach:
          "Prototipa primero un flujo de captación guiado con un conjunto de datos de prueba sintético o aprobado. Mantén desactivadas las escrituras al CRM hasta que se aprueben los permisos, la revisión y las verificaciones de aceptación.",
        checklist: [
          "Define los campos de calificación antes del lanzamiento",
          "Mapea la captura de IA al esquema del CRM",
          "Incluye textos claros de privacidad y consentimiento",
          "Audita la calidad de los clientes potenciales nuevos cada mes",
        ],
        metrics: [
          "Conversión de cliente potencial a llamada",
          "Tiempo promedio de seguimiento",
          "Proporción de clientes potenciales calificados",
          "Velocidad del pipeline",
        ],
        takeaway:
          "La calidad de la calificación vale más que el volumen de formularios enviados cuando tu meta es hacer crecer el pipeline.",
      },
    },
    "scoping-ai-engagement": {
      title: "Cómo acotar un proyecto de IA sin sobrediseñar el primer sprint",
      excerpt:
        "El mayor modo de falla en los proyectos de IA no es técnico: es descubrir en la semana 6 que construiste lo equivocado. Un proceso de alcance que lo evita.",
      category: "Estrategia",
      readTime: "9 min de lectura",
      date: "8 ene 2026",
      sections: {
        context:
          "Con frecuencia los equipos empiezan eligiendo modelos y herramientas en lugar de definir resultados de negocio y restricciones.",
        approach:
          "Empieza con un flujo de trabajo acotado, define verificaciones de aceptación y mapea solo las dependencias necesarias para una primera iteración revisable.",
        checklist: [
          "Escribe el resultado de negocio en una sola oración",
          "Captura el KPI base y la mejora objetivo",
          "Identifica las dependencias del sistema y sus responsables",
          "Define los criterios de aceptación antes de programar",
        ],
        metrics: [
          "Tiempo hasta el primer valor en producción",
          "Tasa de cambios de alcance",
          "Mejora del KPI frente a la línea base",
          "Puntaje de confianza de los interesados",
        ],
        takeaway:
          "Una gran entrega de IA empieza con resultados claros y un alcance acotado, no con la arquitectura máxima desde el primer día.",
      },
    },
  },
};

export const insights = { en, es };
