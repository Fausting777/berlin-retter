document.addEventListener("DOMContentLoaded", () => {
  const elements = document.querySelectorAll(".fadein");

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("animate");
        observer.unobserve(entry.target); // 
      }
    });
  }, { threshold: 0.3 });

  elements.forEach(el => observer.observe(el));
});