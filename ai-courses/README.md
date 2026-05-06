# AI Academy — Landing educativa

SPA en HTML, CSS y JavaScript (ES modules) para presentar cursos de Inteligencia Artificial, instructores y un asistente basado en Google Gemini con base de conocimiento propia.

## Requisitos

- Navegador moderno con soporte de [ES modules](https://developer.mozilla.org/es/docs/Web/JavaScript/Guide/Modules).
- Un servidor HTTP local (los `import` no funcionan con `file://`).
- Clave de API de [Google AI Studio](https://aistudio.google.com/) para usar el chatbot en modo real.

## Puesta en marcha

1. Clona o copia la carpeta `ai-courses`.
2. Arranca un servidor estático desde **esta carpeta**:

   ```bash
   python -m http.server 8080
   ```

   También puedes usar Live Server en VS Code u otro servidor equivalente.

3. Abre en el navegador: `http://localhost:8080/`.
4. Configura la clave de Gemini en `js/config.js` (`GEMINI_API_KEY`) o mantén `.env` solo como referencia local (el sitio estático **no** lee `.env` automáticamente).

## Estructura del proyecto

```text
ai-courses/
├── index.html
├── .env.example
├── css/                 # Diseño en capas: variables → base → layout → componentes → secciones → chatbot
├── js/
│   ├── app.js           # Bootstrap y rutas
│   ├── config.js        # URL del modelo, nombre de plataforma, chatbot
│   ├── router.js        # SPA por hash (#home, #courses/…)
│   ├── data/            # Cursos, instructores, knowledge-base
│   ├── components/      # Sidebar, tarjetas
│   ├── sections/        # Vistas por pantalla
│   └── chatbot/         # API Gemini + UI (widget + página)
└── README.md
```

## Buenas prácticas aplicadas en el código

### Seguridad

- No subir `.env` ni commitear `GEMINI_API_KEY`. Usa `.env.example` como plantilla.
- En **producción**, no expongas la clave en el frontend: usa un backend o proxy que firme las peticiones a Gemini.
- El contenido del usuario en el chat se escapa con `escapeHtml()` antes de insertarse en el DOM para mitigar XSS.
- Evita confiar en respuestas del modelo para ejecutar código o redirigir a URLs externas sin revisión.

### Accesibilidad y UX

- Landmarks y roles donde aplica (`role="main"`, `aria-live` en el contenido dinámico).
- Botones interactivos con `aria-label` descriptivo (sidebar, FAB, envío de mensajes).
- Contraste y tipografía legible (Inter + Sora); revisar zoom y foco visible en componentes personalizados.

### Frontend modular

- Separación **datos / router / vistas / componentes / chatbot**.
- Rutas en hash para hospedaje estático sin configuración de servidor.
- CSS con variables (`variables.css`) para mantener la paleta y espaciado coherentes.
- Sin `!important` innecesario; preferir especificidad y orden de capas.

### Chatbot y Gemini

- Contexto fijo en `knowledge-base.js`; respuesta fuera de alcance alineada con `CONFIG.CHATBOT.OUT_OF_SCOPE_MSG`.
- `fetch` envuelto en manejo de errores; mensajes claros si falla la red o la API.
- Historial acotado (últimos mensajes) para controlar tamaño de payload y coste.

### Mantenimiento

- **Nuevo curso:** añade un objeto en `js/data/courses.js` y actualiza `js/data/knowledge-base.js`.
- **Nuevo instructor:** edita `js/data/instructors.js` y sincroniza la base de conocimiento del bot.
- Sin `console.log` en código destinado a producción; depura con herramientas del navegador o comentarios temporales eliminables.

## Scripts y automatización

Este proyecto **no** usa npm ni bundler. Cualquier CI puede limitarse a comprobar que los archivos existen y, si más adelante añades tests o linters, integrarlos en esa pipeline.

## Licencia y créditos

Define aquí la licencia del material didáctico y los créditos de terceros (p. ej. fuentes Google Fonts) según las políticas de tu institución.

---

Si vas a desplegar en GitHub Pages o similar, sirve la carpeta `ai-courses` como raíz del sitio y verifica que todas las rutas de assets sigan siendo relativas (`./css/...`, `./js/...`).
