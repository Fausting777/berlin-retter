document.addEventListener('DOMContentLoaded', () => {
    const list = document.getElementById('pricingList');
    const trigger = document.getElementById('accordionTrigger');
    const block = document.getElementById('pricingBlock');
    
    // Выбираем строки таблицы (tr) вместо элементов списка (li)
    const items = list?.querySelectorAll('.pricing-row');

    if (!list || !trigger || !items || !items.length) return;

    // Сколько строк показывать в закрытом состоянии
    const itemsToShow = 3;

    /**
     * Функция расчета высоты для первых N строк
     * Добавляем немного запаса (2-3px) для корректного отображения границ в Safari
     */
    const getCollapsedHeight = () => {
        let h = 0;
        for (let i = 0; i < Math.min(itemsToShow, items.length); i++) {
            h += items[i].offsetHeight;
        }
        return h > 0 ? h + 2 : 0; 
    };

    // Устанавливаем начальную высоту (скрытое состояние)
    const initAccordion = () => {
        const collapsedH = getCollapsedHeight();
        if (collapsedH > 2) {
            list.style.maxHeight = collapsedH + 'px';
        }
    };

    // Запускаем инициализацию
    initAccordion();

    // Обработка клика
    trigger.onclick = (e) => {
        e.preventDefault();
        const isOpen = block.classList.toggle('is-open');
        
        if (isOpen) {

            list.style.maxHeight = (list.scrollHeight + 10) + 'px';
        } else {
    
            list.style.maxHeight = getCollapsedHeight() + 'px';
            
           
            const yOffset = -100;
            const y = block.getBoundingClientRect().top + window.pageYOffset + yOffset;
            window.scrollTo({ top: y, behavior: 'smooth' });
        }
    };

    window.addEventListener('resize', () => {
        if (block.classList.contains('is-open')) {
            list.style.maxHeight = (list.scrollHeight + 10) + 'px';
        } else {
            list.style.maxHeight = getCollapsedHeight() + 'px';
        }
    }, { passive: true });


    const observer = new IntersectionObserver((entries) => {
        if (entries[0].isIntersecting) {
            trigger.classList.add('animate-attention');
            observer.disconnect(); 
        }
    }, { threshold: 0.5 });

    observer.observe(trigger);


    window.addEventListener('load', initAccordion);
});