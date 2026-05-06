import { INSTRUCTORS } from "../data/instructors.js";
import { renderInstructorCard } from "../components/instructorCard.js";

/**
 * @param {HTMLElement} container
 */
export function renderInstructors(container) {
  const card = renderInstructorCard(INSTRUCTORS[0]);
  container.innerHTML = `
    <header class="page-header section">
      <h1>Instructores</h1>
      <p>Conoce al docente principal que acompaña los programas de AI Academy.</p>
    </header>
    <div class="instructors-grid section">
      ${card}
    </div>
  `;
}
