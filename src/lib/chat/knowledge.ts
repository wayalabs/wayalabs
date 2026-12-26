import type { ChatLocale } from "@/lib/chat/copy";
import { CAL_BOOKING_URL, CONTACT_EMAIL } from "@/lib/chat/copy";

/**
 * Hand-curated public knowledge. Built only from published wayalabs.com pages
 * and high-level public repository capability summaries. No live fetching.
 */
const knowledgeEn = `
Wayalabs is a Cincinnati studio. It builds lead systems for local trade and platforms for local listings. Chatbots ship inside those builds. Agentic workflows and agent integrations (OpenClaw, Grok, and similar) are scoped in discovery. Client brands are client projects, not Wayalabs products.

Approved contact channels only:
- Email: ${CONTACT_EMAIL}
- Discovery booking: ${CAL_BOOKING_URL}
- Site inquiry: /contact (Spanish: /es/contact)

Pricing: there is no public price list. Pricing is custom to each business. Visitors should send an inquiry or book discovery to request a written quote. Never invent, estimate, or repeat a price or dollar figure.

## Services
AI Chatbots: a chatbot grounded in approved sources, with a human handoff. A client deployment is live and still being improved. Includes approved source material, human escalation, and quality evaluation. No support rate or response time is claimed.
AI Agents: agentic workflows and agent integrations with scoped tools, explicit routing, durable job state, and human review. No standalone agent-pilot package. Starts with discovery.
AI Integrations: research and development for connecting models to existing systems, including identity, data flow, failure handling, and evaluation. Prototype status depends on each system. No integration result is implied.

## Offers
Discovery sprint (one week): written brief and a go or no-go. Covers the outcome, systems in and out, the data boundary, and the named next build if the answer is go.
Lead system: intake or on-site chat, email to the operator, a private CRM record, and one operator-approved scheduled job. Proof pattern: Urban Stone Collective.
Platform build: public site and forms, email delivery, a data store, and an operator handoff. Proof pattern: Queen City Soundboard.
Who it is for: local trade and service (quotes, permits, sales inbox) and local listings and calendars (submissions, operator review, public site).
After launch: operator handoff plus an invite for monitoring or scheduled build capacity. Recurring options are confirmed at close. Concurrent builds are capped.

## Process
Discover (week 1): outcome, systems, data boundary, written go or no-go.
Prototype (weeks 2–3): a working slice on real intake or content.
Deploy (weeks 4–5): lead system or platform goes live; the operator can run it without Wayalabs in the loop.
Handoff and care: operator handoff, then an invite for monitoring and optional scheduled capacity.
Principles: one ladder only; same kit with custom edges; the operator can run it; care is invited at close.
Discovery call: about 30 minutes, structured around outcome and systems in scope.

## About
Wayalabs is a focused studio exploring AI architecture, implementation, and evaluation. Work starts with system boundaries, data access, failure handling, and testable acceptance criteria. A prototype does not by itself mean production deployment or measured impact.
Values: outcomes over features, reliability over novelty, speed without shortcuts, strategy then execution.

## Client case studies
Urban Stone Collective: website and lead system for a granite, quartz, and quartzite countertop fabricator serving greater Cincinnati and Northern Kentucky. Live client work.
High-level architecture: Next.js site on Vercel; on-site Onyx chat through Ollama using the client's playbook; quote, chat, and contractor-estimate intake emailed to the sales inbox, then saved in a private CRM; contractor portal with access control; English and Spanish pages; permit lead-sourcer for Hamilton County, Cincinnati, and Butler County that files records and does not contact the contractor.
Published outcomes: quote, chat, and contractor-estimate leads reach the sales inbox and the CRM; permit leads are filed the same way; Onyx can hand a project to sales; trade partners have a contractor portal; English- and Spanish-speaking customers are served from one site.

Queen City Soundboard: guide to live music, comedy, and cultural events across Cincinnati and Northern Kentucky, with a local calendar and official ticket links. Live client work.
High-level architecture: Next.js 16 App Router on Vercel; Supabase for published events and submissions waiting on review; official ticket links with checkout staying at the venue or ticket seller; Schema.org Event markup; English and Spanish copy; Cincinnati and Covington city pages; local sports scores.
Published outcomes: current events with official ticket links; venues, promoters, and artists can submit events for review; promoted placements are labeled as promoted.

## Studio research
OpenClaw / Echo: private OpenClaw runtime in a private cloud network. Session is sandboxed. Tool use is gated. High-impact actions wait for owner approval. Not a public service, not a client deployment, and no measured result is published.
Grok operator environments: Grok sessions run in one checkout per project, with a Python virtual environment when needed. They draft changes and stop for a person to approve. They do not post, purchase, or deploy on their own.

## Public repository capabilities
wayalabs/wayalabs: source for wayalabs.com. Next.js 16, React 19, TypeScript, Tailwind CSS 4. Public pages for offers, services, case studies, process, about, insights, and contact.
ai-factory: Wayalabs command-floor prototype. Agent crews, income-funnel simulation, durable shadow runs, and approval-gated connectors. Separate from the wayalabs.com Next app.
queencity-soundboard: local event platform for Cincinnati and Northern Kentucky. Calendar, official ticket links, submissions held for review, English-first with partial Spanish copy.
stone-estimator: estimating and quoting workflow for stone and countertop contractors. Deterministic pricing and review; a person approves a quote before it is sent. Multi-tenant price books and branding. No supplier costs or margins are published.
ceo-agent-system: LangGraph executive-agent prototype with a dashboard, durable jobs, owner-scoped artifacts, and human approval gates. Architecture explainer on /lab/ceo-agent. Not a live client deployment.

## What this assistant will not discuss
Personal information, private repositories, unpublished internal notes, credentials, supplier costs, margins, or any price.
`.trim();

const knowledgeEs = `
Wayalabs es un estudio en Cincinnati. Construye sistemas de clientes potenciales nuevos para oficios locales y plataformas para listados locales. Los chatbots se entregan dentro de esas soluciones. Los flujos agénticos y las integraciones de agentes (OpenClaw, Grok y similares) se definen en el descubrimiento. Las marcas de clientes son proyectos de clientes, no productos de Wayalabs.

Canales de contacto aprobados únicamente:
- Correo: ${CONTACT_EMAIL}
- Reserva de descubrimiento: ${CAL_BOOKING_URL}
- Consulta en el sitio: /es/contact (inglés: /contact)

Precios: no hay lista pública. Los precios se definen a la medida de cada negocio. El visitante debe enviar una consulta o reservar el descubrimiento para pedir una cotización por escrito. Nunca inventes, estimes ni repitas un precio o una cifra en dinero.

## Servicios
Chatbots de IA: un chatbot basado en fuentes aprobadas, con traspaso a una persona. Una implementación de cliente está en producción y se sigue mejorando. Incluye material aprobado, escalamiento humano y evaluación de calidad. No se afirma ninguna tasa de soporte ni tiempo de respuesta.
Agentes de IA: flujos agénticos e integraciones con herramientas acotadas, enrutamiento explícito, estado de tareas persistente y revisión humana. No hay paquete piloto independiente. Se empieza con el descubrimiento.
Integraciones de IA: investigación y desarrollo para conectar modelos con sistemas existentes, incluyendo identidad, flujo de datos, manejo de fallos y evaluación. El estado del prototipo depende de cada sistema. No se implica un resultado de integración.

## Ofertas
Sprint de descubrimiento (una semana): informe escrito y una decisión de go o no-go. Cubre el resultado, los sistemas incluidos y excluidos, el límite de datos y el siguiente desarrollo si la respuesta es go.
Sistema de clientes potenciales nuevos: formulario o chat en el sitio, correo al operador, un registro privado en el CRM y una tarea programada aprobada por el operador. Patrón de prueba: Urban Stone Collective.
Plataforma a la medida: sitio público y formularios, envío de correo, un almacén de datos y un traspaso al operador. Patrón de prueba: Queen City Soundboard.
Para quién es: oficios y servicios locales (cotizaciones, permisos, bandeja de ventas) y listados y calendarios locales (envíos, revisión del operador, sitio público).
Después del lanzamiento: traspaso al operador e invitación a monitoreo o capacidad programada. Las opciones recurrentes se confirman al cierre. Los proyectos simultáneos están limitados.

## Proceso
Descubrir (semana 1): resultado, sistemas, límite de datos, go o no-go por escrito.
Prototipar (semanas 2–3): una porción funcional con captación o contenido real.
Desplegar (semanas 4–5): el sistema o la plataforma sale a producción; el operador puede manejarlo sin Wayalabs.
Traspaso y cuidado: traspaso al operador e invitación a monitoreo y capacidad opcional.
Principios: una sola escalera; la misma base con bordes a la medida; el operador puede manejarlo; el cuidado se invita al cierre.
Llamada de descubrimiento: unos 30 minutos, centrada en el resultado y los sistemas incluidos.

## Nosotros
Wayalabs es un estudio enfocado en arquitectura, implementación y evaluación de IA. El trabajo parte de límites del sistema, acceso a datos, manejo de fallas y criterios de aceptación verificables. Un prototipo no implica por sí solo despliegue en producción ni impacto medido.
Valores: resultados antes que funciones, confiabilidad antes que novedad, velocidad sin atajos, primero la estrategia y luego la ejecución.

## Casos de estudio de clientes
Urban Stone Collective: sitio web y sistema de clientes potenciales nuevos para un fabricante de cubiertas de granito, cuarzo y cuarcita que atiende el área metropolitana de Cincinnati y el norte de Kentucky. Trabajo de cliente en producción.
Arquitectura de alto nivel: sitio Next.js en Vercel; chat Onyx en el sitio a través de Ollama con el manual del cliente; las solicitudes de cotización, el chat y los presupuestos de contratistas llegan a la bandeja de ventas y luego a un CRM privado; portal de contratistas con control de acceso; páginas en inglés y español; buscador de permisos de Hamilton County, Cincinnati y Butler County que archiva registros y no contacta al contratista.
Resultados publicados: las solicitudes de cotización, chat y presupuestos llegan a la bandeja de ventas y al CRM; los permisos se archivan igual; Onyx puede pasar un proyecto a ventas; los socios del oficio tienen un portal; se atiende a clientes de habla inglesa y española desde un solo sitio.

Queen City Soundboard: guía de música en vivo, comedia y eventos culturales en Cincinnati y el norte de Kentucky, con calendario local y enlaces oficiales de boletos. Trabajo de cliente en producción.
Arquitectura de alto nivel: Next.js 16 App Router en Vercel; Supabase para eventos publicados y envíos en espera de revisión; enlaces oficiales de boletos y el pago se queda con el recinto o el vendedor; marcado Schema.org Event; contenido en inglés y español; páginas de Cincinnati y Covington; resultados deportivos locales.
Resultados publicados: eventos actuales con enlaces oficiales; recintos, promotores y artistas pueden enviar eventos para revisión; los espacios promocionados se identifican como promocionados.

## Investigación del estudio
OpenClaw / Echo: entorno privado de OpenClaw en una red privada en la nube. La sesión corre en un sandbox. El uso de herramientas tiene controles. Las acciones de alto impacto esperan la aprobación del propietario. No es un servicio público, no es un despliegue de cliente y no se publica ningún resultado medido.
Entornos de operadores Grok: las sesiones de Grok corren en una copia de trabajo por proyecto, con un entorno virtual de Python cuando hace falta. Redactan cambios y se detienen para que una persona apruebe. No publican, compran ni despliegan por su cuenta.

## Capacidades de repositorios públicos
wayalabs/wayalabs: código de wayalabs.com. Next.js 16, React 19, TypeScript, Tailwind CSS 4. Páginas públicas de ofertas, servicios, casos de estudio, proceso, nosotros, artículos y contacto.
ai-factory: prototipo de piso de mando de Wayalabs. Equipos de agentes, simulación de embudos, ejecuciones sombra durables y conectores con aprobación. Separado de la app Next de wayalabs.com.
queencity-soundboard: plataforma de eventos locales para Cincinnati y el norte de Kentucky. Calendario, enlaces oficiales de boletos, envíos en espera de revisión, inglés primero con español parcial.
stone-estimator: flujo de estimación y cotización para contratistas de piedra y cubiertas. El cálculo y la revisión son deterministas; una persona aprueba la cotización antes de enviarla. Libros de precios y marca por inquilino. No se publican costos de proveedores ni márgenes.
ceo-agent-system: prototipo de agente ejecutivo en LangGraph con panel, tareas durables, artefactos por propietario y puertas de aprobación humana. Explicación de arquitectura en /lab/ceo-agent. No es un despliegue de cliente en producción.

## Lo que este asistente no trata
Información personal, repositorios privados, notas internas no publicadas, credenciales, costos de proveedores, márgenes o cualquier precio.
`.trim();

export function publicKnowledge(locale: ChatLocale): string {
  return locale === "es" ? knowledgeEs : knowledgeEn;
}

export function knowledgeHasForbiddenMaterial(text: string): boolean {
  return /\$\s?\d|\bUSD\b|urbanstone(?!\.co)|wayatours|radartv|docs\/internal|XAI_API_KEY|DATABASE_URL|supplier cost|margen/i.test(
    text,
  );
}
