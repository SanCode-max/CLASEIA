import { CONFIG } from "../config.js";

const SUGGESTIONS = [
  "¿Qué cursos ofrece AI Academy?",
  "Resume el perfil del instructor Fabio Sastoque.",
  "¿Cuántas horas tiene el curso de Deep Learning Fundamentos?",
  "¿Qué hitos históricos de la IA aparecen en la plataforma?",
];

/**
 * @param {HTMLElement} container
 */
export function renderChatbotSection(container) {
  const chips = SUGGESTIONS.map((text) => {
    const safeAttr = text.replace(/"/g, "&quot;");
    return `
      <button
        type="button"
        class="suggestion-chip"
        data-suggestion="${safeAttr}"
        aria-label="Enviar sugerencia al asistente: ${safeAttr}"
      >
        ${text}
      </button>
    `;
  }).join("");

  container.innerHTML = `
    <section class="chatbot-page section" aria-labelledby="chatbot-page-title">
      <div class="chatbot-page__header">
        <h1 id="chatbot-page-title">${CONFIG.CHATBOT.NAME}</h1>
        <p style="color:var(--color-text-muted);margin-top:var(--space-3)">${CONFIG.CHATBOT.WELCOME_MESSAGE}</p>
      </div>
      <div id="chatbotPageMessages" class="chatbot-page__messages" aria-live="polite"></div>
      <div class="chatbot-page__suggestions" role="group" aria-label="Preguntas sugeridas">
        ${chips}
      </div>
      <form id="chatbotPageForm" class="chatbot-page__form">
        <textarea
          id="chatbotPageInput"
          rows="2"
          placeholder="Escribe tu pregunta..."
          aria-label="Campo de mensaje para el asistente"
          required
        ></textarea>
        <button type="submit" class="btn btn--primary" aria-label="Enviar mensaje al asistente">
          Enviar
        </button>
      </form>
    </section>
  `;
}
