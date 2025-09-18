// SCRIPT SIMPLE QUI MARCHE
document.addEventListener('DOMContentLoaded', function() {
    const cards = document.querySelectorAll('.carousel-card');
    const section = document.querySelector('.process-section');
    let currentIndex = 0;
    let isActive = false;
    let scrollCount = 0;
    let isTransitioning = false;
    
    function updateCards() {
        cards.forEach((card, index) => {
            card.classList.remove('active', 'left', 'right');
            
            if (index === currentIndex) {
                card.classList.add('active');
            } else if (index === (currentIndex - 1 + cards.length) % cards.length) {
                card.classList.add('left');
            } else if (index === (currentIndex + 1) % cards.length) {
                card.classList.add('right');
            }
        });
    }
    
    function handleScroll(e) {
        if (!isActive || isTransitioning) return;
        
        e.preventDefault();
        isTransitioning = true;
        
        setTimeout(() => {
            isTransitioning = false;
        }, 900);
        
        if (e.deltaY > 0) { // Scroll bas
            if (scrollCount < 4) {
                scrollCount++;
                if (scrollCount <= 3) {
                    currentIndex = (currentIndex + 1) % cards.length;
                    updateCards();
                }
                if (scrollCount >= 4) {
                    isActive = false;
                    section.classList.remove('fixed');
                    window.removeEventListener('wheel', handleScroll, { passive: false });
                }
            }
        } else if (e.deltaY < 0) { // Scroll haut
            if (scrollCount > 0) {
                scrollCount--;
                if (scrollCount <= 3 && scrollCount > 0) {
                    currentIndex = (currentIndex - 1 + cards.length) % cards.length;
                    updateCards();
                }
            } else {
                isActive = false;
                section.classList.remove('fixed');
                window.removeEventListener('wheel', handleScroll, { passive: false });
            }
        }
    }
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !isActive) {
                isActive = true;
                scrollCount = 0;
                currentIndex = 0;
                section.classList.add('fixed');
                updateCards();
                window.addEventListener('wheel', handleScroll, { passive: false });
            } else if (!entry.isIntersecting && isActive) {
                isActive = false;
                section.classList.remove('fixed');
                window.removeEventListener('wheel', handleScroll, { passive: false });
            }
        });
    }, { threshold: 0.3 });
    
    if (section) {
        observer.observe(section);
    }
    
    updateCards();
});

