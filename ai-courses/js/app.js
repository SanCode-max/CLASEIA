import { CONFIG } from "./config.js";
import { Router } from "./router.js";
import { renderSidebar, initSidebarToggle } from "./components/sidebar.js";
import { renderHome } from "./sections/home.js";
import { renderCourses } from "./sections/courses.js";
import { renderInstructors } from "./sections/instructors.js";
import { renderContact } from "./sections/contact.js";
import { renderChatbotSection } from "./sections/chatbot-section.js";
import { initChatbotWidget, initChatbotPage } from "./chatbot/ui.js";

/**
 * @returns {HTMLElement}
 */
function getMainContainer() {
  const el = document.getElementById("mainContent");
  if (!(el instanceof HTMLElement)) {
    throw new Error("No se encontró el contenedor principal.");
  }
  return el;
}

document.addEventListener("DOMContentLoaded", () => {
  const sidebarHost = document.getElementById("sidebarContainer");
  if (sidebarHost) {
    sidebarHost.innerHTML = renderSidebar(CONFIG.PLATFORM_NAME);
    initSidebarToggle();
  }

  const mainContent = getMainContainer();

  const router = new Router({
    home: () => {
      renderHome(mainContent);
    },
    courses: (param) => {
      renderCourses(mainContent, param);
    },
    instructors: () => {
      renderInstructors(mainContent);
    },
    contact: () => {
      renderContact(mainContent);
    },
    chatbot: () => {
      renderChatbotSection(mainContent);
      initChatbotPage();
    },
  });

  if (!window.location.hash || window.location.hash === "#") {
    const base = `${window.location.pathname}${window.location.search}`;
    window.history.replaceState(null, "", `${base}#home`);
  }

  router.sync();

  initChatbotWidget();
});
