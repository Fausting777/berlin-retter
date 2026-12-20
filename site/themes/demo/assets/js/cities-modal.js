document.addEventListener("DOMContentLoaded", () => {
  const modal = {
    overlay: document.getElementById("modal-overlay"),
    text: document.getElementById("modal-text")
  };
  const citiesBox = document.querySelector(".retter-cities-box");

  if (!modal.overlay || !citiesBox) return;

  // 1. 
  citiesBox.addEventListener("click", (e) => {
    const btn = e.target.closest(".city-btn");
    if (!btn) return;

    const city = btn.dataset.city;
    const info = window.cityExplanations?.[city];
    if (!info) return;

    modal.text.innerHTML = `
        <div style="display:grid; gap:10px;">
          <div style="font-size:1.2rem;font-weight:800;color:#fff;">${city}</div>
          <div style="color:#cbd5e1;">⏱️ Wartezeit: <strong>${info.eta}</strong></div>
          <div style="color:#cbd5e1;">${info.text}</div>
        </div>`;
    modal.overlay.classList.add("active");
  });

  // 2. 
  modal.overlay.addEventListener("click", (e) => {
    if (e.target.closest(".modal-close") || e.target === modal.overlay) {
      modal.overlay.classList.remove("active");
    }
  });

  // 3.
  const obs = new IntersectionObserver((entries) => {
    if (entries[0].isIntersecting) {
      citiesBox.classList.add("is-visible");
      obs.disconnect(); // 
    }
  }, { threshold: 0.1 }); // 

  obs.observe(citiesBox);
});