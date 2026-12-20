document.addEventListener('DOMContentLoaded', function() {
    const slider = document.getElementById('waiting-slider');
    const dots = document.querySelectorAll('.dot');

    if (!slider || dots.length === 0) return;

    function updateDots() {
        const scrollLeft = slider.scrollLeft;
        const width = slider.offsetWidth;
        const maxScroll = slider.scrollWidth - width;

        // 
        if (scrollLeft >= maxScroll - 10) {
            setActiveDot(dots.length - 1);
            return;
        }

        //
        // 
        const cardWidth = slider.querySelector('.waiting-card').offsetWidth;
        const gap = 20; //
        
        const index = Math.round(scrollLeft / (cardWidth + gap));
        setActiveDot(index);
    }

    function setActiveDot(index) {
        dots.forEach((dot, i) => {
            if (i === index) {
                dot.classList.add('active');
            } else {
                dot.classList.remove('active');
            }
        });
    }

    slider.addEventListener('scroll', updateDots);

    //
    dots.forEach((dot, index) => {
        dot.addEventListener('click', () => {
            const cardWidth = slider.querySelector('.waiting-card').offsetWidth;
            const gap = 20;
            slider.scrollTo({
                left: index * (cardWidth + gap),
                behavior: 'smooth'
            });
        });
    });

    updateDots(); // 
});