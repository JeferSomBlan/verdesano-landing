document.addEventListener("DOMContentLoaded", () => {
  const header = document.querySelector(".top-header");
  const menu = document.querySelector(".menu-horizontal");
  const hamburger = document.querySelector(".hamburger-btn");
  const submenuItem = document.querySelector(".has-submenu");
  const submenuTrigger = document.querySelector(".submenu-trigger");

  if (!header || !menu || !hamburger) return;

  const closeMenu = () => {
    header.classList.remove("menu-open");
    menu.classList.remove("active");
    hamburger.setAttribute("aria-expanded", "false");
    hamburger.setAttribute("aria-label", "Abrir menú");

    if (submenuItem && submenuTrigger) {
      submenuItem.classList.remove("sub-open");
      submenuTrigger.setAttribute("aria-expanded", "false");
    }
  };

  hamburger.addEventListener("click", () => {
    const isOpen = !menu.classList.contains("active");

    menu.classList.toggle("active", isOpen);
    header.classList.toggle("menu-open", isOpen);

    hamburger.setAttribute("aria-expanded", String(isOpen));
    hamburger.setAttribute("aria-label", isOpen ? "Cerrar menú" : "Abrir menú");

    if (!isOpen && submenuItem && submenuTrigger) {
      submenuItem.classList.remove("sub-open");
      submenuTrigger.setAttribute("aria-expanded", "false");
    }
  });

  if (submenuItem && submenuTrigger) {
    submenuTrigger.addEventListener("click", () => {
        if (window.innerWidth > 768) return;

        const isOpen = submenuItem.classList.toggle("sub-open");
        submenuTrigger.setAttribute("aria-expanded", String(isOpen));
    });
  }

  menu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      if (window.innerWidth <= 768) closeMenu();
    });
  });

  document.addEventListener("click", (event) => {
    if (!header.contains(event.target) && menu.classList.contains("active")) {
      closeMenu();
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeMenu();
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth > 768) closeMenu();
  });
});