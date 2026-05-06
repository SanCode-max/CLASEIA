import { COURSES } from "../data/courses.js";
import { renderCourseCard } from "../components/courseCard.js";

/**
 * @param {HTMLElement} container
 * @param {string | null} courseId
 */
export function renderCourses(container, courseId = null) {
  if (!courseId) {
    const grid = COURSES.map((c) => renderCourseCard(c)).join("");
    container.innerHTML = `
      <header class="page-header section">
        <h1>Catálogo de cursos</h1>
        <p>Cinco rutas progresivas desde fundamentos de IA hasta aplicaciones avanzadas de Deep Learning.</p>
      </header>
      <div class="courses-grid section" role="list">
        ${grid}
      </div>
    `;
    return;
  }

  const course = COURSES.find((c) => c.id === courseId);
  if (!course) {
    container.innerHTML = `
      <div class="section page-header">
        <h1>Curso no encontrado</h1>
        <p>El identificador no coincide con ningún programa publicado.</p>
        <a class="btn btn--outline" href="#courses" aria-label="Volver al listado de cursos">← Volver a Cursos</a>
      </div>
    `;
    return;
  }

  const modulesHtml = course.syllabus
    .map(
      (mod, idx) => `
      <article class="module-card">
        <div class="module-card__title">Módulo ${idx + 1}: ${mod.title}</div>
        <ul class="module-card__topics">
          ${mod.topics.map((t) => `<li>${t}</li>`).join("")}
        </ul>
      </article>
    `,
    )
    .join("");

  container.innerHTML = `
    <article class="section">
      <div class="course-detail__hero">
        <div class="course-detail__emoji" aria-hidden="true">${course.emoji}</div>
        <div>
          <div style="display:flex;flex-wrap:wrap;gap:var(--space-2);margin-bottom:var(--space-3)">
            <span class="badge badge--level">${course.level}</span>
            <span class="badge badge--duration">${course.duration}</span>
            <span class="badge badge--modules">${course.modules} módulos</span>
          </div>
          <h1>${course.title}</h1>
          <p style="color:var(--color-text-muted);margin-top:var(--space-3);max-width:720px">${course.description}</p>
          <p style="margin-top:var(--space-3);color:var(--color-text-muted)">
            Instructor: <strong style="color:var(--color-text)">${course.instructor}</strong>
          </p>
          <div class="course-detail__actions">
            <a class="btn btn--outline btn--lg" href="#courses" aria-label="Volver al listado de cursos">
              ← Volver a Cursos
            </a>
            <a class="btn btn--primary btn--lg" href="#contact" aria-label="Ir a inscripción vía contacto">
              Inscribirme Ahora →
            </a>
          </div>
        </div>
      </div>
      <div class="section-heading">
        <h2>Programa por módulos</h2>
        <p>Contenidos orientativos del syllabus oficial.</p>
      </div>
      <div class="modules-grid section">
        ${modulesHtml}
      </div>
    </article>
  `;
}
