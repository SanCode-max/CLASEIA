/**
 * @param {object} instructor
 * @returns {string}
 */
export function renderInstructorCard(instructor) {
  const eduList = instructor.education
    .map((line) => `<li>${line}</li>`)
    .join("");
  const expList = instructor.experience
    .map((line) => `<li>${line}</li>`)
    .join("");
  const techTags = instructor.skills.technical
    .map((s) => `<span>${s}</span>`)
    .join("");
  const softTags = instructor.skills.soft
    .map((s) => `<span>${s}</span>`)
    .join("");
  const langList = instructor.languages
    .map((l) => `<li>${l}</li>`)
    .join("");
  const courseList = instructor.courses
    .map((c) => `<li>${c}</li>`)
    .join("");

  return `
    <article class="instructor-card">
      <div class="instructor-card__hero">
        <img
          class="instructor-card__avatar"
          src="${instructor.avatar}"
          alt="Foto de perfil de ${instructor.name}"
          width="120"
          height="120"
          loading="lazy"
        />
        <div class="instructor-card__intro">
          <h2>${instructor.name}</h2>
          <p class="role">${instructor.title}</p>
          <p class="role" style="margin-top:var(--space-3);opacity:.9">${instructor.specialty}</p>
        </div>
      </div>
      <div class="instructor-card__body">
        <div class="instructor-card__section">
          <h3>Biografía</h3>
          <p style="color:var(--color-text-muted)">${instructor.bio}</p>
        </div>
        <div class="instructor-card__section">
          <h3>Formación</h3>
          <ul class="module-card__topics">${eduList}</ul>
        </div>
        <div class="instructor-card__section">
          <h3>Experiencia</h3>
          <ul class="module-card__topics">${expList}</ul>
        </div>
        <div class="instructor-card__section">
          <h3>Habilidades técnicas</h3>
          <div class="skill-tags">${techTags}</div>
        </div>
        <div class="instructor-card__section">
          <h3>Habilidades blandas</h3>
          <div class="skill-tags skill-tags--soft">${softTags}</div>
        </div>
        <div class="instructor-card__section">
          <h3>Idiomas</h3>
          <ul class="module-card__topics">${langList}</ul>
        </div>
        <div class="instructor-card__section">
          <h3>Cursos que dicta</h3>
          <ul class="module-card__topics">${courseList}</ul>
        </div>
        <div class="instructor-card__section">
          <h3>Contacto</h3>
          <div class="contact-links">
            <a href="mailto:${instructor.email}">${instructor.email}</a>
            <a href="${instructor.linkedin}" target="_blank" rel="noopener noreferrer">
              LinkedIn — perfil profesional
            </a>
            <span style="color:var(--color-text-muted)">${instructor.location}</span>
          </div>
        </div>
      </div>
    </article>
  `;
}
