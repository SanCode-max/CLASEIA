import { CONFIG } from "../config.js";

const TIMELINE = [
  {
    year: "1950",
    title: "Las máquinas pueden pensar",
    text: "Alan Turing formula preguntas fundacionales sobre inteligencia artificial y evaluación rigurosa.",
  },
  {
    year: "1956",
    title: "Nace el término IA",
    text: "La conferencia de Dartmouth impulsa la IA como campo formal de investigación.",
  },
  {
    year: "1958",
    title: "Perceptrón",
    text: "Frank Rosenblatt presenta el perceptrón y avanza el aprendizaje conexionista.",
  },
  {
    year: "1980s",
    title: "Sistemas expertos",
    text: "La IA simbólica escala en negocios con reglas y conocimiento especializado.",
  },
  {
    year: "1997",
    title: "Deep Blue",
    text: "IBM derrota al campeón mundial de ajedrez; destaca la búsqueda masiva y heurísticas.",
  },
  {
    year: "2012",
    title: "Deep Learning renace",
    text: "AlexNet marca un punto de inflexión en visión por computador con redes profundas.",
  },
  {
    year: "2017",
    title: "Transformers",
    text: "La arquitectura Transformer redefine el procesamiento de lenguaje y escala el NLP.",
  },
  {
    year: "2022–2023",
    title: "IA generativa masiva",
    text: "Modelos conversativos democratizan la IA en productos cotidianos.",
  },
  {
    year: "Hoy",
    title: "Multimodalidad y ética",
    text: "La IA combina texto, imagen y audio; la gobernanza responsable es prioridad.",
  },
];

/**
 * @param {HTMLElement} container
 */
export function renderHome(container) {
  const timelineHtml = TIMELINE.map((ev, i) => {
    const delay = (i * 0.07).toFixed(2);
    return `
      <div class="timeline__item" style="animation-delay:${delay}s">
        <div class="timeline__year">${ev.year}</div>
        <div class="timeline__content">
          <strong>${ev.title}</strong>
          <p>${ev.text}</p>
        </div>
      </div>
    `;
  }).join("");

  container.innerHTML = `
    <section class="hero section" aria-labelledby="hero-title">
      <span class="hero__badge">${CONFIG.PLATFORM_TAGLINE}</span>
      <h1 id="hero-title" class="hero__title">
        <span class="hero__title-gradient">${CONFIG.PLATFORM_NAME}</span>
      </h1>
      <p class="hero__subtitle">
        Domina fundamentos de IA y Deep Learning con rutas claras, práctica guiada y contexto histórico
        para entender hacia dónde evoluciona la disciplina.
      </p>
      <div class="hero__actions">
        <a class="btn btn--primary btn--lg" href="#courses" aria-label="Ir al catálogo de cursos">
          Explorar cursos
        </a>
        <a class="btn btn--outline btn--lg" href="#contact" aria-label="Ir al formulario de contacto">
          Hablar con el equipo
        </a>
      </div>
    </section>

    <section class="section" aria-labelledby="stats-title">
      <div class="section-heading">
        <h2 id="stats-title">Impacto del programa</h2>
        <p>Métricas orientativas del catálogo actual de AI Academy.</p>
      </div>
      <div class="stats-grid">
        <div class="stat-card">
          <div class="stat-card__value">5</div>
          <div class="stat-card__label">Cursos especializados</div>
        </div>
        <div class="stat-card">
          <div class="stat-card__value">256h</div>
          <div class="stat-card__label">Horas académicas totales</div>
        </div>
        <div class="stat-card">
          <div class="stat-card__value">30+</div>
          <div class="stat-card__label">Módulos estructurados</div>
        </div>
        <div class="stat-card">
          <div class="stat-card__value">100%</div>
          <div class="stat-card__label">Enfoque práctico</div>
        </div>
      </div>
    </section>

    <section class="section" aria-labelledby="timeline-title">
      <div class="section-heading">
        <h2 id="timeline-title">Historia de la IA</h2>
        <p>Un recorrido breve para ubicar conceptos y tendencias que verás aplicadas en clase.</p>
      </div>
      <div class="timeline" role="list">
        ${timelineHtml}
      </div>
    </section>

    <section class="section" aria-labelledby="mission-title">
      <div class="section-heading">
        <h2 id="mission-title">Misión, visión y enfoque</h2>
        <p>Lo que nos gustaría que vivieras como estudiante en AI Academy.</p>
      </div>
      <div class="mission-grid">
        <article class="mission-card">
          <h3>Misión</h3>
          <p>
            Ofrecer rutas de aprendizaje accesibles en IA y ML que combinen fundamentos sólidos,
            práctica controlada y reflexión ética sobre el impacto de la tecnología.
          </p>
        </article>
        <article class="mission-card">
          <h3>Visión</h3>
          <p>
            Formar profesionales capaces de llevar proyectos de datos e IA desde la idea hasta un
            entregable útil, comunicando resultados con claridad.
          </p>
        </article>
        <article class="mission-card">
          <h3>Enfoque</h3>
          <p>
            Menos humo y más implementación: proyectos cortos, retroalimentación y conexión directa
            con herramientas usadas en la industria.
          </p>
        </article>
      </div>
    </section>
  `;
}
