import { CONFIG } from "../config.js";

export const NAV_ITEMS = [
  { id: "home", label: "Inicio", icon: "🏠" },
  { id: "courses", label: "Cursos", icon: "📚" },
  { id: "instructors", label: "Instructores", icon: "👨‍🏫" },
  { id: "contact", label: "Contáctanos", icon: "📬" },
  { id: "chatbot", label: "Asistente IA", icon: "🤖" },
];

/**
 * @param {string} platformName
 * @returns {string}
 */
export function renderSidebar(platformName) {
  const links = NAV_ITEMS.map(
    (item) => `
      <a class="sidebar__link" href="#${item.id}" data-route="${item.id}">
        <span class="sidebar__icon" aria-hidden="true">${item.icon}</span>
        <span class="sidebar__label">${item.label}</span>
      </a>
    `,
  ).join("");

  return `
    <aside class="sidebar" aria-label="Navegación principal">
      <div class="sidebar__header">
        <div class="sidebar__brand">
          <span class="sidebar__icon" aria-hidden="true">🎓</span>
          <span class="sidebar__brand-text">${platformName}</span>
        </div>
        <button
          type="button"
          id="sidebarToggle"
          class="sidebar-toggle"
          aria-label="Contraer o expandir menú lateral"
          aria-expanded="true"
        >
          <span aria-hidden="true">☰</span>
        </button>
      </div>
      <nav class="sidebar__nav" aria-label="Secciones">
        ${links}
      </nav>
    </aside>
  `;
}

export function initSidebarToggle() {
  const sidebar = document.querySelector(".sidebar");
  const app = document.querySelector(".app");
  const btn = document.getElementById("sidebarToggle");
  if (!sidebar || !btn || !app) {
    return;
  }

  const sync = () => {
    const collapsed = sidebar.classList.contains("sidebar--collapsed");
    app.classList.toggle("app--sidebar-collapsed", collapsed);
    btn.setAttribute("aria-expanded", collapsed ? "false" : "true");
  };

  btn.addEventListener("click", () => {
    sidebar.classList.toggle("sidebar--collapsed");
    sync();
  });

  sync();
}
