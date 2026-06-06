// ========================================
// Property Details Page Controller
// ========================================

class PropertyDetailsPage {
    constructor() {
        this.isMenuOpen = false;
        this.currentImageIndex = 0;
        this.isLiked = false;
        this.property = null;
        
        this.init();
    }

    init() {
        this.loadProperty();
        this.setupEventListeners();
        this.setupScrollEffects();
    }

    loadProperty() {
        // Get property ID from URL
        const urlParams = new URLSearchParams(window.location.search);
        const propertyId = parseInt(urlParams.get('id'));
        
        if (!propertyId) {
            this.showPropertyNotFound();
            return;
        }

        // Find property in data
        this.property = properties.find(p => p.id === propertyId);
        
        if (!this.property) {
            this.showPropertyNotFound();
            return;
        }

        this.displayProperty();
    }

    showPropertyNotFound() {
        const propertyNotFound = $('#propertyNotFound');
        const propertyDetails = $('#propertyDetails');
        
        if (propertyNotFound) {
            propertyNotFound.style.display = 'block';
        }
        if (propertyDetails) {
            propertyDetails.style.display = 'none';
        }
    }

    displayProperty() {
        if (!this.property) return;

        // Update page title
        document.title = `${this.property.title} - إسكان الرؤيا البيضاء`;

        // Display main image
        const mainImage = $('#mainImage');
        if (mainImage) {
            mainImage.src = this.property.mainImage;
            mainImage.alt = this.property.title;
        }

        // Display property info
        this.updatePropertyInfo();
        
        // Setup image gallery
        this.setupImageGallery();
        
        // Display features
        this.displayFeatures();
        
        // Display additional details
        this.displayAdditionalDetails();
    }

    updatePropertyInfo() {
        // Title and location
        const title = $('#propertyTitle');
        const location = $('#propertyLocation');
        const price = $('#propertyPrice');
        
        if (title) title.textContent = this.property.title;
        if (location) location.textContent = `${this.property.neighborhood}، ${this.property.location}`;
        if (price) price.textContent = this.property.price;

        // Stats
        const type = $('#propertyType');
        const area = $('#propertyArea');
        const rooms = $('#propertyRooms');
        const bathrooms = $('#propertyBathrooms');
        
        if (type) type.textContent = this.property.type;
        if (area) area.textContent = this.property.area;
        if (rooms) rooms.textContent = this.property.rooms;
        if (bathrooms) bathrooms.textContent = this.property.bathrooms;

        // Description
        const description = $('#propertyDescription');
        if (description) description.textContent = this.property.description;

        // Status badge
        this.updateStatusBadge();
    }

    updateStatusBadge() {
        const statusBadge = $('#statusBadge');
        if (!statusBadge) return;

        const statusColors = {
            'للبيع': 'bg-secondary',
            'للإيجار': 'bg-blue-500',
            'مباع': 'bg-gray-500'
        };
        
        const statusClass = statusColors[this.property.status] || 'bg-secondary';
        
        statusBadge.innerHTML = `
            <span class="status-badge-text ${statusClass}">${this.property.status}</span>
            ${this.property.featured ? '<span class="featured-badge bg-red-500">مميز</span>' : ''}
        `;
    }

    setupImageGallery() {
        if (!this.property.images || this.property.images.length <= 1) return;

        const thumbnailGallery = $('#thumbnailGallery');
        const prevBtn = $('#prevImage');
        const nextBtn = $('#nextImage');
        const imageCounter = $('#imageCounter');
        const currentIndex = $('#currentImageIndex');
        const totalImages = $('#totalImages');
        const thumbnailsContainer = $('.thumbnails-container');

        // Show gallery controls
        thumbnailGallery.style.display = 'block';
        prevBtn.style.display = 'block';
        nextBtn.style.display = 'block';
        imageCounter.style.display = 'block';

        // Update counters
        if (totalImages) totalImages.textContent = this.property.images.length;
        this.updateImageCounter();

        // Create thumbnails
        if (thumbnailsContainer) {
            thumbnailsContainer.innerHTML = '';
            this.property.images.forEach((image, index) => {
                const thumbnail = createElement('button', 'thumbnail');
                thumbnail.innerHTML = `<img src="${image}" alt="${this.property.title} - ${index + 1}" class="thumbnail-img">`;
                thumbnail.addEventListener('click', () => this.setCurrentImage(index));
                if (index === this.currentImageIndex) {
                    thumbnail.classList.add('active');
                }
                thumbnailsContainer.appendChild(thumbnail);
            });
        }

        // Event listeners
        if (prevBtn) {
            prevBtn.addEventListener('click', () => this.previousImage());
        }
        if (nextBtn) {
            nextBtn.addEventListener('click', () => this.nextImage());
        }
    }

    setCurrentImage(index) {
        this.currentImageIndex = index;
        const mainImage = $('#mainImage');
        if (mainImage) {
            mainImage.src = this.property.images[index];
        }
        this.updateImageCounter();
        this.updateThumbnails();
    }

    nextImage() {
        this.currentImageIndex = (this.currentImageIndex + 1) % this.property.images.length;
        this.setCurrentImage(this.currentImageIndex);
    }

    previousImage() {
        this.currentImageIndex = this.currentImageIndex === 0 ? this.property.images.length - 1 : this.currentImageIndex - 1;
        this.setCurrentImage(this.currentImageIndex);
    }

    updateImageCounter() {
        const currentIndex = $('#currentImageIndex');
        if (currentIndex) {
            currentIndex.textContent = this.currentImageIndex + 1;
        }
    }

    updateThumbnails() {
        const thumbnails = $$('.thumbnail');
        thumbnails.forEach((thumbnail, index) => {
            if (index === this.currentImageIndex) {
                thumbnail.classList.add('active');
            } else {
                thumbnail.classList.remove('active');
            }
        });
    }

    displayFeatures() {
        const featuresList = $('#featuresList');
        if (!featuresList || !this.property.features) return;

        featuresList.innerHTML = '';
        this.property.features.forEach(feature => {
            const featureItem = createElement('div', 'feature-item');
            featureItem.innerHTML = `
                <div class="feature-icon">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                        <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                        <path d="M22 4L12 14.01l-3-3" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                    </svg>
                </div>
                <span class="feature-text">${feature}</span>
            `;
            featuresList.appendChild(featureItem);
        });
    }

    displayAdditionalDetails() {
        const additionalDetails = $('#additionalDetails');
        const additionalDetailsList = $('#additionalDetailsList');
        
        if (!additionalDetails || !additionalDetailsList) return;

        const hasAdditionalDetails = this.property.yearBuilt || 
                                   this.property.parking || 
                                   this.property.floor !== undefined || 
                                   this.property.furnished !== undefined || 
                                   this.property.view;

        if (!hasAdditionalDetails) return;

        additionalDetails.style.display = 'block';
        additionalDetailsList.innerHTML = '';

        const details = [];

        if (this.property.yearBuilt) {
            details.push({
                icon: 'calendar',
                label: 'سنة البناء',
                value: this.property.yearBuilt
            });
        }

        if (this.property.parking) {
            details.push({
                icon: 'car',
                label: 'مواقف السيارات',
                value: this.property.parking
            });
        }

        if (this.property.floor !== undefined) {
            details.push({
                icon: 'home',
                label: 'الطابق',
                value: this.property.floor
            });
        }

        if (this.property.furnished !== undefined) {
            details.push({
                icon: 'home',
                label: 'الأثاث',
                value: this.property.furnished ? 'مفروش' : 'غير مفروش'
            });
        }

        if (this.property.view) {
            details.push({
                icon: 'eye',
                label: 'الإطلالة',
                value: this.property.view
            });
        }

        details.forEach(detail => {
            const detailItem = createElement('div', 'detail-item');
            detailItem.innerHTML = `
                <div class="detail-icon">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                        ${this.getIconSvg(detail.icon)}
                    </svg>
                </div>
                <div class="detail-content">
                    <div class="detail-label">${detail.label}</div>
                    <div class="detail-value">${detail.value}</div>
                </div>
            `;
            additionalDetailsList.appendChild(detailItem);
        });
    }

    getIconSvg(iconType) {
        const icons = {
            calendar: '<rect x="3" y="4" width="18" height="18" rx="2" ry="2" stroke="currentColor" stroke-width="2"/><line x1="16" y1="2" x2="16" y2="6" stroke="currentColor" stroke-width="2"/><line x1="8" y1="2" x2="8" y2="6" stroke="currentColor" stroke-width="2"/><line x1="3" y1="10" x2="21" y2="10" stroke="currentColor" stroke-width="2"/>',
            car: '<path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9L18.4 9.3c-.2-.6-.8-1-1.4-1H7c-.6 0-1.2.4-1.4 1L4.5 11.1C3.7 11.3 3 12.1 3 13v3c0 .6.4 1 1 1h2" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><circle cx="7" cy="17" r="2" stroke="currentColor" stroke-width="2"/><circle cx="17" cy="17" r="2" stroke="currentColor" stroke-width="2"/><path d="M5 17h14" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
            home: '<path d="M3 9L12 2L21 9V20C21 20.5304 20.7893 21.0391 20.4142 21.4142C20.0391 21.7893 19.5304 22 19 22H5C4.46957 22 3.96086 21.7893 3.58579 21.4142C3.21071 21.0391 3 20.5304 3 20V9Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><path d="M9 22V12H15V22" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
            eye: '<path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" stroke="currentColor" stroke-width="2"/><circle cx="12" cy="12" r="3" stroke="currentColor" stroke-width="2"/>'
        };
        return icons[iconType] || icons.home;
    }

    setupEventListeners() {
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

        // Like button
        const likeBtn = $('#likeBtn');
        if (likeBtn) {
            likeBtn.addEventListener('click', () => this.toggleLike());
        }

        // Share button
        const shareBtn = $('#shareBtn');
        if (shareBtn) {
            shareBtn.addEventListener('click', () => this.handleShare());
        }

        // Inquiry form
        const inquiryForm = $('#inquiryForm');
        if (inquiryForm) {
            inquiryForm.addEventListener('submit', (e) => this.handleInquirySubmit(e));
        }
    }

    toggleLike() {
        this.isLiked = !this.isLiked;
        const likeBtn = $('#likeBtn');
        if (likeBtn) {
            if (this.isLiked) {
                likeBtn.classList.add('liked');
                likeBtn.innerHTML = `
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                        <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" fill="currentColor" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                    </svg>
                `;
            } else {
                likeBtn.classList.remove('liked');
                likeBtn.innerHTML = `
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                        <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                    </svg>
                `;
            }
        }
    }

    handleShare() {
        if (navigator.share) {
            navigator.share({
                title: this.property.title,
                text: this.property.description,
                url: window.location.href,
            });
        } else {
            navigator.clipboard.writeText(window.location.href);
            this.showNotification('تم نسخ الرابط!', 'success');
        }
    }

    handleInquirySubmit(e) {
        e.preventDefault();
        
        const name = $('#inquiryName').value;
        const phone = $('#inquiryPhone').value;
        const email = $('#inquiryEmail').value;
        const message = $('#inquiryMessage').value;

        const whatsappMessage = `مرحباً، أنا ${name}
الهاتف: ${phone}
البريد: ${email}

${message}

العقار: ${this.property.title}
الرابط: ${window.location.href}`;
        
        const whatsappUrl = `https://wa.me/966500000000?text=${encodeURIComponent(whatsappMessage)}`;
        window.open(whatsappUrl, '_blank');
    }

    showNotification(message, type = 'info') {
        // Remove existing notifications
        const existingNotifications = $$('.notification');
        existingNotifications.forEach(notification => notification.remove());

        // Create notification element
        const notification = createElement('div', `notification notification-${type}`);
        notification.innerHTML = `
            <div class="notification-content">
                <div class="notification-icon">
                    ${type === 'success' ? 
                        '<svg width="20" height="20" viewBox="0 0 24 24" fill="none"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><path d="M22 4L12 14.01l-3-3" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>' :
                        '<svg width="20" height="20" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="10" stroke="currentColor" stroke-width="2"/><path d="M15 9l-6 6M9 9l6 6" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>'
                    }
                </div>
                <span class="notification-message">${message}</span>
                <button class="notification-close" onclick="this.parentElement.parentElement.remove()">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                        <path d="M18 6L6 18M6 6l12 12" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                    </svg>
                </button>
            </div>
        `;

        // Add to page
        document.body.appendChild(notification);

        // Animate in
        setTimeout(() => notification.classList.add('show'), 100);

        // Auto remove after 5 seconds
        setTimeout(() => {
            if (notification.parentElement) {
                notification.classList.remove('show');
                setTimeout(() => notification.remove(), 300);
            }
        }, 5000);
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
// Initialize Property Details Page
// ========================================

let propertyDetailsPage;

document.addEventListener('DOMContentLoaded', () => {
    propertyDetailsPage = new PropertyDetailsPage();
});

// ========================================
// Export for testing or external use
// ========================================

if (typeof module !== 'undefined' && module.exports) {
    module.exports = { PropertyDetailsPage };
}
