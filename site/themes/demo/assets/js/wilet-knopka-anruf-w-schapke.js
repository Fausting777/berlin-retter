document.addEventListener("DOMContentLoaded", () => {
    const wrapper = document.querySelector(".heartbeat-wrapper");
    let userScrolled = false;

    window.addEventListener("scroll", () => {
        userScrolled = true;
    });

    function isInViewport(el) {
        const rect = el.getBoundingClientRect();
        return rect.top >= 0 && rect.bottom <= window.innerHeight;
    }

    setTimeout(() => {
        if (!userScrolled && isInViewport(wrapper)) {
            wrapper.classList.add("animate");
        }
    }, 5000);
});