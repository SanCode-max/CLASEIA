/**
 * Configuración global de AI Academy.
 * GEMINI_API_KEY y GEMINI_API_URL se cargan desde `.env` al usar Vite
 * (`npm run dev` / `npm run build`). Sin Vite, quedan vacíos / URL por defecto.
 * En producción usa un backend proxy; no expongas la clave en el cliente.
 */
const DEFAULT_GEMINI_URL =
  "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent";

export const CONFIG = {
  GEMINI_API_KEY:
    typeof __GEMINI_API_KEY__ !== "undefined" ? __GEMINI_API_KEY__ : "",
  GEMINI_API_URL:
    typeof __GEMINI_API_URL__ !== "undefined"
      ? __GEMINI_API_URL__
      : DEFAULT_GEMINI_URL,
  PLATFORM_NAME: "AI Academy",
  PLATFORM_TAGLINE:
    "Aprende Inteligencia Artificial con rutas claras, práctica real y acompañamiento docente.",
  CHATBOT: {
    NAME: "Asistente AI Academy",
    WELCOME_MESSAGE:
      "Hola, soy el asistente de AI Academy. Pregúntame por nuestros cursos, la historia de la IA en la plataforma o el equipo docente.",
    OUT_OF_SCOPE_MSG:
      "Lo siento, solo puedo responder preguntas sobre nuestra plataforma, cursos e instructores.",
    MAX_TOKENS: 512,
  },
};
