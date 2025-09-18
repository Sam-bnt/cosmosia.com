// Cosmosia Landing Page - JavaScript

document.addEventListener('DOMContentLoaded', function() {
    // Initialize all functionality
    initNavigation();
    initAnimations();
    initSmoothScrolling();
    initVideoPlaceholder();
    initCounters();
    initFormHandling();
    initProcessSectionAnimations();
    initMobileMenu();
    initFourthSectionAnimations();
});

// Navigation functionality
function initNavigation() {
    const navbar = document.querySelector('.navbar');
    const navToggle = document.querySelector('.nav-toggle');
    const navMenu = document.querySelector('.nav-menu');

    // Navbar scroll effect
    window.addEventListener('scroll', function() {
        if (window.scrollY > 100) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // Mobile menu toggle
    if (navToggle) {
        navToggle.addEventListener('click', function() {
            navMenu.classList.toggle('active');
            navToggle.classList.toggle('active');
        });
    }

    // Close mobile menu when clicking on a link
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            navMenu.classList.remove('active');
            navToggle.classList.remove('active');
        });
    });
}

// Smooth scrolling for anchor links
function initSmoothScrolling() {
    const links = document.querySelectorAll('a[href^="#"]');
    
    links.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                const offsetTop = targetSection.offsetTop - 80; // Account for fixed navbar
                
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// Animation on scroll
function initAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-fade-in-up');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Observe elements for animation
    const animatedElements = document.querySelectorAll('.problem-card, .feature-item, .case-study-card, .process-step, .metric-item');
    animatedElements.forEach((el, index) => {
        el.style.animationDelay = `${index * 0.1}s`;
        observer.observe(el);
    });

    // Floating cards animation
    const floatingCards = document.querySelectorAll('.floating-card');
    floatingCards.forEach((card, index) => {
        card.style.animationDelay = `${index * 0.5}s`;
    });

    // Parallax effect for hero background
    initParallaxEffect();
}

// Effet de parallaxe subtil
function initParallaxEffect() {
    const heroBackground = document.querySelector('.hero-background');
    const floatingElements = document.querySelector('.floating-elements');
    
    if (heroBackground && floatingElements) {
        window.addEventListener('scroll', () => {
            const scrolled = window.pageYOffset;
            const rate = scrolled * -0.5;
            
            heroBackground.style.transform = `translateY(${rate}px)`;
            floatingElements.style.transform = `translateY(${rate * 0.3}px)`;
        });
    }
}

// Video placeholder functionality
function initVideoPlaceholder() {
    const videoPlaceholder = document.querySelector('.video-placeholder');
    
    if (videoPlaceholder) {
        videoPlaceholder.addEventListener('click', function() {
            // Create modal for video
            const modal = document.createElement('div');
            modal.className = 'video-modal';
            modal.innerHTML = `
                <div class="video-modal-content">
                    <div class="video-modal-header">
                        <h3>Découvrez notre système en action</h3>
                        <button class="video-modal-close">&times;</button>
                    </div>
                    <div class="video-modal-body">
                        <div class="video-placeholder-content">
                            <i class="fas fa-play-circle"></i>
                            <p>Vidéo de présentation Cosmosia</p>
                            <small>Durée: 3 minutes</small>
                        </div>
                    </div>
                </div>
            `;

            // Add modal styles
            const modalStyles = document.createElement('style');
            modalStyles.textContent = `
                .video-modal {
                    position: fixed;
                    top: 0;
                    left: 0;
                    width: 100%;
                    height: 100%;
                    background: rgba(0, 0, 0, 0.9);
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    z-index: 10000;
                    animation: fadeIn 0.3s ease;
                }
                .video-modal-content {
                    background: #111111;
                    border-radius: 20px;
                    max-width: 600px;
                    width: 90%;
                    max-height: 80vh;
                    overflow: hidden;
                    animation: slideUp 0.3s ease;
                    border: 1px solid #374151;
                }
                .video-modal-header {
                    padding: 20px;
                    border-bottom: 1px solid #374151;
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                }
                .video-modal-header h3 {
                    margin: 0;
                    color: #ffffff;
                }
                .video-modal-close {
                    background: none;
                    border: none;
                    font-size: 24px;
                    cursor: pointer;
                    color: #9ca3af;
                    padding: 0;
                    width: 30px;
                    height: 30px;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    border-radius: 50%;
                    transition: all 0.3s ease;
                }
                .video-modal-close:hover {
                    background: #374151;
                    color: #ffffff;
                }
                .video-modal-body {
                    padding: 40px;
                    text-align: center;
                }
                .video-placeholder-content i {
                    font-size: 4rem;
                    color: #f59e0b;
                    margin-bottom: 20px;
                }
                .video-placeholder-content p {
                    font-size: 1.2rem;
                    color: #ffffff;
                    margin-bottom: 10px;
                }
                .video-placeholder-content small {
                    color: #9ca3af;
                }
                @keyframes fadeIn {
                    from { opacity: 0; }
                    to { opacity: 1; }
                }
                @keyframes slideUp {
                    from { transform: translateY(50px); opacity: 0; }
                    to { transform: translateY(0); opacity: 1; }
                }
            `;

            document.head.appendChild(modalStyles);
            document.body.appendChild(modal);

            // Close modal functionality
            const closeBtn = modal.querySelector('.video-modal-close');
            closeBtn.addEventListener('click', function() {
                document.body.removeChild(modal);
            });

            modal.addEventListener('click', function(e) {
                if (e.target === modal) {
                    document.body.removeChild(modal);
                }
            });
        });
    }
}

// Counter animation for statistics
function initCounters() {
    const counters = document.querySelectorAll('.stat-number, .metric-number, .result-number, .metric-value[data-target], .chart-value[data-target]');
    
    const counterObserver = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const counter = entry.target;
                
                // Pour les métriques avec data-target
                if (counter.hasAttribute('data-target')) {
                    const target = parseInt(counter.getAttribute('data-target'));
                    const prefix = counter.getAttribute('data-prefix') || '';
                    const suffix = counter.getAttribute('data-suffix') || '';
                    
                    // Commencer l'animation immédiatement
                    animateMetricCounter(counter, 0, target, prefix, suffix);
                } else {
                    // Pour les autres compteurs
                    const target = parseInt(counter.textContent.replace(/[^\d]/g, ''));
                    const suffix = counter.textContent.replace(/[\d]/g, '');
                    
                    animateCounter(counter, 0, target, suffix);
                }
                
                counterObserver.unobserve(counter);
            }
        });
    }, { threshold: 0.5 });

    counters.forEach(counter => {
        counterObserver.observe(counter);
    });
}

function animateCounter(element, start, end, suffix) {
    const duration = 2000;
    const startTime = performance.now();
    
    function updateCounter(currentTime) {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);
        
        const current = Math.floor(start + (end - start) * easeOutQuart(progress));
        element.textContent = current + suffix;
        
        if (progress < 1) {
            requestAnimationFrame(updateCounter);
        }
    }
    
    requestAnimationFrame(updateCounter);
}

function easeOutQuart(t) {
    return 1 - Math.pow(1 - t, 4);
}

function animateMetricCounter(element, start, end, prefix, suffix) {
    const duration = 2000; // 2 secondes
    const startTime = performance.now();
    
    function updateCounter(currentTime) {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);
        
        const current = Math.floor(start + (end - start) * easeOutQuart(progress));
        
        // Formatage du nombre avec des points pour les milliers ou en millions
        let formattedNumber;
        if (end >= 1000000) {
            // Pour les millions, afficher en format M
            const millions = (current / 1000000).toFixed(1);
            formattedNumber = millions.replace('.0', '') + 'M';
        } else {
            formattedNumber = current.toLocaleString('fr-FR');
        }
        
        element.textContent = `${prefix}${formattedNumber}${suffix}`;
        
        if (progress < 1) {
            requestAnimationFrame(updateCounter);
        }
    }
    
    requestAnimationFrame(updateCounter);
}

// Form handling for CTA buttons
function initFormHandling() {
    const ctaButtons = document.querySelectorAll('.btn-primary');
    
    ctaButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Create contact form modal
            const modal = document.createElement('div');
            modal.className = 'contact-modal';
            modal.innerHTML = `
                <div class="contact-modal-content">
                    <div class="contact-modal-header">
                        <h3>Remplissez votre agenda</h3>
                        <button class="contact-modal-close">&times;</button>
                    </div>
                    <div class="contact-modal-body">
                        <form class="contact-form">
                            <div class="form-group">
                                <label for="name">Nom complet *</label>
                                <input type="text" id="name" name="name" required>
                            </div>
                            <div class="form-group">
                                <label for="email">Email professionnel *</label>
                                <input type="email" id="email" name="email" required>
                            </div>
                            <div class="form-group">
                                <label for="phone">Téléphone</label>
                                <input type="tel" id="phone" name="phone">
                            </div>
                            <div class="form-group">
                                <label for="company">Entreprise</label>
                                <input type="text" id="company" name="company">
                            </div>
                            <div class="form-group">
                                <label for="message">Message (optionnel)</label>
                                <textarea id="message" name="message" rows="4"></textarea>
                            </div>
                            <button type="submit" class="btn-primary btn-large">
                                <i class="fas fa-calendar-plus"></i>
                                Je veux 15 RDV qualifiés
                            </button>
                        </form>
                    </div>
                </div>
            `;

            // Add modal styles
            const modalStyles = document.createElement('style');
            modalStyles.textContent = `
                .contact-modal {
                    position: fixed;
                    top: 0;
                    left: 0;
                    width: 100%;
                    height: 100%;
                    background: rgba(0, 0, 0, 0.9);
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    z-index: 10000;
                    animation: fadeIn 0.3s ease;
                }
                .contact-modal-content {
                    background: #111111;
                    border-radius: 20px;
                    max-width: 500px;
                    width: 90%;
                    max-height: 90vh;
                    overflow-y: auto;
                    animation: slideUp 0.3s ease;
                    border: 1px solid #374151;
                }
                .contact-modal-header {
                    padding: 20px;
                    border-bottom: 1px solid #374151;
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                }
                .contact-modal-header h3 {
                    margin: 0;
                    color: #ffffff;
                }
                .contact-modal-close {
                    background: none;
                    border: none;
                    font-size: 24px;
                    cursor: pointer;
                    color: #9ca3af;
                    padding: 0;
                    width: 30px;
                    height: 30px;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    border-radius: 50%;
                    transition: all 0.3s ease;
                }
                .contact-modal-close:hover {
                    background: #374151;
                    color: #ffffff;
                }
                .contact-modal-body {
                    padding: 30px;
                }
                .contact-form {
                    display: flex;
                    flex-direction: column;
                    gap: 20px;
                }
                .form-group {
                    display: flex;
                    flex-direction: column;
                    gap: 8px;
                }
                .form-group label {
                    font-weight: 600;
                    color: #ffffff;
                    font-size: 14px;
                }
                .form-group input,
                .form-group textarea {
                    padding: 12px 16px;
                    border: 2px solid #374151;
                    border-radius: 12px;
                    font-size: 16px;
                    transition: all 0.3s ease;
                    font-family: inherit;
                    background: #000000;
                    color: #ffffff;
                }
                .form-group input:focus,
                .form-group textarea:focus {
                    outline: none;
                    border-color: #3b82f6;
                    box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.1);
                }
                .form-group textarea {
                    resize: vertical;
                    min-height: 100px;
                }
            `;

            document.head.appendChild(modalStyles);
            document.body.appendChild(modal);

            // Close modal functionality
            const closeBtn = modal.querySelector('.contact-modal-close');
            closeBtn.addEventListener('click', function() {
                document.body.removeChild(modal);
            });

            modal.addEventListener('click', function(e) {
                if (e.target === modal) {
                    document.body.removeChild(modal);
                }
            });

            // Form submission
            const form = modal.querySelector('.contact-form');
            form.addEventListener('submit', function(e) {
                e.preventDefault();
                
                // Simulate form submission
                const submitBtn = form.querySelector('button[type="submit"]');
                const originalText = submitBtn.innerHTML;
                
                submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Envoi en cours...';
                submitBtn.disabled = true;
                
                setTimeout(() => {
                    // Show success message
                    modal.innerHTML = `
                        <div class="contact-modal-content">
                            <div class="contact-modal-body" style="text-align: center; padding: 60px 30px;">
                                <div style="width: 80px; height: 80px; background: #10b981; border-radius: 50%; display: flex; align-items: center; justify-content: center; margin: 0 auto 30px;">
                                    <i class="fas fa-check" style="color: white; font-size: 2rem;"></i>
                                </div>
                                <h3 style="color: #ffffff; margin-bottom: 20px;">Demande envoyée avec succès !</h3>
                                <p style="color: #9ca3af; margin-bottom: 30px;">Notre équipe vous recontactera dans les 24h pour planifier votre audit gratuit.</p>
                                <button class="btn-primary" onclick="this.closest('.contact-modal').remove()">
                                    Fermer
                                </button>
                            </div>
                        </div>
                    `;
                }, 2000);
            });
        });
    });
}

// Mobile menu functionality
function initMobileMenu() {
    const navToggle = document.querySelector('.nav-toggle');
    const navMenu = document.querySelector('.nav-menu');
    
    if (navToggle && navMenu) {
        // Add mobile menu styles
        const mobileStyles = document.createElement('style');
        mobileStyles.textContent = `
            @media (max-width: 768px) {
                .nav-menu {
                    position: fixed;
                    top: 70px;
                    left: 0;
                    right: 0;
                    background: white;
                    flex-direction: column;
                    padding: 20px;
                    box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
                    transform: translateY(-100%);
                    opacity: 0;
                    visibility: hidden;
                    transition: all 0.3s ease;
                }
                .nav-menu.active {
                    transform: translateY(0);
                    opacity: 1;
                    visibility: visible;
                }
                .nav-toggle.active span:nth-child(1) {
                    transform: rotate(45deg) translate(5px, 5px);
                }
                .nav-toggle.active span:nth-child(2) {
                    opacity: 0;
                }
                .nav-toggle.active span:nth-child(3) {
                    transform: rotate(-45deg) translate(7px, -6px);
                }
            }
        `;
        document.head.appendChild(mobileStyles);
    }
}

// Parallax effect for hero section
function initParallax() {
    window.addEventListener('scroll', function() {
        const scrolled = window.pageYOffset;
        const hero = document.querySelector('.hero');
        const floatingCards = document.querySelectorAll('.floating-card');
        
        if (hero) {
            hero.style.transform = `translateY(${scrolled * 0.5}px)`;
        }
        
        floatingCards.forEach((card, index) => {
            const speed = 0.1 + (index * 0.05);
            card.style.transform = `translateY(${scrolled * speed}px)`;
        });
    });
}

// Initialize parallax
initParallax();

// Add loading animation to elements
function addLoadingAnimation() {
    const elements = document.querySelectorAll('.problem-card, .solution-card, .case-study-card');
    
    elements.forEach((element, index) => {
        element.classList.add('loading');
        
        setTimeout(() => {
            element.classList.add('loaded');
        }, index * 200);
    });
}

// Call loading animation after page load
window.addEventListener('load', function() {
    addLoadingAnimation();
});

// Add hover effects to cards
function addHoverEffects() {
    const cards = document.querySelectorAll('.problem-card, .solution-card, .case-study-card');
    
    cards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px) scale(1.02)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });
}

// Initialize hover effects
addHoverEffects();


// Fourth section animations
function initFourthSectionAnimations() {
    const fourthSection = document.querySelector('.results-section');
    if (!fourthSection) return;

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Délai pour les colonnes et les textes en même temps
                setTimeout(() => {
                    animateColumns();
                    animateTexts();
                }, 500);
                
                // Délai pour le chiffre
                setTimeout(() => {
                    animateChartValue();
                    animateStatCounters();
                }, 1000);
                
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.3 });

    observer.observe(fourthSection);
}

function animateColumns() {
    const bars = document.querySelectorAll('.chart-bar');
    bars.forEach((bar, index) => {
        setTimeout(() => {
            bar.style.animation = 'none';
            bar.offsetHeight; // Force reflow
            bar.style.animation = null;
        }, index * 200);
    });
}

function animateChartValue() {
    const chartValue = document.querySelector('.chart-value');
    if (chartValue && chartValue.hasAttribute('data-target')) {
        const target = parseInt(chartValue.getAttribute('data-target'));
        const suffix = chartValue.getAttribute('data-suffix') || '';
        const prefix = chartValue.getAttribute('data-prefix') || '';
        
        // Démarrer l'animation de compteur
        animateMetricCounter(chartValue, 0, target, prefix, suffix);
    }
}

function animateTexts() {
    const textElements = document.querySelectorAll('.letter-drop');
    
    textElements.forEach((element, index) => {
        // Délai plus court pour les éléments du carré principal
        const delay = element.closest('.case-study-card') ? index * 200 : index * 500;
        
        setTimeout(() => {
            const text = element.getAttribute('data-text');
            element.innerHTML = '';
            
            // Créer les spans pour chaque lettre
            for (let i = 0; i < text.length; i++) {
                const span = document.createElement('span');
                if (text[i] === ' ') {
                    span.className = 'space';
                    span.innerHTML = '&nbsp;';
                } else {
                    span.textContent = text[i];
                }
                span.style.animationDelay = `${i * 0.05}s`;
                element.appendChild(span);
            }
            
            element.classList.add('animate');
        }, delay);
    });
}

function animateStatCounters() {
    const statValues = document.querySelectorAll('.stat-value[data-target]');
    
    statValues.forEach((element, index) => {
        setTimeout(() => {
            const target = parseInt(element.getAttribute('data-target'));
            const prefix = element.getAttribute('data-prefix') || '';
            const suffix = element.getAttribute('data-suffix') || '';
            
            // Démarrer l'animation de compteur
            animateMetricCounter(element, 0, target, prefix, suffix);
        }, index * 200);
    });
}

// Fonction pour déclencher les animations d'une slide spécifique
function triggerSlideAnimations(slideElement) {
    if (!slideElement) return;
    
    // Déclencher immédiatement toutes les animations
    animateColumns();
    animateTexts();
    animateChartValue();
    animateStatCounters();
}

// Fonction pour initialiser les animations de la troisième slide
function initThirdSlideAnimations() {
    // Déclencher immédiatement toutes les animations de la troisième slide
    setTimeout(() => {
        animateColumns();
        animateTexts();
        animateChartValue();
        animateStatCounters();
    }, 100);
}

// Système de slides
let currentSlide = 1;
const totalSlides = 3;

function nextSlide() {
    if (currentSlide < totalSlides) {
        const currentSlideElement = document.querySelector(`.slide[data-slide="${currentSlide}"]`);
        const nextSlideElement = document.querySelector(`.slide[data-slide="${currentSlide + 1}"]`);
        
        if (currentSlideElement && nextSlideElement) {
            // Animation de sortie de la slide actuelle
            currentSlideElement.classList.remove('active');
            currentSlideElement.classList.add('slide-out');
            
            // Animation d'entrée de la nouvelle slide
            nextSlideElement.classList.add('slide-in');
            nextSlideElement.classList.add('active');
            
            // Nettoyer les classes après l'animation
            setTimeout(() => {
                currentSlideElement.classList.remove('slide-out');
                nextSlideElement.classList.remove('slide-in');
            }, 1200);
            
            currentSlide++;
            
            // Déclencher immédiatement les animations pour la nouvelle slide
            setTimeout(() => {
                triggerSlideAnimations(nextSlideElement);
                // Si c'est la troisième slide, déclencher aussi les animations spécifiques
                if (currentSlide === 3) {
                    initThirdSlideAnimations();
                }
            }, 50);
        }
    }
}

function prevSlide() {
    if (currentSlide > 1) {
        const currentSlideElement = document.querySelector(`.slide[data-slide="${currentSlide}"]`);
        const prevSlideElement = document.querySelector(`.slide[data-slide="${currentSlide - 1}"]`);
        
        if (currentSlideElement && prevSlideElement) {
            // Animation de sortie de la slide actuelle vers la droite
            currentSlideElement.classList.remove('active');
            currentSlideElement.classList.add('slide-out-right');
            
            // Animation d'entrée de la slide précédente depuis la gauche
            prevSlideElement.classList.add('slide-in-left');
            prevSlideElement.classList.add('active');
            
            // Nettoyer les classes après l'animation
            setTimeout(() => {
                currentSlideElement.classList.remove('slide-out-right');
                prevSlideElement.classList.remove('slide-in-left');
            }, 1200);
            
            currentSlide--;
            
            // Déclencher immédiatement les animations pour la nouvelle slide
            setTimeout(() => {
                triggerSlideAnimations(prevSlideElement);
            }, 50);
        }
    }
}

// Variables pour la timeline du processus
let processStepsAnimated = false;

// Initialisation des animations de la section processus
function initProcessSectionAnimations() {
    const processSection = document.getElementById('process-section');
    
    if (processSection) {
        // Observer pour détecter quand la section processus est visible
        const processObserver = new IntersectionObserver(function(entries) {
            entries.forEach(entry => {
                if (entry.isIntersecting && !processStepsAnimated) {
                    // La section est visible, animer les étapes
                    animateProcessSteps();
                    processStepsAnimated = true;
                }
            });
        }, { threshold: 0.3 });
        
        processObserver.observe(processSection);
    }
}

// Animation des cartes du processus
function animateProcessSteps() {
    const cards = document.querySelectorAll('.process-card');
    
    cards.forEach((card, index) => {
        setTimeout(() => {
            card.classList.add('animate');
        }, index * 150); // Délai de 150ms entre chaque carte
    });
}






// Aller à une slide spécifique
function goToProcessSlide(targetSlide) {
    if (targetSlide < 1 || targetSlide > totalProcessSlides || targetSlide === currentProcessSlide) {
        return;
    }
    
    const currentSlideElement = document.querySelector(`.process-slide[data-slide="${currentProcessSlide}"]`);
    const targetSlideElement = document.querySelector(`.process-slide[data-slide="${targetSlide}"]`);
    const currentIndicator = document.querySelector(`.indicator[data-slide="${currentProcessSlide}"]`);
    const targetIndicator = document.querySelector(`.indicator[data-slide="${targetSlide}"]`);
    
    if (currentSlideElement && targetSlideElement) {
        // Déterminer la direction de l'animation
        const isNext = targetSlide > currentProcessSlide;
        
        // Animation de sortie de la slide actuelle
        currentSlideElement.classList.remove('active');
        currentSlideElement.classList.add(isNext ? 'slide-out-left' : 'slide-out-right');
        
        // Animation d'entrée de la nouvelle slide
        targetSlideElement.classList.add(isNext ? 'slide-in-right' : 'slide-in-left');
        targetSlideElement.classList.add('active');
        
        // Mettre à jour les indicateurs
        if (currentIndicator) currentIndicator.classList.remove('active');
        if (targetIndicator) targetIndicator.classList.add('active');
        
        // Nettoyer les classes après l'animation
        setTimeout(() => {
            currentSlideElement.classList.remove('slide-out-left', 'slide-out-right');
            targetSlideElement.classList.remove('slide-in-right', 'slide-in-left');
        }, 800);
        
        currentProcessSlide = targetSlide;
        
        // Déclencher les animations spécifiques de la slide
        triggerSlideAnimations(targetSlideElement);
    }
}

// Déclencher les animations spécifiques d'une slide
function triggerSlideAnimations(slideElement) {
    if (!slideElement) return;
    
    const slideNumber = parseInt(slideElement.getAttribute('data-slide'));
    
    // Réinitialiser toutes les animations
    const animations = slideElement.querySelectorAll('.slide-animation *');
    animations.forEach(anim => {
        anim.style.animation = 'none';
        anim.offsetHeight; // Force reflow
        anim.style.animation = null;
    });
    
    // Déclencher les animations spécifiques selon la slide
    switch(slideNumber) {
        case 1:
            // Animation de recherche
            const searchPulse = slideElement.querySelector('.search-pulse');
            const dataPoints = slideElement.querySelectorAll('.data-point');
            if (searchPulse) searchPulse.style.animation = 'searchPulse 2s ease-in-out infinite';
            dataPoints.forEach((point, index) => {
                setTimeout(() => {
                    point.style.animation = 'dataPointPulse 2s ease-in-out infinite';
                }, index * 200);
            });
            break;
            
        case 2:
            // Animation d'engrenages
            const gears = slideElement.querySelectorAll('.gear');
            gears.forEach((gear, index) => {
                setTimeout(() => {
                    gear.style.animation = 'gearRotate 3s linear infinite';
                }, index * 300);
            });
            break;
            
        case 3:
            // Animation de fusée
            const rocketTrail = slideElement.querySelector('.rocket-trail');
            const dots = slideElement.querySelectorAll('.dot');
            if (rocketTrail) rocketTrail.style.animation = 'rocketTrail 2s ease-in-out infinite';
            dots.forEach((dot, index) => {
                setTimeout(() => {
                    dot.style.animation = 'dotDeploy 2s ease-in-out infinite';
                }, index * 200);
            });
            break;
            
        case 4:
            // Animation de graphique
            const chartLine = slideElement.querySelector('.chart-line');
            const chartDots = slideElement.querySelectorAll('.chart-dot');
            if (chartLine) chartLine.style.animation = 'drawChart 3s ease-in-out infinite';
            chartDots.forEach((dot, index) => {
                setTimeout(() => {
                    dot.style.animation = 'dotAppear 3s ease-in-out infinite';
                }, index * 500);
            });
            break;
            
        case 5:
            // Animation de croissance
            const bars = slideElement.querySelectorAll('.bar');
            const particles = slideElement.querySelectorAll('.particle');
            bars.forEach((bar, index) => {
                setTimeout(() => {
                    bar.style.animation = 'barGrow 2s ease-in-out infinite';
                }, index * 200);
            });
            particles.forEach((particle, index) => {
                setTimeout(() => {
                    particle.style.animation = 'particleFloat 3s ease-in-out infinite';
                }, index * 300);
            });
            break;
    }
}
