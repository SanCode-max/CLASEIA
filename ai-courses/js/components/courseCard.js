/**
 * @param {object} course
 * @returns {string}
 */
export function renderCourseCard(course) {
  return `
    <article class="course-card">
      <div class="course-card__emoji" aria-hidden="true">${course.emoji}</div>
      <div class="course-card__meta">
        <span class="badge badge--level">${course.level}</span>
        <span class="badge badge--duration">${course.duration}</span>
      </div>
      <h3 class="course-card__title">${course.title}</h3>
      <p class="course-card__desc">${course.description}</p>
      <div class="course-card__footer">
        <span class="badge badge--modules">${course.modules} módulos</span>
        <a
          class="btn btn--primary"
          href="#courses/${course.id}"
          aria-label="Ver programa completo de ${course.title}"
        >
          Ver Programa →
        </a>
      </div>
    </article>
  `;
}
