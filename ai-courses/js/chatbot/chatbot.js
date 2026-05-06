import { CONFIG } from "../config.js";
import { KNOWLEDGE_BASE } from "../data/knowledge-base.js";

/**
 * Envía un mensaje a Gemini con contexto de knowledge base e historial previo.
 *
 * @param {string} userMessage
 * @param {Array<{ role: 'user' | 'model'; text: string }>} [history]
 * @returns {Promise<string>}
 */
export async function sendMessageToGemini(userMessage, history = []) {
  if (!CONFIG.GEMINI_API_KEY || !CONFIG.GEMINI_API_KEY.trim()) {
    throw new Error(
      "Configura GEMINI_API_KEY en el archivo .env (y ejecuta con npm run dev).",
    );
  }

  const url = `${CONFIG.GEMINI_API_URL}?key=${encodeURIComponent(CONFIG.GEMINI_API_KEY)}`;

  const contents = [
    {
      role: "user",
      parts: [
        {
          text: `${KNOWLEDGE_BASE}\n\nConfirma brevemente que aplicarás estas reglas y el mensaje exacto para preguntas fuera de contexto.`,
        },
      ],
    },
    {
      role: "model",
      parts: [
        {
          text: "Confirmado. Responderé únicamente con la base de conocimiento y usaré el mensaje indicado cuando la pregunta esté fuera de alcance.",
        },
      ],
    },
    ...history.map((h) => ({
      role: h.role,
      parts: [{ text: h.text }],
    })),
    {
      role: "user",
      parts: [{ text: userMessage }],
    },
  ];

  const body = {
    contents,
    generationConfig: {
      maxOutputTokens: CONFIG.CHATBOT.MAX_TOKENS,
      temperature: 0.3,
    },
  };

  let res;
  try {
    res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });
  } catch {
    throw new Error(
      "No se pudo conectar con el servicio. Comprueba tu conexión e inténtalo de nuevo.",
    );
  }

  let data;
  try {
    data = await res.json();
  } catch {
    throw new Error("No se pudo interpretar la respuesta del servicio.");
  }

  if (!res.ok) {
    const msg = data?.error?.message || `La solicitud falló con código ${res.status}.`;
    throw new Error(msg);
  }

  const text = data?.candidates?.[0]?.content?.parts?.[0]?.text;
  if (!text || !String(text).trim()) {
    throw new Error("Respuesta vacía del modelo.");
  }

  return String(text).trim();
}
