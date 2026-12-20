document.addEventListener("DOMContentLoaded", () => {
  const modal = {
    overlay: document.getElementById("modal-overlay"),
    text: document.getElementById("modal-text"),
    close: document.querySelector(".modal-close")
  };

  if (!modal.overlay || !modal.text) return;

  document.body.addEventListener("click", (e) => {
    const target = e.target.closest(".dotted-underline");
    if (!target) return;

    // 1) 
    const key = target.dataset.key?.trim();

    // 2)
    const fallbackTerm = target.innerText.replace(/\s+/g, " ").trim();

    const term = key || fallbackTerm;

    const info = window.modalExplanations?.[term] || "Keine Info verfügbar.";

    modal.text.innerHTML = info;
    modal.overlay.classList.add("active");
  });

  const close = () => modal.overlay.classList.remove("active");

  modal.close?.addEventListener("click", close);
  modal.overlay.addEventListener("click", (e) => {
    if (e.target === modal.overlay) close();
  });

  window.addEventListener(
    "scroll",
    () => {
      if (modal.overlay.classList.contains("active")) close();
    },
    { passive: true }
  );
});