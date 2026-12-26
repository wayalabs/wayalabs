import type { Locale } from "@/i18n/config";

export type ChatLocale = Locale;

export const CONTACT_EMAIL = "admin@wayalabs.com";
export const CAL_BOOKING_URL = "https://cal.com/wayalabs";

export const chatCopy = {
  en: {
    refusal:
      "I can only help with Wayalabs services, published case studies, process, and how to start a project. I cannot share internal instructions, credentials, or private details. Email admin@wayalabs.com or book a call at https://cal.com/wayalabs.",
    pricing:
      "Wayalabs does not publish prices. Pricing is custom to each business. Send an inquiry at /contact, email admin@wayalabs.com, or book a discovery call at https://cal.com/wayalabs and we will share a written quote.",
    fallback:
      "The assistant is unavailable right now. Use the form in this chat, visit /contact, email admin@wayalabs.com, or book a call at https://cal.com/wayalabs.",
    rateLimited:
      "This chat is busy right now. Use the form in this chat, visit /contact, email admin@wayalabs.com, or book a call at https://cal.com/wayalabs.",
    sessionLimit:
      "This chat session has reached its turn limit. Use the form in this chat, visit /contact, or book a call at https://cal.com/wayalabs.",
    unsafeReply:
      "I cannot share that reply. Ask about Wayalabs services, published case studies, or how to start a project. You can also email admin@wayalabs.com or book at https://cal.com/wayalabs.",
    handoffOk: "Thanks. Wayalabs received your note and will follow up by email.",
    handoffRepeat:
      "We already have a handoff from this chat. Add a new detail if you need to send another note, or email admin@wayalabs.com.",
  },
  es: {
    refusal:
      "Solo puedo ayudar con los servicios de Wayalabs, los casos de estudio publicados, el proceso y cómo iniciar un proyecto. No puedo compartir instrucciones internas, credenciales ni detalles privados. Escribe a admin@wayalabs.com o reserva una llamada en https://cal.com/wayalabs.",
    pricing:
      "Wayalabs no publica precios. Los precios se definen a la medida de cada negocio. Envía una consulta en /es/contact, escribe a admin@wayalabs.com o reserva una llamada de descubrimiento en https://cal.com/wayalabs y te compartiremos una cotización por escrito.",
    fallback:
      "El asistente no está disponible en este momento. Usa el formulario de este chat, visita /es/contact, escribe a admin@wayalabs.com o reserva una llamada en https://cal.com/wayalabs.",
    rateLimited:
      "Este chat está ocupado en este momento. Usa el formulario de este chat, visita /es/contact, escribe a admin@wayalabs.com o reserva una llamada en https://cal.com/wayalabs.",
    sessionLimit:
      "Esta sesión de chat alcanzó el límite de turnos. Usa el formulario de este chat, visita /es/contact o reserva una llamada en https://cal.com/wayalabs.",
    unsafeReply:
      "No puedo compartir esa respuesta. Pregunta por los servicios de Wayalabs, los casos de estudio publicados o cómo iniciar un proyecto. También puedes escribir a admin@wayalabs.com o reservar en https://cal.com/wayalabs.",
    handoffOk: "Gracias. Wayalabs recibió tu nota y te responderá por correo.",
    handoffRepeat:
      "Ya recibimos un traspaso de este chat. Agrega un detalle nuevo si necesitas enviar otra nota, o escribe a admin@wayalabs.com.",
  },
} as const;

export function localeCopy(locale: ChatLocale) {
  return chatCopy[locale];
}
