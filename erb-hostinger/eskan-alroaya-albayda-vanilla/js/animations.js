// ========================================
// Animation Controller
// ========================================

class AnimationController {
    constructor() {
        this.observers = new Map();
        this.animatedElements = new Set();
        this.init();
    }

    init() {
        this.setupIntersectionObserver();
        this.setupScrollAnimations();
        this.setupParallaxEffects();
        this.setupCountUpAnimations();
    }

    // ========================================
    // Intersection Observer for Scroll Animations
    // ========================================

    setupIntersectionObserver() {
        const options = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };

        this.intersectionObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    this.triggerAnimation(entry.target);
                }
            });
        }, options);

        // Observe elements with animation classes
        const animatedElements = $$('.animate-fade-in, .animate-slide-in-right, .animate-slide-in-left, .animate-scale-in, .scroll-fade-up, .scroll-slide-right, .scroll-slide-left, .scroll-scale-up');
        animatedElements.forEach(el => {
            this.intersectionObserver.observe(el);
        });
    }

    triggerAnimation(element) {
        if (this.animatedElements.has(element)) return;
        
        this.animatedElements.add(element);
        
        // Add stagger delay if element has stagger class
        const staggerMatch = element.className.match(/stagger-(\d+)/);
        const delay = staggerMatch ? parseInt(staggerMatch[1]) * 100 : 0;
        
        setTimeout(() => {
            if (element.classList.contains('scroll-fade-up')) {
                element.classList.add('in-view');
            } else if (element.classList.contains('scroll-slide-right')) {
                element.classList.add('in-view');
            } else if (element.classList.contains('scroll-slide-left')) {
                element.classList.add('in-view');
            } else if (element.classList.contains('scroll-scale-up')) {
                element.classList.add('in-view');
            } else {
                // Trigger other animations
                element.style.opacity = '1';
                element.style.transform = 'translateY(0) translateX(0) scale(1)';
            }
        }, delay);
    }

    // ========================================
    // Scroll-based Animations
    // ========================================

    setupScrollAnimations() {
        const handleScroll = throttle(() => {
            this.updateProgressBar();
            this.updateParallaxElements();
            this.updateScrollRevealElements();
        }, 16);

        window.addEventListener('scroll', handleScroll);
    }

    updateProgressBar() {
        const progressBar = $('#progressBar');
        if (!progressBar) return;

        const scrollTop = window.pageYOffset;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const scrollPercent = (scrollTop / docHeight) * 100;
        
        progressBar.style.width = scrollPercent + '%';
    }

    updateScrollRevealElements() {
        const elements = $$('.scroll-reveal');
        elements.forEach(element => {
            if (isElementInViewport(element, 0.2)) {
                element.classList.add('revealed');
            }
        });
    }

    // ========================================
    // Parallax Effects
    // ========================================

    setupParallaxEffects() {
        this.parallaxElements = $$('.parallax, .hero-background, .floating-accent');
        
        if (this.parallaxElements.length === 0) return;

        const handleMouseMove = throttle((e) => {
            this.updateParallaxElements(e);
        }, 16);

        window.addEventListener('mousemove', handleMouseMove);
    }

    updateParallaxElements(mouseEvent = null) {
        const scrollY = window.pageYOffset;
        
        this.parallaxElements.forEach(element => {
            const speed = element.dataset.speed || 0.5;
            const yPos = -(scrollY * speed);
            
            if (mouseEvent && element.classList.contains('hero-background')) {
                const mouseX = (mouseEvent.clientX / window.innerWidth - 0.5) * 20;
                const mouseY = (mouseEvent.clientY / window.innerHeight - 0.5) * 20;
                element.style.transform = `translate(${mouseX}px, ${mouseY + yPos}px) scale(1.1)`;
            } else if (element.classList.contains('floating-accent')) {
                const mouseX = mouseEvent ? (mouseEvent.clientX / window.innerWidth - 0.5) * 10 : 0;
                const mouseY = mouseEvent ? (mouseEvent.clientY / window.innerHeight - 0.5) * 10 : 0;
                element.style.transform = `translate(${mouseX}px, ${mouseY}px)`;
            } else {
                element.style.transform = `translateY(${yPos}px)`;
            }
        });
    }

    // ========================================
    // Count Up Animations
    // ========================================

    setupCountUpAnimations() {
        const countElements = $$('.stat-number[data-target]');
        
        if (countElements.length === 0) return;

        const countObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    this.animateCountUp(entry.target);
                    countObserver.unobserve(entry.target);
                }
            });
        }, { threshold: 0.5 });

        countElements.forEach(el => countObserver.observe(el));
    }

    animateCountUp(element) {
        const target = parseFloat(element.dataset.target);
        const duration = 2000;
        const startTime = performance.now();

        const animate = (currentTime) => {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            
            // Easing function
            const easeOutQuart = 1 - Math.pow(1 - progress, 4);
            const current = Math.floor(target * easeOutQuart);
            
            element.textContent = current + (target % 1 !== 0 ? '.' + Math.floor((target * easeOutQuart) % 1 * 10) : '');
            
            if (progress < 1) {
                requestAnimationFrame(animate);
            } else {
                element.textContent = target + (target % 1 !== 0 ? '.' + Math.floor((target % 1) * 10) : '');
            }
        };

        requestAnimationFrame(animate);
    }

    // ========================================
    // Custom Cursor Effect
    // ========================================

    setupCustomCursor() {
        if (isTouchDevice()) return;

        const cursor = createElement('div', 'custom-cursor');
        const cursorDot = createElement('div', 'custom-cursor-dot');
        document.body.appendChild(cursor);
        document.body.appendChild(cursorDot);

        let mouseX = 0, mouseY = 0;
        let cursorX = 0, cursorY = 0;

        const updateCursor = () => {
            const diffX = mouseX - cursorX;
            const diffY = mouseY - cursorY;
            
            cursorX += diffX * 0.1;
            cursorY += diffY * 0.1;
            
            cursor.style.left = cursorX + 'px';
            cursor.style.top = cursorY + 'px';
            cursorDot.style.left = mouseX + 'px';
            cursorDot.style.top = mouseY + 'px';
            
            requestAnimationFrame(updateCursor);
        };

        document.addEventListener('mousemove', (e) => {
            mouseX = e.clientX;
            mouseY = e.clientY;
        });

        // Hide cursor on hover over interactive elements
        const interactiveElements = $$('a, button, input, select, textarea, [role="button"]');
        interactiveElements.forEach(el => {
            el.addEventListener('mouseenter', () => {
                cursor.style.transform = 'scale(1.5)';
                cursorDot.style.transform = 'scale(0.5)';
            });
            el.addEventListener('mouseleave', () => {
                cursor.style.transform = 'scale(1)';
                cursorDot.style.transform = 'scale(1)';
            });
        });

        updateCursor();
    }

    // ========================================
    // Loading Animations
    // ========================================

    showLoading(element, type = 'pulse') {
        if (!element) return;

        const loadingClass = `loading-${type}`;
        element.classList.add(loadingClass);
        element.style.pointerEvents = 'none';
    }

    hideLoading(element) {
        if (!element) return;

        const loadingClasses = ['loading-pulse', 'loading-spinner', 'loading-dot'];
        loadingClasses.forEach(cls => element.classList.remove(cls));
        element.style.pointerEvents = 'auto';
    }

    // ========================================
    // Page Transition Effects
    // ========================================

    setupPageTransitions() {
        document.body.classList.add('page-transition');
        
        // Add transition classes to elements
        const elementsToAnimate = $$('.hero-title, .hero-description, .hero-buttons, .search-container');
        elementsToAnimate.forEach((el, index) => {
            el.style.opacity = '0';
            el.style.transform = 'translateY(30px)';
            
            setTimeout(() => {
                el.style.transition = 'all 0.6s ease';
                el.style.opacity = '1';
                el.style.transform = 'translateY(0)';
            }, index * 100);
        });
    }

    // ========================================
    // Hover Effects
    // ========================================

    setupHoverEffects() {
        // Card hover effects
        const cards = $$('.property-card, .service-card, .luxury-card');
        cards.forEach(card => {
            card.addEventListener('mouseenter', () => {
                card.style.transform = 'translateY(-8px)';
                card.style.boxShadow = '0 20px 40px rgba(0, 0, 0, 0.15)';
            });
            
            card.addEventListener('mouseleave', () => {
                card.style.transform = 'translateY(0)';
                card.style.boxShadow = '';
            });
        });

        // Button ripple effect
        const buttons = $$('.btn');
        buttons.forEach(button => {
            button.addEventListener('click', (e) => {
                this.createRippleEffect(e, button);
            });
        });
    }

    createRippleEffect(event, element) {
        const ripple = createElement('span', 'ripple-effect');
        const rect = element.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        const x = event.clientX - rect.left - size / 2;
        const y = event.clientY - rect.top - size / 2;
        
        ripple.style.width = ripple.style.height = size + 'px';
        ripple.style.left = x + 'px';
        ripple.style.top = y + 'px';
        
        element.appendChild(ripple);
        
        setTimeout(() => {
            ripple.remove();
        }, 600);
    }

    // ========================================
    // Cleanup
    // ========================================

    destroy() {
        if (this.intersectionObserver) {
            this.intersectionObserver.disconnect();
        }
        
        this.observers.forEach(observer => observer.disconnect());
        this.observers.clear();
        this.animatedElements.clear();
    }
}

// ========================================
// Animation Utilities
// ========================================

function addStaggerAnimation(elements, animationClass, delay = 100) {
    elements.forEach((element, index) => {
        element.classList.add(animationClass);
        element.style.animationDelay = `${index * delay}ms`;
    });
}

function createParticleEffect(container, particleCount = 20) {
    for (let i = 0; i < particleCount; i++) {
        const particle = createElement('div', 'particle');
        particle.style.left = Math.random() * 100 + '%';
        particle.style.animationDelay = Math.random() * 2 + 's';
        container.appendChild(particle);
    }
}

function createShimmerEffect(element) {
    const shimmer = createElement('div', 'shimmer-effect');
    element.style.position = 'relative';
    element.style.overflow = 'hidden';
    element.appendChild(shimmer);
    
    setTimeout(() => {
        shimmer.remove();
    }, 1000);
}

// ========================================
// Initialize Animations
// ========================================

let animationController;

function initAnimations() {
    animationController = new AnimationController();
    
    // Setup additional effects
    animationController.setupCustomCursor();
    animationController.setupPageTransitions();
    animationController.setupHoverEffects();
    
    // Initialize lazy loading
    lazyLoadImages();
}

// ========================================
// Export for use in other modules
// ========================================

if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        AnimationController,
        addStaggerAnimation,
        createParticleEffect,
        createShimmerEffect,
        initAnimations
    };
}
