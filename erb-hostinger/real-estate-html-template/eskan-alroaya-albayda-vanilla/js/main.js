// ========================================
// Main Application Controller
// ========================================

class App {
    constructor() {
        this.currentPage = 'home';
        this.isMenuOpen = false;
        this.isScrolled = false;
        this.searchType = 'شراء';
        this.propertyType = '';
        this.neighborhood = '';
        
        this.init();
    }

    init() {
        this.setupEventListeners();
        this.setupNavigation();
        this.setupSearch();
        this.setupContactForm();
        this.setupScrollEffects();
        this.loadProperties();
        this.setupLazyLoading();
        this.setupAccessibility();
        
        // Initialize animations
        if (typeof initAnimations === 'function') {
            initAnimations();
        }
    }

    // ========================================
    // Event Listeners
    // ========================================

    setupEventListeners() {
        // Window events
        window.addEventListener('scroll', throttle(() => this.handleScroll(), 16));
        window.addEventListener('resize', debounce(() => this.handleResize(), 250));
        window.addEventListener('load', () => this.handleLoad());
        
        // Mobile menu
        const mobileMenuBtn = $('.mobile-menu-btn');
        const mobileMenu = $('.mobile-menu');
        
        if (mobileMenuBtn && mobileMenu) {
            mobileMenuBtn.addEventListener('click', () => this.toggleMobileMenu());
        }
        
        // Close mobile menu when clicking outside
        document.addEventListener('click', (e) => {
            if (this.isMenuOpen && !mobileMenu.contains(e.target) && !mobileMenuBtn.contains(e.target)) {
                this.closeMobileMenu();
            }
        });
        
        // Scroll to top button
        const scrollTopBtn = $('#scrollTopBtn');
        if (scrollTopBtn) {
            scrollTopBtn.addEventListener('click', () => this.scrollToTop());
        }
        
        // Smooth scroll for navigation links
        const navLinks = $$('a[href^="#"]');
        navLinks.forEach(link => {
            link.addEventListener('click', (e) => this.handleNavClick(e));
        });
    }

    // ========================================
    // Navigation
    // ========================================

    setupNavigation() {
        const header = $('#header');
        const navLinks = $$('.nav-link');
        
        // Update active nav link based on scroll position
        const sections = $$('section[id]');
        
        const updateActiveNav = () => {
            const scrollPos = window.pageYOffset + 100;
            
            sections.forEach(section => {
                const sectionTop = section.offsetTop;
                const sectionHeight = section.offsetHeight;
                const sectionId = section.getAttribute('id');
                
                if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
                    navLinks.forEach(link => {
                        link.classList.remove('active');
                        if (link.getAttribute('href') === `#${sectionId}`) {
                            link.classList.add('active');
                        }
                    });
                }
            });
        };
        
        window.addEventListener('scroll', throttle(updateActiveNav, 100));
    }

    handleNavClick(e) {
        e.preventDefault();
        const targetId = e.target.getAttribute('href').substring(1);
        const targetElement = $(`#${targetId}`);
        
        if (targetElement) {
            smoothScrollTo(targetElement);
            this.closeMobileMenu();
        }
    }

    // ========================================
    // Mobile Menu
    // ========================================

    toggleMobileMenu() {
        const mobileMenuBtn = $('.mobile-menu-btn');
        const mobileMenu = $('.mobile-menu');
        
        this.isMenuOpen = !this.isMenuOpen;
        
        if (this.isMenuOpen) {
            mobileMenuBtn.classList.add('active');
            mobileMenu.classList.add('active');
            document.body.style.overflow = 'hidden';
        } else {
            this.closeMobileMenu();
        }
    }

    closeMobileMenu() {
        const mobileMenuBtn = $('.mobile-menu-btn');
        const mobileMenu = $('.mobile-menu');
        
        this.isMenuOpen = false;
        mobileMenuBtn.classList.remove('active');
        mobileMenu.classList.remove('active');
        document.body.style.overflow = '';
    }

    // ========================================
    // Search Functionality
    // ========================================

    setupSearch() {
        const searchTabs = $$('.search-tab');
        const searchBtn = $('.search-btn');
        const propertyTypeSelect = $('#propertyType');
        const neighborhoodSelect = $('#neighborhood');
        
        // Search type tabs
        searchTabs.forEach(tab => {
            tab.addEventListener('click', () => {
                searchTabs.forEach(t => t.classList.remove('active'));
                tab.classList.add('active');
                this.searchType = tab.dataset.type;
            });
        });
        
        // Property type and neighborhood selects
        if (propertyTypeSelect) {
            propertyTypeSelect.addEventListener('change', (e) => {
                this.propertyType = e.target.value;
            });
        }
        
        if (neighborhoodSelect) {
            neighborhoodSelect.addEventListener('change', (e) => {
                this.neighborhood = e.target.value;
            });
        }
        
        // Search button
        if (searchBtn) {
            searchBtn.addEventListener('click', () => this.performSearch());
        }
    }

    performSearch() {
        // Filter properties based on search criteria
        let filteredProperties = properties;
        
        if (this.propertyType) {
            filteredProperties = filteredProperties.filter(p => p.type === this.propertyType);
        }
        
        if (this.neighborhood) {
            filteredProperties = filteredProperties.filter(p => p.neighborhood === this.neighborhood);
        }
        
        if (this.searchType === 'للإيجار') {
            filteredProperties = filteredProperties.filter(p => p.status === 'للإيجار');
        } else {
            filteredProperties = filteredProperties.filter(p => p.status === 'للبيع');
        }
        
        // Update properties display
        this.displayProperties(filteredProperties);
        
        // Scroll to properties section
        const propertiesSection = $('#properties');
        if (propertiesSection) {
            smoothScrollTo(propertiesSection);
        }
    }

    // ========================================
    // Properties Management
    // ========================================

    loadProperties() {
        const featuredProperties = getFeaturedProperties();
        this.displayProperties(featuredProperties);
    }

    displayProperties(propertiesToShow) {
        const propertiesGrid = $('#propertiesGrid');
        if (!propertiesGrid) return;
        
        propertiesGrid.innerHTML = '';
        
        propertiesToShow.forEach((property, index) => {
            const propertyCard = this.createPropertyCard(property, index);
            propertiesGrid.appendChild(propertyCard);
        });
    }

    createPropertyCard(property, index) {
        const card = createElement('div', 'property-card luxury-card');
        card.style.animationDelay = `${index * 100}ms`;
        
        const badgeColors = {
            'مميز': 'bg-secondary',
            'جديد': 'bg-blue-500',
            'حصري': 'bg-purple-500',
            'فاخر': 'bg-amber-500',
            'إطلالة بحرية': 'bg-cyan-500',
            'بنتهاوس': 'bg-rose-500'
        };
        
        const badgeClass = badgeColors[property.badge] || 'bg-secondary';
        
        card.innerHTML = `
            <div class="property-image image-zoom">
                <img src="${property.mainImage}" alt="${property.title}" class="property-img" loading="lazy">
                <div class="property-badge ${badgeClass}">${property.badge || 'مميز'}</div>
                <div class="property-price">${property.price}</div>
            </div>
            <div class="property-content">
                <h3 class="property-title">${property.title}</h3>
                <div class="property-location">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                        <path d="M21 10C21 17 12 23 12 23S3 17 3 10C3 7.61305 3.94821 5.32387 5.63604 3.63604C7.32387 1.94821 9.61305 1 12 1C14.3869 1 16.6761 1.94821 18.364 3.63604C20.0518 5.32387 21 7.61305 21 10Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                        <circle cx="12" cy="10" r="3" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                    </svg>
                    <span>${property.location} - ${property.neighborhood}</span>
                </div>
                <div class="property-features">
                    <div class="property-feature">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                            <path d="M3 9L12 2L21 9V20C21 20.5304 20.7893 21.0391 20.4142 21.4142C20.0391 21.7893 19.5304 22 19 22H5C4.46957 22 3.96086 21.7893 3.58579 21.4142C3.21071 21.0391 3 20.5304 3 20V9Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                            <path d="M9 22V12H15V22" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                        </svg>
                        <span>${property.rooms}</span>
                    </div>
                    <div class="property-feature">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                            <path d="M3 12H21M3 6H21M3 18H21" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                        </svg>
                        <span>${property.bathrooms}</span>
                    </div>
                    <div class="property-feature">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                            <rect x="3" y="3" width="18" height="18" rx="2" ry="2" stroke="currentColor" stroke-width="2"/>
                            <path d="M9 9H15V15H9V9Z" stroke="currentColor" stroke-width="2"/>
                        </svg>
                        <span>${property.area}</span>
                    </div>
                </div>
            </div>
        `;
        
        // Add click handler for property details
        card.addEventListener('click', () => {
            this.showPropertyDetails(property);
        });
        
        return card;
    }

    showPropertyDetails(property) {
        // Create modal or navigate to details page
        console.log('Showing details for property:', property.title);
        // You can implement a modal or redirect to a details page here
    }

    // ========================================
    // Contact Form
    // ========================================

    setupContactForm() {
        const contactForm = $('#contactForm');
        if (!contactForm) return;
        
        contactForm.addEventListener('submit', (e) => this.handleContactForm(e));
        
        // Form validation
        const inputs = contactForm.querySelectorAll('input, select, textarea');
        inputs.forEach(input => {
            input.addEventListener('blur', () => this.validateField(input));
            input.addEventListener('input', () => this.clearFieldError(input));
        });
    }

    handleContactForm(e) {
        e.preventDefault();
        
        const formData = serializeForm(e.target);
        const isValid = this.validateForm(e.target);
        
        if (!isValid) {
            this.showNotification('يرجى تصحيح الأخطاء في النموذج', 'error');
            return;
        }
        
        // Show loading state
        const submitBtn = e.target.querySelector('.form-submit');
        const originalText = submitBtn.textContent;
        submitBtn.textContent = 'جاري الإرسال...';
        submitBtn.disabled = true;
        
        // Simulate form submission
        setTimeout(() => {
            this.showNotification('تم إرسال رسالتك بنجاح! سنتواصل معك قريباً.', 'success');
            clearForm(e.target);
            submitBtn.textContent = originalText;
            submitBtn.disabled = false;
        }, 2000);
    }

    validateForm(form) {
        const inputs = form.querySelectorAll('input[required], select[required], textarea[required]');
        let isValid = true;
        
        inputs.forEach(input => {
            if (!this.validateField(input)) {
                isValid = false;
            }
        });
        
        return isValid;
    }

    validateField(field) {
        const value = field.value.trim();
        const fieldName = field.getAttribute('name');
        let isValid = true;
        let errorMessage = '';
        
        // Clear previous errors
        this.clearFieldError(field);
        
        // Required field validation
        if (field.hasAttribute('required') && !value) {
            errorMessage = 'هذا الحقل مطلوب';
            isValid = false;
        }
        
        // Email validation
        if (fieldName === 'email' && value && !validateEmail(value)) {
            errorMessage = 'يرجى إدخال بريد إلكتروني صحيح';
            isValid = false;
        }
        
        // Phone validation
        if (fieldName === 'phone' && value && !validatePhone(value)) {
            errorMessage = 'يرجى إدخال رقم هاتف صحيح';
            isValid = false;
        }
        
        if (!isValid) {
            this.showFieldError(field, errorMessage);
        }
        
        return isValid;
    }

    showFieldError(field, message) {
        field.classList.add('error');
        
        const errorElement = createElement('div', 'field-error', message);
        field.parentNode.appendChild(errorElement);
    }

    clearFieldError(field) {
        field.classList.remove('error');
        const errorElement = field.parentNode.querySelector('.field-error');
        if (errorElement) {
            errorElement.remove();
        }
    }

    // ========================================
    // Scroll Effects
    // ========================================

    setupScrollEffects() {
        this.handleScroll();
    }

    handleScroll() {
        const scrollY = window.pageYOffset;
        const header = $('#header');
        const scrollTopBtn = $('#scrollTopBtn');
        
        // Header scroll effect
        if (scrollY > 50) {
            if (!this.isScrolled) {
                this.isScrolled = true;
                header.classList.add('scrolled');
            }
        } else {
            if (this.isScrolled) {
                this.isScrolled = false;
                header.classList.remove('scrolled');
            }
        }
        
        // Scroll to top button
        if (scrollTopBtn) {
            if (scrollY > 300) {
                scrollTopBtn.classList.add('visible');
            } else {
                scrollTopBtn.classList.remove('visible');
            }
        }
    }

    scrollToTop() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    }

    // ========================================
    // Lazy Loading
    // ========================================

    setupLazyLoading() {
        lazyLoadImages();
    }

    // ========================================
    // Accessibility
    // ========================================

    setupAccessibility() {
        // Skip to main content link
        const skipLink = createElement('a', 'skip-link', 'انتقل إلى المحتوى الرئيسي');
        skipLink.href = '#main';
        skipLink.style.cssText = `
            position: absolute;
            top: -40px;
            left: 6px;
            background: #000;
            color: #fff;
            padding: 8px;
            text-decoration: none;
            z-index: 1000;
            transition: top 0.3s;
        `;
        
        skipLink.addEventListener('focus', () => {
            skipLink.style.top = '6px';
        });
        
        skipLink.addEventListener('blur', () => {
            skipLink.style.top = '-40px';
        });
        
        document.body.insertBefore(skipLink, document.body.firstChild);
        
        // Keyboard navigation
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && this.isMenuOpen) {
                this.closeMobileMenu();
            }
        });
    }

    // ========================================
    // Event Handlers
    // ========================================

    handleResize() {
        // Close mobile menu on desktop
        if (window.innerWidth > 1024 && this.isMenuOpen) {
            this.closeMobileMenu();
        }
    }

    handleLoad() {
        // Add loaded class to body
        document.body.classList.add('loaded');
        
        // Initialize any animations that need to run after load
        this.initializeOnLoad();
    }

    initializeOnLoad() {
        // Trigger initial animations
        const animatedElements = $$('.animate-fade-in, .animate-slide-in-right, .animate-slide-in-left, .animate-scale-in');
        animatedElements.forEach((el, index) => {
            setTimeout(() => {
                el.style.opacity = '1';
                el.style.transform = 'translateY(0) translateX(0) scale(1)';
            }, index * 100);
        });
    }

    // ========================================
    // Notifications
    // ========================================

    showNotification(message, type = 'info') {
        const notification = createElement('div', `notification notification-${type}`, message);
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: ${type === 'success' ? '#10b981' : type === 'error' ? '#ef4444' : '#3b82f6'};
            color: white;
            padding: 1rem 1.5rem;
            border-radius: 0.5rem;
            box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1);
            z-index: 10000;
            transform: translateX(100%);
            transition: transform 0.3s ease;
        `;
        
        document.body.appendChild(notification);
        
        // Animate in
        setTimeout(() => {
            notification.style.transform = 'translateX(0)';
        }, 100);
        
        // Auto remove
        setTimeout(() => {
            notification.style.transform = 'translateX(100%)';
            setTimeout(() => {
                if (notification.parentNode) {
                    notification.parentNode.removeChild(notification);
                }
            }, 300);
        }, 5000);
    }

    // ========================================
    // Cleanup
    // ========================================

    destroy() {
        // Remove event listeners and clean up
        window.removeEventListener('scroll', this.handleScroll);
        window.removeEventListener('resize', this.handleResize);
        window.removeEventListener('load', this.handleLoad);
        
        // Clean up animations
        if (animationController) {
            animationController.destroy();
        }
    }
}

// ========================================
// Initialize Application
// ========================================

let app;

document.addEventListener('DOMContentLoaded', () => {
    app = new App();
});

// ========================================
// Service Worker Registration (Optional)
// ========================================

if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('/sw.js')
            .then(registration => {
                console.log('SW registered: ', registration);
            })
            .catch(registrationError => {
                console.log('SW registration failed: ', registrationError);
            });
    });
}

// ========================================
// Export for testing or external use
// ========================================

if (typeof module !== 'undefined' && module.exports) {
    module.exports = { App };
}
