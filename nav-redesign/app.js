(() => {
  const body = document.body;
  const scrim = document.getElementById("scrim");

  const syncSeg = (key, value) => {
    document.querySelectorAll(`[data-set="${key}"]`).forEach((btn) => {
      btn.setAttribute("aria-pressed", String(btn.dataset.value === value));
    });
  };

  const closeMenus = () => {
    document.querySelectorAll(".nav-item[aria-expanded='true']").forEach((btn) => {
      btn.setAttribute("aria-expanded", "false");
    });
    document.querySelectorAll(".panel.is-open").forEach((p) => p.classList.remove("is-open"));
    scrim?.classList.remove("is-on");
  };

  const closeDrawers = () => {
    document.querySelectorAll(".drawer.is-open").forEach((d) => d.classList.remove("is-open"));
  };

  const syncSurfacePanels = () => {
    const version = body.dataset.version;
    const surface = body.dataset.surface;

    document.querySelectorAll("[data-version-panel]").forEach((el) => {
      const matchVersion = el.getAttribute("data-version-panel") === version;
      const matchSurface = !el.hasAttribute("data-surface-panel")
        || el.getAttribute("data-surface-panel") === surface;
      el.hidden = !(matchVersion && matchSurface);
    });

    document.querySelectorAll("[data-surface-copy]").forEach((el) => {
      el.hidden = el.getAttribute("data-surface-copy") !== surface;
    });

    // Persona lens follows surface so the callout stays in sync
    body.dataset.persona = surface === "shoppers" ? "individuals" : surface;
  };

  document.querySelectorAll("[data-set]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const key = btn.dataset.set;
      const value = btn.dataset.value;
      body.dataset[key] = value;
      syncSeg(key, value);
      closeMenus();
      closeDrawers();
      if (key === "version" || key === "surface" || key === "viewport") {
        syncSurfacePanels();
      }
    });
  });

  document.addEventListener("click", (e) => {
    const toggle = e.target.closest("[data-panel]");
    if (toggle) {
      const id = toggle.dataset.panel;
      const panel = document.getElementById(id);
      const open = toggle.getAttribute("aria-expanded") === "true";
      closeMenus();
      if (!open && panel) {
        toggle.setAttribute("aria-expanded", "true");
        panel.classList.add("is-open");
        scrim?.classList.add("is-on");
      }
      e.stopPropagation();
      return;
    }

    const openDrawer = e.target.closest("[data-open-drawer]");
    if (openDrawer) {
      closeDrawers();
      document.getElementById(openDrawer.dataset.openDrawer)?.classList.add("is-open");
      return;
    }

    if (e.target.closest("[data-close-drawer]")) {
      closeDrawers();
      return;
    }

    if (!e.target.closest(".panel") && !e.target.closest(".nav-item")) {
      closeMenus();
    }
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeMenus();
      closeDrawers();
    }
  });

  syncSurfacePanels();
})();
