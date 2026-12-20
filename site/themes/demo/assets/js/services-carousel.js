document.addEventListener("DOMContentLoaded", () => {
  const section = document.querySelector(".retter-services-bg");
  if (!section) return;

  const grid = section.querySelector(".service-grid");
  const dotsWrap = section.querySelector(".services-dots");
  if (!grid || !dotsWrap) return;

  if (!window.matchMedia("(max-width: 768px)").matches) return;
  if (grid.dataset.carouselInit === "1") return;

  const dots = Array.from(dotsWrap.querySelectorAll(".dot"));
  const baseSlides = Array.from(grid.querySelectorAll(".service-card"));
  if (baseSlides.length < 2 || dots.length !== baseSlides.length) return;

  const waitForLayout = () => {
    const w = baseSlides[0].getBoundingClientRect().width;
    if (!w || w < 10) {
      requestAnimationFrame(waitForLayout);
      return;
    }
    initCarousel();
  };

  function initCarousel() {
    if (grid.dataset.carouselInit === "1") return;
    grid.dataset.carouselInit = "1";

    /* ---------- INFINITE CLONES ---------- */
    const firstClone = baseSlides[0].cloneNode(true);
    const lastClone  = baseSlides[baseSlides.length - 1].cloneNode(true);
    grid.insertBefore(lastClone, baseSlides[0]);
    grid.appendChild(firstClone);

    const slides = Array.from(grid.querySelectorAll(".service-card"));
    const slideCount = dots.length;

    let currentIndex = 0;

    /* ---------- HELPERS ---------- */
    const getGap = () => {
      const st = getComputedStyle(grid);
      return parseFloat(st.gap || st.columnGap || 0) || 0;
    };

    const getPadLeft = () => {
      const st = getComputedStyle(grid);
      return parseFloat(st.paddingLeft || 0) || 0;
    };

    const getStep = () => {
      return slides[1].getBoundingClientRect().width + getGap();
    };

    const jumpToIndex = (idx, smooth) => {
      const step = getStep();
      if (!step || step < 10) return;
      grid.scrollTo({
        left: getPadLeft() + step * idx,
        behavior: smooth ? "smooth" : "auto"
      });
    };

    const setActiveDot = (i) => {
      dots.forEach((d, idx) =>
        d.classList.toggle("is-active", idx === i)
      );
    };

    /* ---------- START POSITION ---------- */
    requestAnimationFrame(() =>
      requestAnimationFrame(() => jumpToIndex(1, false))
    );
    setActiveDot(0);

    /* ---------- INFINITE FIX ---------- */
    const fixInfinite = () => {
      const step = getStep();
      const pos = grid.scrollLeft - getPadLeft();
      const max = slides.length - 1;

      if (pos <= step * 0.35) {
        jumpToIndex(max - 1, false);
      } else if (pos >= step * (max - 0.35)) {
        jumpToIndex(1, false);
      }
    };

    /* ---------- ACTIVE DOT FROM SCROLL ---------- */
    const updateActiveFromScroll = () => {
      const step = getStep();
      const index = Math.round(
        (grid.scrollLeft - getPadLeft()) / step
      ) - 1;

      const real = (index + slideCount) % slideCount;
      if (real !== currentIndex) {
        currentIndex = real;
        setActiveDot(real);
      }
    };

    grid.addEventListener("scroll", () => {
      fixInfinite();
      updateActiveFromScroll();
    }, { passive: true });

    /* ---------- DOTS CLICK ---------- */
    dots.forEach((dot, i) => {
      dot.addEventListener("click", () => {
        currentIndex = i;
        setActiveDot(i);       // 
        jumpToIndex(i + 1, true);
      });
    });

    /* ---------- RESIZE ---------- */
    window.addEventListener("resize", () => {
      requestAnimationFrame(() => jumpToIndex(currentIndex + 1, false));
    }, { passive: true });
  }

  waitForLayout();
});