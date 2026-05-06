import { COURSES } from "../data/courses.js";
import { INSTRUCTORS } from "../data/instructors.js";

/**
 * @param {HTMLElement} container
 */
export function renderContact(container) {
  const instructor = INSTRUCTORS[0];
  const options = COURSES.map(
    (c) => `<option value="${c.id}">${c.title}</option>`,
  ).join("");

  container.innerHTML = `
    <header class="page-header section">
      <h1>Contáctanos</h1>
      <p>Cuéntanos qué curso te interesa y te responderemos pronto.</p>
    </header>
    <div class="contact-layout section">
      <div class="contact-info">
        <h2>Información</h2>
        <div class="contact-info__item">
          <strong>Correo</strong>
          <a href="mailto:${instructor.email}">${instructor.email}</a>
        </div>
        <div class="contact-info__item">
          <strong>Teléfono</strong>
          <span aria-label="Teléfono no publicado en la web">Disponible tras primera respuesta por correo</span>
        </div>
        <div class="contact-info__item">
          <strong>LinkedIn</strong>
          <a href="${instructor.linkedin}" target="_blank" rel="noopener noreferrer">
            Fabio Alejandro Sastoque Rincón
          </a>
        </div>
        <div class="contact-info__item">
          <strong>Ubicación</strong>
          <span>${instructor.location}</span>
        </div>
      </div>
      <div class="contact-form-wrap">
        <form id="contactForm" novalidate aria-describedby="contactFeedback">
          <div class="form-group">
            <label for="contactName">Nombre completo</label>
            <input id="contactName" name="name" type="text" autocomplete="name" required />
            <div class="field-error" id="contactNameError" hidden></div>
          </div>
          <div class="form-group">
            <label for="contactEmail">Correo electrónico</label>
            <input id="contactEmail" name="email" type="email" autocomplete="email" required />
            <div class="field-error" id="contactEmailError" hidden></div>
          </div>
          <div class="form-group">
            <label for="contactCourse">Curso de interés</label>
            <select id="contactCourse" name="course" required>
              <option value="">Selecciona un curso</option>
              ${options}
            </select>
            <div class="field-error" id="contactCourseError" hidden></div>
          </div>
          <div class="form-group">
            <label for="contactMessage">Mensaje</label>
            <textarea id="contactMessage" name="message" rows="5" required></textarea>
            <div class="field-error" id="contactMessageError" hidden></div>
          </div>
          <button type="submit" class="btn btn--primary btn--full btn--lg" aria-label="Enviar formulario de contacto">
            Enviar mensaje
          </button>
          <div id="contactFeedback" class="form-feedback" role="status" aria-live="polite" hidden></div>
        </form>
      </div>
    </div>
  `;

  const form = container.querySelector("#contactForm");
  if (!(form instanceof HTMLFormElement)) {
    return;
  }

  const feedback = container.querySelector("#contactFeedback");
  const fields = {
    name: /** @type {HTMLInputElement} */ (form.querySelector("#contactName")),
    email: /** @type {HTMLInputElement} */ (form.querySelector("#contactEmail")),
    course: /** @type {HTMLSelectElement} */ (
      form.querySelector("#contactCourse")
    ),
    message: /** @type {HTMLTextAreaElement} */ (
      form.querySelector("#contactMessage")
    ),
  };

  const errors = {
    name: container.querySelector("#contactNameError"),
    email: container.querySelector("#contactEmailError"),
    course: container.querySelector("#contactCourseError"),
    message: container.querySelector("#contactMessageError"),
  };

  const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  function clearErrors() {
    Object.values(errors).forEach((el) => {
      if (el instanceof HTMLElement) {
        el.hidden = true;
        el.textContent = "";
      }
    });
    Object.values(fields).forEach((input) => {
      input.closest(".form-group")?.classList.remove("form-group--error");
    });
    if (feedback instanceof HTMLElement) {
      feedback.hidden = true;
      feedback.textContent = "";
      feedback.className = "form-feedback";
    }
  }

  function showFieldError(
    key,
    /** @type {string} */ msg,
  ) {
    const err = errors[key];
    const input = fields[key];
    if (err instanceof HTMLElement) {
      err.textContent = msg;
      err.hidden = false;
    }
    input.closest(".form-group")?.classList.add("form-group--error");
  }

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    clearErrors();

    let valid = true;
    if (!fields.name.value.trim()) {
      showFieldError("name", "El nombre es obligatorio.");
      valid = false;
    }
    if (!fields.email.value.trim()) {
      showFieldError("email", "El correo es obligatorio.");
      valid = false;
    } else if (!emailRe.test(fields.email.value.trim())) {
      showFieldError("email", "Introduce un correo electrónico válido.");
      valid = false;
    }
    if (!fields.course.value) {
      showFieldError("course", "Selecciona un curso.");
      valid = false;
    }
    if (!fields.message.value.trim()) {
      showFieldError("message", "Escribe un mensaje.");
      valid = false;
    }

    if (!valid || !(feedback instanceof HTMLElement)) {
      if (feedback instanceof HTMLElement && !valid) {
        feedback.hidden = false;
        feedback.classList.add("form-feedback--error");
        feedback.textContent =
          "Revisa los campos marcados y vuelve a intentarlo.";
      }
      return;
    }

    feedback.hidden = false;
    feedback.classList.add("form-feedback--success");
    feedback.textContent =
      "¡Gracias! Hemos recibido tu mensaje (demo local — no se envía a un servidor).";
    form.reset();
  });
}
