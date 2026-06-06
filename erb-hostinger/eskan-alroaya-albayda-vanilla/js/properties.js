// ========================================
// Properties Page Controller
// ========================================

class PropertiesPage {
    constructor() {
        this.allProperties = properties;
        this.filteredProperties = [...this.allProperties];
        this.searchTerm = '';
        this.selectedType = 'all';
        this.selectedDistrict = 'all';
        
        this.init();
    }

    init() {
        this.setupEventListeners();
        this.displayProperties(this.filteredProperties);
        this.setupScrollEffects();
    }

    setupEventListeners() {
        // Search input
        const searchInput = $('#searchInput');
        if (searchInput) {
            searchInput.addEventListener('input', debounce((e) => {
                this.searchTerm = e.target.value;
                this.filterProperties();
            }, 300));
        }

        // Type filter
        const typeFilter = $('#typeFilter');
        if (typeFilter) {
            typeFilter.addEventListener('change', (e) => {
                this.selectedType = e.target.value;
                this.filterProperties();
            });
        }

        // District filter
        const districtFilter = $('#districtFilter');
        if (districtFilter) {
            districtFilter.addEventListener('change', (e) => {
                this.selectedDistrict = e.target.value;
                this.filterProperties();
            });
        }

        // Search button
        const searchBtn = $('#searchBtn');
        if (searchBtn) {
            searchBtn.addEventListener('click', () => {
                this.filterProperties();
            });
        }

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

    filterProperties() {
        let filtered = [...this.allProperties];

        // Search filter
        if (this.searchTerm) {
            filtered = filtered.filter(property => 
                property.title.includes(this.searchTerm) ||
                property.location.includes(this.searchTerm) ||
                property.neighborhood.includes(this.searchTerm) ||
                property.description.includes(this.searchTerm)
            );
        }

        // Type filter
        if (this.selectedType !== 'all') {
            filtered = filtered.filter(property => property.type === this.selectedType);
        }

        // District filter
        if (this.selectedDistrict !== 'all') {
            filtered = filtered.filter(property => property.neighborhood === this.selectedDistrict);
        }

        this.filteredProperties = filtered;
        this.displayProperties(filtered);
    }

    displayProperties(propertiesToShow) {
        const propertiesGrid = $('#propertiesGrid');
        const noResults = $('#noResults');
        
        if (!propertiesGrid) return;

        if (propertiesToShow.length === 0) {
            propertiesGrid.style.display = 'none';
            noResults.style.display = 'block';
            return;
        }

        propertiesGrid.style.display = 'grid';
        noResults.style.display = 'none';
        propertiesGrid.innerHTML = '';

        propertiesToShow.forEach((property, index) => {
            const propertyCard = this.createPropertyCard(property, index);
            propertiesGrid.appendChild(propertyCard);
        });
    }

    createPropertyCard(property, index) {
        const card = createElement('div', 'property-card luxury-card');
        card.style.animationDelay = `${index * 0.1}s`;
        
        const statusColors = {
            'للبيع': 'bg-secondary',
            'للإيجار': 'bg-blue-500',
            'مباع': 'bg-gray-500'
        };
        
        const statusClass = statusColors[property.status] || 'bg-secondary';
        
        card.innerHTML = `
            <div class="property-image image-zoom">
                <img src="${property.mainImage}" alt="${property.title}" class="property-img" loading="lazy">
                <div class="property-badge ${statusClass}">${property.status}</div>
                ${property.featured ? '<div class="property-badge bg-red-500" style="left: 1rem;">مميز</div>' : ''}
            </div>
            <div class="property-content">
                <h3 class="property-title">${property.title}</h3>
                <div class="property-location">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                        <path d="M21 10C21 17 12 23 12 23S3 17 3 10C3 7.61305 3.94821 5.32387 5.63604 3.63604C7.32387 1.94821 9.61305 1 12 1C14.3869 1 16.6761 1.94821 18.364 3.63604C20.0518 5.32387 21 7.61305 21 10Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                        <circle cx="12" cy="10" r="3" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                    </svg>
                    <span>${property.neighborhood}، ${property.location}</span>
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
                <div class="property-footer">
                    <div class="property-price">${property.price}</div>
                    <a href="property-details.html?id=${property.id}" class="btn btn-primary btn-sm">التفاصيل</a>
                </div>
            </div>
        `;
        
        return card;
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
    // Navigation
    // ========================================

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
    // Scroll Effects
    // ========================================

    setupScrollEffects() {
        const handleScroll = throttle(() => {
            this.updateProgressBar();
            this.updateHeader();
        }, 16);

        window.addEventListener('scroll', handleScroll);
        this.handleScroll();
    }

    handleScroll() {
        const scrollY = window.pageYOffset;
        const header = $('#header');
        const scrollTopBtn = $('#scrollTopBtn');
        
        // Header scroll effect
        if (scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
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

    updateProgressBar() {
        const progressBar = $('#progressBar');
        if (!progressBar) return;

        const scrollTop = window.pageYOffset;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const scrollPercent = (scrollTop / docHeight) * 100;
        
        progressBar.style.width = scrollPercent + '%';
    }

    updateHeader() {
        const header = $('#header');
        const scrollY = window.pageYOffset;
        
        if (scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    }

    scrollToTop() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    }
}

// ========================================
// Initialize Properties Page
// ========================================

let propertiesPage;

document.addEventListener('DOMContentLoaded', () => {
    propertiesPage = new PropertiesPage();
});

// ========================================
// Export for testing or external use
// ========================================

if (typeof module !== 'undefined' && module.exports) {
    module.exports = { PropertiesPage };
}
