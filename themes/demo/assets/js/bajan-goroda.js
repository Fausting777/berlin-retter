document.addEventListener('DOMContentLoaded', () => {
  const container = document.getElementById('cityListContainer');
  const btn = document.getElementById('cityToggleBtn');
  
  // 
  // 
  // 
  const collapsedHeight = '215px'; 

  if(btn && container) {
    btn.addEventListener('click', () => {
      const isOpen = container.classList.contains('is-open');

      if (isOpen) {
        // 
        container.style.maxHeight = container.scrollHeight + 'px';
        setTimeout(() => {
          container.style.maxHeight = collapsedHeight;
          container.classList.remove('is-open');
          btn.classList.remove('active');
        }, 10);
      } else {
        //
        container.classList.add('is-open');
        btn.classList.add('active');
        container.style.maxHeight = container.scrollHeight + 'px';
      }
    });
  }
});