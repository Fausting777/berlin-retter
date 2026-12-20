document.addEventListener("DOMContentLoaded", () => {

  document.querySelectorAll(".image-text-slider").forEach(slider => {

    const slides = slider.querySelectorAll(".slide");
    const texts  = slider.querySelectorAll(".text-block");
    const prev   = slider.querySelector(".nav.prev");
    const next   = slider.querySelector(".nav.next");

    if (!slides.length || !texts.length) return;

    let index = 0;

    function show(i) {
      slides.forEach(s => s.classList.remove("active"));
      texts.forEach(t => t.classList.remove("active"));

      slides[i].classList.add("active");
      texts[i].classList.add("active");
    }

    prev.addEventListener("click", () => {
      index = (index - 1 + slides.length) % slides.length;
      show(index);
    });

    next.addEventListener("click", () => {
      index = (index + 1) % slides.length;
      show(index);
    });

  });

});