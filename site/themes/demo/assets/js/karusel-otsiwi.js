(function() {
    const wrapper = document.getElementById('js-reviews-container');
    const dots = document.querySelectorAll('#js-dots-nav .dot-item');
    let timer = null;
    let isVisible = false;

    if (!wrapper || dots.length === 0) return;

    const getCardWidth = () =>
        wrapper.querySelector('.review-card').offsetWidth + 15;

    // 
    const updateActiveDot = () => {
        const index = Math.round(wrapper.scrollLeft / getCardWidth());
        dots.forEach((dot, i) => dot.classList.toggle('active', i === index));
    };

    // 
    const startScroll = () => {
        if (window.innerWidth > 768 || timer || !isVisible) return;

        timer = setInterval(() => {
            const isEnd =
                wrapper.scrollLeft >=
                wrapper.scrollWidth - wrapper.clientWidth - 10;

            if (isEnd) {
                wrapper.scrollTo({ left: 0, behavior: 'smooth' });
            } else {
                wrapper.scrollBy({ left: getCardWidth(), behavior: 'smooth' });
            }
        }, 4000);
    };

    // 
    const stopScroll = () => {
        clearInterval(timer);
        timer = null;
    };

    //
    wrapper.addEventListener('scroll', updateActiveDot);
    wrapper.addEventListener('touchstart', stopScroll);
    wrapper.addEventListener('touchend', startScroll);

    dots.forEach((dot, i) => {
        dot.addEventListener('click', () => {
            stopScroll();
            wrapper.scrollTo({
                left: i * getCardWidth(),
                behavior: 'smooth'
            });
            startScroll();
        });
    });

    // 🧠 IntersectionObserver — 50%
    const observer = new IntersectionObserver(
        ([entry]) => {
            isVisible = entry.intersectionRatio >= 0.5;
            isVisible ? startScroll() : stopScroll();
        },
        { threshold: 0.5 }
    );

    observer.observe(wrapper);
})();