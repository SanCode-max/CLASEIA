import { CONFIG } from "../config.js";
import { sendMessageToGemini } from "./chatbot.js";

const MAX_MESSAGES = 20;

/**
 * Escapa texto para insertarlo de forma segura en HTML.
 *
 * @param {string} text
 * @returns {string}
 */
export function escapeHtml(text) {
  const div = document.createElement("div");
  div.textContent = text;
  return div.innerHTML;
}

/**
 * @param {string} text
 * @returns {string}
 */
function formatBubbleHtml(text) {
  return escapeHtml(text).replace(/\n/g, "<br>");
}

/**
 * @param {HTMLElement} container
 * @param {'user' | 'bot'} role
 * @param {string} text
 */
function appendBubble(container, role, text) {
  const wrap = document.createElement("div");
  wrap.className = `chat-msg chat-msg--${role}`;
  if (role === "bot") {
    const av = document.createElement("div");
    av.className = "chat-msg__avatar";
    av.setAttribute("aria-hidden", "true");
    av.textContent = "🤖";
    wrap.appendChild(av);
  }
  const bubble = document.createElement("div");
  bubble.className = "chat-msg__bubble";
  bubble.innerHTML = formatBubbleHtml(text);
  wrap.appendChild(bubble);
  container.appendChild(wrap);
  container.scrollTop = container.scrollHeight;
}

/**
 * @param {HTMLElement} container
 * @returns {HTMLElement}
 */
function appendThinking(container) {
  const wrap = document.createElement("div");
  wrap.className = "chat-msg chat-msg--bot";
  wrap.dataset.thinking = "true";
  const av = document.createElement("div");
  av.className = "chat-msg__avatar";
  av.setAttribute("aria-hidden", "true");
  av.textContent = "🤖";
  const bubble = document.createElement("div");
  bubble.className = "chat-msg__bubble";
  bubble.innerHTML =
    '<span class="thinking-dots" aria-label="El asistente está escribiendo"><span></span><span></span><span></span></span>';
  wrap.appendChild(av);
  wrap.appendChild(bubble);
  container.appendChild(wrap);
  container.scrollTop = container.scrollHeight;
  return wrap;
}

/**
 * @param {Array<{ role: 'user' | 'model'; text: string }>} history
 */
function trimHistory(history) {
  while (history.length > MAX_MESSAGES) {
    history.shift();
  }
}

/**
 * @param {HTMLElement} messagesEl
 * @param {Array<{ role: 'user' | 'model'; text: string }>} history
 * @param {string} text
 */
async function handleOutgoing(messagesEl, history, text) {
  const trimmed = text.trim();
  if (!trimmed) {
    return;
  }

  appendBubble(messagesEl, "user", trimmed);
  history.push({ role: "user", text: trimmed });
  trimHistory(history);

  const prior = history.slice(0, -1);
  const thinking = appendThinking(messagesEl);

  try {
    const reply = await sendMessageToGemini(trimmed, prior);
    thinking.remove();
    appendBubble(messagesEl, "bot", reply);
    history.push({ role: "model", text: reply });
    trimHistory(history);
  } catch (err) {
    thinking.remove();
    history.pop();
    const msg =
      err instanceof Error
        ? err.message
        : "Ocurrió un error al contactar el servicio.";
    appendBubble(messagesEl, "bot", msg);
  }
}

function createChatShell(headingId) {
  const widget = document.createElement("div");
  widget.className = "chatbot-widget";
  widget.hidden = true;
  widget.setAttribute("role", "dialog");
  widget.setAttribute("aria-modal", "false");
  widget.setAttribute("aria-labelledby", headingId);

  const header = document.createElement("div");
  header.className = "chatbot-widget__header";
  const title = document.createElement("h3");
  title.id = headingId;
  title.textContent = CONFIG.CHATBOT.NAME;
  const closeBtn = document.createElement("button");
  closeBtn.type = "button";
  closeBtn.className = "chatbot-widget__close";
  closeBtn.setAttribute("aria-label", "Cerrar ventana del asistente");
  closeBtn.textContent = "✕";
  header.appendChild(title);
  header.appendChild(closeBtn);

  const messages = document.createElement("div");
  messages.className = "chatbot-widget__messages";

  const form = document.createElement("form");
  form.className = "chatbot-widget__form";
  const input = document.createElement("input");
  input.type = "text";
  input.autocomplete = "off";
  input.placeholder = "Escribe tu pregunta…";
  input.setAttribute("aria-label", "Mensaje para el asistente");
  const sendBtn = document.createElement("button");
  sendBtn.type = "submit";
  sendBtn.className = "btn btn--primary";
  sendBtn.textContent = "Enviar";
  sendBtn.setAttribute("aria-label", "Enviar mensaje al asistente");
  form.appendChild(input);
  form.appendChild(sendBtn);

  widget.appendChild(header);
  widget.appendChild(messages);
  widget.appendChild(form);

  return { widget, messages, form, input, closeBtn };
}

/** Estado del widget flotante (historial acotado). */
const widgetHistory = [];

export function initChatbotWidget() {
  const fab = document.createElement("button");
  fab.type = "button";
  fab.className = "chatbot-fab";
  fab.setAttribute("aria-label", "Abrir o cerrar asistente de IA");
  fab.setAttribute("aria-expanded", "false");
  fab.textContent = "🤖";

  const { widget, messages, form, input, closeBtn } =
    createChatShell("chatbot-widget-title");

  document.body.appendChild(fab);
  document.body.appendChild(widget);

  appendBubble(messages, "bot", CONFIG.CHATBOT.WELCOME_MESSAGE);

  const toggle = () => {
    const open = widget.hidden;
    widget.hidden = !open;
    fab.setAttribute("aria-expanded", open ? "true" : "false");
    if (open) {
      input.focus();
    }
  };

  fab.addEventListener("click", () => {
    toggle();
  });

  closeBtn.addEventListener("click", () => {
    widget.hidden = true;
    fab.setAttribute("aria-expanded", "false");
  });

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const text = input.value;
    input.value = "";
    await handleOutgoing(messages, widgetHistory, text);
  });
}

const pageHistory = [];

export function initChatbotPage() {
  const messagesEl = document.getElementById("chatbotPageMessages");
  const form = document.getElementById("chatbotPageForm");
  const input = document.getElementById("chatbotPageInput");

  if (
    !(messagesEl instanceof HTMLElement) ||
    !(form instanceof HTMLFormElement) ||
    !(input instanceof HTMLTextAreaElement)
  ) {
    return;
  }

  messagesEl.innerHTML = "";
  pageHistory.length = 0;

  appendBubble(messagesEl, "bot", CONFIG.CHATBOT.WELCOME_MESSAGE);

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const text = input.value;
    input.value = "";
    await handleOutgoing(messagesEl, pageHistory, text);
  });

  messagesEl.addEventListener("click", (e) => {
    const target = e.target;
    if (!(target instanceof HTMLElement)) {
      return;
    }
    const chip = target.closest(".suggestion-chip");
    if (!(chip instanceof HTMLButtonElement)) {
      return;
    }
    const suggestion =
      chip.dataset.suggestion?.trim() ||
      chip.textContent?.trim() ||
      "";
    window.sendSuggestion(suggestion);
  });
}

/**
 * Expuesto para chips de sugerencias en la página del chatbot.
 *
 * @param {string} text
 */
window.sendSuggestion = (text) => {
  const input = document.getElementById("chatbotPageInput");
  if (input instanceof HTMLTextAreaElement) {
    input.value = text.trim();
    input.focus();
    const form = document.getElementById("chatbotPageForm");
    if (form instanceof HTMLFormElement) {
      form.requestSubmit();
    }
  }
};
