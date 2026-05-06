/** Router SPA basado en hash (#ruta y #ruta/param). */
export class Router {
  /**
   * @param {Record<string, (param: string | null) => void>} routes
   */
  constructor(routes) {
    this.routes = routes;
    this._initialHandled = false;
    this._onHash = () => this.handleRoute();
    window.addEventListener("hashchange", this._onHash);
    window.addEventListener("load", () => {
      if (!this._initialHandled) {
        this.handleRoute();
        this._initialHandled = true;
      }
    });
  }

  /**
   * Primera navegación síncrona tras montar el layout (evita pantalla vacía).
   */
  sync() {
    if (!this._initialHandled) {
      this.handleRoute();
      this._initialHandled = true;
    }
  }

  handleRoute() {
    const raw = window.location.hash.replace(/^#/, "").trim();
    const segments = raw.split("/").filter(Boolean);
    const route = segments[0] || "home";
    const param = segments.length > 1 ? segments.slice(1).join("/") : null;
    const handler = this.routes[route];
    if (typeof handler === "function") {
      handler(param);
      this._updateActiveLink(route);
    } else {
      const fallback = this.routes.home;
      if (typeof fallback === "function") {
        fallback(null);
        this._updateActiveLink("home");
      }
    }
  }

  /**
   * @param {string} route
   * @param {string | null} [param]
   */
  navigate(route, param = null) {
    window.location.hash =
      param && String(param).length > 0 ? `#${route}/${param}` : `#${route}`;
  }

  /**
   * @param {string} route
   */
  _updateActiveLink(route) {
    document.querySelectorAll("[data-route]").forEach((el) => {
      el.classList.toggle("active", el.dataset.route === route);
    });
  }
}
