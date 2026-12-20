// header-menu.js
(function () {
  "use strict";

  const CFG = {
    desktopBreakpoint: 900,

    // --- DESKTOP dropdown tuning ---
    openDelayMs: 80,     // 0-150 
    closeDelayMs: 1400,  // 1200-2000 — 
    safeRadiusPx: 26,    // 18-40 — 

    // --- MOBILE menu behavior ---
    mobileCloseOnOutsideClick: true,
    lockBodyScrollOnMobileMenu: true
  };

  function qs(sel, root) {
    return (root || document).querySelector(sel);
  }

  function isDesktop() {
    return window.innerWidth > CFG.desktopBreakpoint;
  }

  // =========================
  // MOBILE MENU
  // =========================
  function setMobileMenu(open) {
    const menu = document.getElementById("mobile-menu");
    const btn = document.querySelector(".mobile-toggle");
    if (!menu) return;

    if (open) {
      menu.classList.add("open");
      menu.setAttribute("aria-hidden", "false");
      if (btn) btn.setAttribute("aria-expanded", "true");

      if (CFG.lockBodyScrollOnMobileMenu) {
        document.documentElement.classList.add("menu-open");
        document.body.classList.add("menu-open");
      }
    } else {
      menu.classList.remove("open");
      menu.setAttribute("aria-hidden", "true");
      if (btn) btn.setAttribute("aria-expanded", "false");

      if (CFG.lockBodyScrollOnMobileMenu) {
        document.documentElement.classList.remove("menu-open");
        document.body.classList.remove("menu-open");
      }
    }
  }

  window.toggleMenu = function () {
    const menu = document.getElementById("mobile-menu");
    if (!menu) return;
    setMobileMenu(!menu.classList.contains("open"));
  };

  function initMobileCloseOnOutside() {
    if (!CFG.mobileCloseOnOutsideClick) return;

    document.addEventListener("click", (e) => {
      const menu = document.getElementById("mobile-menu");
      const btn = document.querySelector(".mobile-toggle");
      if (!menu || !btn) return;

      if (!menu.classList.contains("open")) return;

      const clickedInsideMenu = menu.contains(e.target);
      const clickedButton = btn.contains(e.target);

      if (!clickedInsideMenu && !clickedButton) setMobileMenu(false);
    });
  }

  // =========================
  // DESKTOP DROPDOWN
  // =========================
  function initDesktopDropdown() {
    const drop = document.getElementById("navDrop");
    if (!drop) return;

    const link = qs(".nav-drop-link", drop);
    const menu = qs(".nav-drop-menu", drop);
    if (!link || !menu) return;

    let openTimer = null;
    let closeTimer = null;
    let tracking = false;

    function clearTimers() {
      if (openTimer) clearTimeout(openTimer);
      if (closeTimer) clearTimeout(closeTimer);
      openTimer = null;
      closeTimer = null;
    }

    function openNow() {
      clearTimers();
      stopTracking();
      drop.classList.add("is-open");
      link.setAttribute("aria-expanded", "true");
    }

    function closeNow() {
      clearTimers();
      stopTracking();
      drop.classList.remove("is-open");
      link.setAttribute("aria-expanded", "false");
    }

    function openDelayed() {
      if (!isDesktop()) return;
      clearTimers();
      openTimer = setTimeout(openNow, CFG.openDelayMs);
    }

    function closeDelayed() {
      if (!isDesktop()) return;
      clearTimers();
      closeTimer = setTimeout(() => {
        //
        startTracking();
      }, CFG.closeDelayMs);
    }

    // 
    function isFar(e) {
      const r = drop.getBoundingClientRect();
      const pad = CFG.safeRadiusPx;

      const left = r.left - pad;
      const right = r.right + pad;
      const top = r.top - pad;
      const bottom = r.bottom + pad;

      return !(e.clientX >= left && e.clientX <= right && e.clientY >= top && e.clientY <= bottom);
    }

    function trackMouse(e) {
      if (!drop.classList.contains("is-open")) {
        stopTracking();
        return;
      }
      if (isFar(e)) closeNow();
    }

    function startTracking() {
      if (tracking) return;
      tracking = true;
      document.addEventListener("mousemove", trackMouse);
    }

    function stopTracking() {
      if (!tracking) return;
      tracking = false;
      document.removeEventListener("mousemove", trackMouse);
    }

    // hover behavior
    drop.addEventListener("mouseenter", openDelayed);
    drop.addEventListener("mouseleave", closeDelayed);

    // 
    menu.addEventListener("mouseenter", openNow);
    menu.addEventListener("mouseleave", closeDelayed);

    // click behavior 
    link.addEventListener("click", (e) => {
      if (!isDesktop()) return;
      if (!drop.classList.contains("is-open")) {
        e.preventDefault();
        openNow();
      }
    });

    // click outside 
    document.addEventListener("click", (e) => {
      if (!isDesktop()) return;
      if (!drop.contains(e.target)) closeNow();
    });

    // ESC closes
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeNow();
    });

    // 
    window.addEventListener("resize", () => {
      if (!isDesktop()) closeNow();
    }, { passive: true });
  }

  // =========================
  // MOBILE ACCORDION (submenu)
  // =========================
  function initMobileAccordion() {
    const btn = document.querySelector(".acc-btn");
    if (!btn) return;

    const panel = btn.nextElementSibling;
    if (!panel || !panel.classList.contains("acc-panel")) return;

    function setOpen(open) {
      btn.setAttribute("aria-expanded", open ? "true" : "false");
      panel.style.maxHeight = open ? panel.scrollHeight + "px" : null;
      btn.classList.toggle("open", open);
    }

    btn.addEventListener("click", () => {
      const isOpen = btn.classList.contains("open");
      setOpen(!isOpen);
    });

    // 
    window.addEventListener("resize", () => {
      if (btn.classList.contains("open")) {
        panel.style.maxHeight = panel.scrollHeight + "px";
      }
    }, { passive: true });
  }

  // =========================
  // INIT
  // =========================
  document.addEventListener("DOMContentLoaded", function () {
    initDesktopDropdown();
    initMobileAccordion();
    initMobileCloseOnOutside();
  });
})();