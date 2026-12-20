document.addEventListener('DOMContentLoaded', function () {
    const elements = document.querySelectorAll('.btn-fly-in-observe');
    if (!elements.length) return;

    elements.forEach(el => {
        let animated = false;

        function checkVisibility() {
            if (animated) return;

            const rect = el.getBoundingClientRect();
            const windowHeight = window.innerHeight || document.documentElement.clientHeight;

            if (rect.top < windowHeight * 0.8) {
                el.classList.add('is-visible');
                animated = true;
                window.removeEventListener('scroll', checkVisibility);
            }
        }

        // IntersectionObserver
        if ('IntersectionObserver' in window) {
            const observer = new IntersectionObserver(entries => {
                entries.forEach(entry => {
                    if (entry.isIntersecting && !animated) {
                        el.classList.add('is-visible');
                        animated = true;
                        observer.disconnect();
                    }
                });
            }, {
                threshold: 0.1,
                rootMargin: '0px 0px -50px 0px'
            });

            observer.observe(el);
        }

        // fallback 
        window.addEventListener('scroll', checkVisibility, { passive: true });
        checkVisibility();
    });
});