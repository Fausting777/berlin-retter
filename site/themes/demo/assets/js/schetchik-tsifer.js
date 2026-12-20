document.addEventListener("DOMContentLoaded", () => {
   
    const section = document.querySelector(".stats-bar") || document.getElementById("stats-bar");
    const counters = document.querySelectorAll(".countup");

    
    if (!section || counters.length === 0) return;

   
    const io = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                
                section.classList.add('is-visible');
                section.style.opacity = "1"; // 

                //  
                const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

                //  
                counters.forEach((el, idx) => {
                    const target = parseInt(el.dataset.target || "0", 10);
                    
                    if (prefersReduced) {
                        el.textContent = target;
                        return;
                    }

                    let start = null;
                    // 
                    const duration = 1200 + (idx * 100); 

                    const step = (timestamp) => {
                        if (!start) start = timestamp;
                        const progress = Math.min((timestamp - start) / duration, 1);
                        
                        // 
                        const eased = progress * (2 - progress);
                        
                        // 
                        el.textContent = Math.floor(target * eased);

                        if (progress < 1) {
                            requestAnimationFrame(step);
                        } else {
                            el.textContent = target; // 
                        }
                    };
                    requestAnimationFrame(step);
                });

                // 
                io.unobserve(section);
            }
        });
    }, { 
        threshold: 0.1 //
    });

    // 
    io.observe(section);
});