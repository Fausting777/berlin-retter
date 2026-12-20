document.addEventListener('DOMContentLoaded', () => {
  // 1. :
  const targetID = 'leistungen-sicherheit'; 
  
  const targetBlock = document.getElementById(targetID);
  const handOverlay = document.getElementById('mobile-hand-overlay');
  let handPlayed = false; //

  if (!targetBlock || !handOverlay) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      
      const ratio = entry.intersectionRatio;
      const isMobile = window.innerWidth <= 768;

      
      if (isMobile && ratio >= 0.5 && !handPlayed) {
        
        handPlayed = true; //

        // --- ---
        setTimeout(() => {
            
            // 1. 
            handOverlay.classList.add('play-animation');
            
            // 2. 
            // 
            setTimeout(() => {
              handOverlay.style.display = 'none';
            }, 2500); 

        }, 1000); // <---
        
      }
    });
  }, {
    threshold: 0.5 //
  });

  observer.observe(targetBlock);
});