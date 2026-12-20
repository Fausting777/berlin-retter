document.addEventListener("DOMContentLoaded", function() {
    
    const btnTop = document.querySelector(".back-to-top");
    const btnWa = document.querySelector(".whatsapp-fixed");
    const btnPhone = document.querySelector(".phone-fixed");

    // 1. 
    if (btnTop) {
        btnTop.addEventListener("click", function(e) {
            e.preventDefault();
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }

    // 2. 
    window.addEventListener('scroll', function() {
        const scrolled = window.scrollY > 300;

        if (btnTop) scrolled ? btnTop.classList.add("show") : btnTop.classList.remove("show");
        if (btnWa) scrolled ? btnWa.classList.add("active") : btnWa.classList.remove("active");
        if (btnPhone) scrolled ? btnPhone.classList.add("show") : btnPhone.classList.remove("show");
    });
});