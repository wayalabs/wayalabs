const en = {
  meta: {
    title: "CEO Executive Orchestrator Sample",
    description:
      "A static illustrative scenario showing how a CEO executive orchestrator could structure a planning discussion. Not a live model result.",
  },
  sampler: {
    back: "OpenClaw project note",
    eyebrow: "State-of-the-art orchestration R&D",
    status: "Currently under research and development",
    title: "CEO Executive Orchestrator",
    intro:
      "Explore the stack and orchestration flow behind a Python, Flask, and LangGraph executive-agent prototype. The walkthrough is an architecture explainer, not a live run or production deployment.",
    walkthrough: "Orchestration walkthrough",
    walkthroughTitle: "From structured input to reviewed artifacts",
    progressLabel: "Scenario progress",
    previous: "Previous",
    previousLabel: "Previous scenario step",
    play: "Play",
    playLabel: "Play scenario playback",
    playDisabledTitle: "Automatic playback is off for reduced motion",
    pause: "Pause",
    pauseLabel: "Pause scenario playback",
    next: "Next",
    nextLabel: "Next scenario step",
    reset: "Reset",
    resetLabel: "Reset scenario playback",
    reducedMotion: "Automatic playback is disabled by your reduced-motion setting. Use the step controls.",
    stackHeading: "Stack and controls",
    stackNote:
      "Prototype capabilities and deployment status can change. Metered calls require configured, verified model pricing. Cost values are estimates, not provider invoices.",
    openclawLink: "About the separate OpenClaw exploration",
    turns: [
      {
        role: "INTAKE",
        title: "A structured scenario enters the graph",
        text: "The dashboard collects explicit company context, budget, timeline, and objectives. Incomplete inputs are rejected before analysis starts. This walkthrough uses a fictional small-business scenario; it is not a live execution.",
      },
      {
        role: "PROMPT EXPERT → CEO",
        title: "Interpret intent and choose a route",
        text: "A Prompt Expert structures the request. CEO routing produces an objective-linked dispatch plan so only relevant directors and specialists are selected, rather than running every role by default.",
      },
      {
        role: "CTO",
        title: "Review the execution baseline",
        text: "CTO review follows CEO routing. It checks technical scope and assumptions before selected domain agents continue. Additional directors run only when the requested objectives call for them.",
      },
      {
        role: "DIRECTORS + SPECIALISTS",
        title: "Run selected work in sequence",
        text: "Selected LangGraph nodes produce scenario-specific analysis. Durable jobs expose queued, running, completed, failed, or interrupted status; a restart does not silently replay work.",
      },
      {
        role: "REVIEW + ARTIFACTS",
        title: "Return proposals for human review",
        text: "The dashboard stores owner-scoped JSON and Markdown artifacts with hashes. Model output is a proposal, not an executed business action. Exports require a separate approval; generated source is not run on the dashboard host.",
      },
    ],
    stack: [
      { label: "Runtime", value: "Python · Flask · Socket.IO" },
      { label: "Orchestration", value: "LangGraph state graph · executive routing" },
      { label: "Model access", value: "Configured provider · verified pricing required" },
      { label: "Operations", value: "SQLite durable jobs · single worker process" },
      { label: "Controls", value: "Named auth · owner-scoped artifacts · approval gates" },
    ],
  },
};

const es: typeof en = {
  meta: {
    title: "Muestra del CEO Executive Orchestrator",
    description:
      "Un escenario estático e ilustrativo que muestra cómo un orquestador ejecutivo tipo CEO podría estructurar una discusión de planeación. No es un resultado de un modelo en vivo.",
  },
  sampler: {
    back: "Nota del proyecto OpenClaw",
    eyebrow: "I+D de orquestación de vanguardia",
    status: "Actualmente en investigación y desarrollo",
    title: "CEO Executive Orchestrator",
    intro:
      "Explora el stack y el flujo de orquestación detrás de un prototipo de agente ejecutivo en Python, Flask y LangGraph. El recorrido es una explicación de arquitectura, no una ejecución en vivo ni un despliegue en producción.",
    walkthrough: "Recorrido de orquestación",
    walkthroughTitle: "De una entrada estructurada a artefactos revisados",
    progressLabel: "Avance del escenario",
    previous: "Anterior",
    previousLabel: "Paso anterior del escenario",
    play: "Reproducir",
    playLabel: "Reproducir el escenario",
    playDisabledTitle: "La reproducción automática está desactivada por la preferencia de movimiento reducido",
    pause: "Pausar",
    pauseLabel: "Pausar la reproducción del escenario",
    next: "Siguiente",
    nextLabel: "Siguiente paso del escenario",
    reset: "Reiniciar",
    resetLabel: "Reiniciar la reproducción del escenario",
    reducedMotion:
      "Tu configuración de movimiento reducido desactiva la reproducción automática. Usa los controles de paso.",
    stackHeading: "Stack y controles",
    stackNote:
      "Las capacidades del prototipo y el estado del despliegue pueden cambiar. Las llamadas medidas requieren precios de modelo configurados y verificados. Los valores de costo son estimaciones, no facturas del proveedor.",
    openclawLink: "Sobre la exploración independiente de OpenClaw",
    turns: [
      {
        role: "INTAKE",
        title: "Un escenario estructurado entra al grafo",
        text: "El panel recopila contexto de la empresa, presupuesto, plazos y objetivos de forma explícita. Las entradas incompletas se rechazan antes de iniciar el análisis. Este recorrido usa un escenario ficticio de una pequeña empresa; no es una ejecución en vivo.",
      },
      {
        role: "PROMPT EXPERT → CEO",
        title: "Interpretar la intención y elegir una ruta",
        text: "Un Prompt Expert estructura la solicitud. El enrutamiento del CEO genera un plan de asignación vinculado a los objetivos, de modo que solo se seleccionan los directores y especialistas relevantes, en lugar de ejecutar todos los roles por defecto.",
      },
      {
        role: "CTO",
        title: "Revisar la base de ejecución",
        text: "La revisión del CTO sigue al enrutamiento del CEO. Verifica el alcance técnico y los supuestos antes de que continúen los agentes de dominio seleccionados. Los directores adicionales solo se ejecutan cuando los objetivos solicitados lo requieren.",
      },
      {
        role: "DIRECTORS + SPECIALISTS",
        title: "Ejecutar el trabajo seleccionado en secuencia",
        text: "Los nodos seleccionados de LangGraph producen un análisis específico del escenario. Los trabajos durables muestran los estados en cola, en ejecución, completado, fallido o interrumpido; un reinicio no vuelve a ejecutar trabajo en silencio.",
      },
      {
        role: "REVIEW + ARTIFACTS",
        title: "Devolver propuestas para revisión humana",
        text: "El panel almacena artefactos JSON y Markdown con hashes, limitados al propietario. La salida del modelo es una propuesta, no una acción de negocio ejecutada. Las exportaciones requieren una aprobación aparte; el código generado no se ejecuta en el host del panel.",
      },
    ],
    stack: [
      { label: "Entorno de ejecución", value: "Python · Flask · Socket.IO" },
      { label: "Orquestación", value: "Grafo de estados LangGraph · enrutamiento ejecutivo" },
      { label: "Acceso a modelos", value: "Proveedor configurado · se requieren precios verificados" },
      { label: "Operación", value: "Trabajos durables en SQLite · un solo proceso worker" },
      { label: "Controles", value: "Autenticación nominal · artefactos por propietario · puertas de aprobación" },
    ],
  },
};

export const lab = { en, es };
