// ========================================
// Property Manager Controller
// ========================================

class PropertyManager {
    constructor() {
        this.isMenuOpen = false;
        this.properties = [...properties]; // Copy of original data
        this.filteredProperties = [...properties];
        this.currentProperty = null;
        this.isEditMode = false;
        this.features = [];
        
        this.init();
    }

    init() {
        this.setupEventListeners();
        this.setupScrollEffects();
        this.loadProperties();
    }

    loadProperties() {
        this.renderProperties();
        this.updateEmptyState();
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

        // Action buttons
        const addPropertyBtn = $('#addPropertyBtn');
        const addFirstPropertyBtn = $('#addFirstPropertyBtn');
        const exportDataBtn = $('#exportDataBtn');
        
        if (addPropertyBtn) {
            addPropertyBtn.addEventListener('click', () => this.openAddModal());
        }
        
        if (addFirstPropertyBtn) {
            addFirstPropertyBtn.addEventListener('click', () => this.openAddModal());
        }
        
        if (exportDataBtn) {
            exportDataBtn.addEventListener('click', () => this.exportData());
        }

        // Search and filter
        const searchInput = $('#searchInput');
        const statusFilter = $('#statusFilter');
        
        if (searchInput) {
            searchInput.addEventListener('input', (e) => this.handleSearch(e.target.value));
        }
        
        if (statusFilter) {
            statusFilter.addEventListener('change', (e) => this.handleFilter(e.target.value));
        }

        // Modal controls
        const closeModalBtn = $('#closeModalBtn');
        const cancelBtn = $('#cancelBtn');
        const propertyModal = $('#propertyModal');
        const confirmModal = $('#confirmModal');
        
        if (closeModalBtn) {
            closeModalBtn.addEventListener('click', () => this.closeModal());
        }
        
        if (cancelBtn) {
            cancelBtn.addEventListener('click', () => this.closeModal());
        }
        
        if (propertyModal) {
            propertyModal.addEventListener('click', (e) => {
                if (e.target === propertyModal) {
                    this.closeModal();
                }
            });
        }

        // Form submission
        const propertyForm = $('#propertyForm');
        if (propertyForm) {
            propertyForm.addEventListener('submit', (e) => this.handleFormSubmit(e));
        }

        // Features management
        const addFeatureBtn = $('#addFeatureBtn');
        const featureInput = $('#featureInput');
        
        if (addFeatureBtn) {
            addFeatureBtn.addEventListener('click', () => this.addFeature());
        }
        
        if (featureInput) {
            featureInput.addEventListener('keypress', (e) => {
                if (e.key === 'Enter') {
                    e.preventDefault();
                    this.addFeature();
                }
            });
        }

        // Confirmation modal
        const confirmCancelBtn = $('#confirmCancelBtn');
        const confirmDeleteBtn = $('#confirmDeleteBtn');
        
        if (confirmCancelBtn) {
            confirmCancelBtn.addEventListener('click', () => this.closeConfirmModal());
        }
        
        if (confirmDeleteBtn) {
            confirmDeleteBtn.addEventListener('click', () => this.confirmDelete());
        }
    }

    handleSearch(searchTerm) {
        this.filterProperties(searchTerm, $('#statusFilter').value);
    }

    handleFilter(status) {
        this.filterProperties($('#searchInput').value, status);
    }

    filterProperties(searchTerm = '', status = 'all') {
        this.filteredProperties = this.properties.filter(property => {
            const matchesSearch = property.title.includes(searchTerm) || 
                                 property.location.includes(searchTerm) ||
                                 property.neighborhood.includes(searchTerm);
            const matchesStatus = status === 'all' || property.status === status;
            return matchesSearch && matchesStatus;
        });
        
        this.renderProperties();
        this.updateEmptyState();
    }

    renderProperties() {
        const propertiesGrid = $('#propertiesGrid');
        if (!propertiesGrid) return;

        propertiesGrid.innerHTML = '';
        
        this.filteredProperties.forEach(property => {
            const propertyCard = this.createPropertyCard(property);
            propertiesGrid.appendChild(propertyCard);
        });
    }

    createPropertyCard(property) {
        const card = createElement('div', 'property-manager-card');
        
        const statusColors = {
            'للبيع': 'status-sale',
            'للإيجار': 'status-rent',
            'مباع': 'status-sold'
        };
        
        const statusClass = statusColors[property.status] || 'status-sold';
        
        card.innerHTML = `
            <div class="property-card-image">
                <img src="${property.mainImage}" alt="${property.title}" class="property-image">
                <div class="property-badges">
                    <span class="status-badge ${statusClass}">${property.status}</span>
                    ${property.featured ? '<span class="featured-badge">مميز</span>' : ''}
                </div>
            </div>
            
            <div class="property-card-content">
                <div class="property-header">
                    <h3 class="property-title">${property.title}</h3>
                    <span class="property-id">#${property.id}</span>
                </div>
                
                <div class="property-details">
                    <div class="property-location">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                            <path d="M21 10C21 17 12 23 12 23S3 17 3 10C3 7.61305 3.94821 5.32387 5.63604 3.63604C7.32387 1.94821 9.61305 1 12 1C14.3869 1 16.6761 1.94821 18.364 3.63604C20.0518 5.32387 21 7.61305 21 10Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                            <circle cx="12" cy="10" r="3" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                        </svg>
                        <span>${property.neighborhood}، ${property.location}</span>
                    </div>
                    
                    <div class="property-stats">
                        <div class="stat">
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                                <path d="M3 9L12 2L21 9V20C21 20.5304 20.7893 21.0391 20.4142 21.4142C20.0391 21.7893 19.5304 22 19 22H5C4.46957 22 3.96086 21.7893 3.58579 21.4142C3.21071 21.0391 3 20.5304 3 20V9Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                                <path d="M9 22V12H15V22" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                            </svg>
                            <span>${property.rooms} غرف</span>
                        </div>
                        <div class="stat">
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                                <path d="M3 12H21M3 6H21M3 18H21" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                            </svg>
                            <span>${property.bathrooms} حمام</span>
                        </div>
                        <div class="stat">
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                                <rect x="3" y="3" width="18" height="18" rx="2" ry="2" stroke="currentColor" stroke-width="2"/>
                                <path d="M9 9H15V15H9V9Z" stroke="currentColor" stroke-width="2"/>
                            </svg>
                            <span>${property.area}</span>
                        </div>
                    </div>
                    
                    <div class="property-price">${property.price}</div>
                </div>
                
                <div class="property-actions">
                    <a href="property-details.html?id=${property.id}" class="action-btn view-btn" title="عرض">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                            <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" stroke="currentColor" stroke-width="2"/>
                            <circle cx="12" cy="12" r="3" stroke="currentColor" stroke-width="2"/>
                        </svg>
                    </a>
                    <button class="action-btn edit-btn" title="تعديل" onclick="propertyManager.editProperty(${property.id})">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                            <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                            <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                        </svg>
                    </button>
                    <button class="action-btn delete-btn" title="حذف" onclick="propertyManager.deleteProperty(${property.id})">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                            <path d="M3 6h18M19 6v14c0 1.105-.895 2-2 2H7c-1.105 0-2-.895-2-2V6M8 6V4c0-1.105.895-2 2-2h4c1.105 0 2 .895 2 2v2" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                        </svg>
                    </button>
                </div>
            </div>
        `;
        
        return card;
    }

    openAddModal() {
        this.isEditMode = false;
        this.currentProperty = null;
        this.features = [];
        this.resetForm();
        this.updateModalTitle('إضافة عقار جديد');
        this.showModal();
    }

    editProperty(propertyId) {
        const property = this.properties.find(p => p.id === propertyId);
        if (!property) return;

        this.isEditMode = true;
        this.currentProperty = property;
        this.features = [...(property.features || [])];
        this.populateForm(property);
        this.updateModalTitle('تعديل العقار');
        this.showModal();
    }

    populateForm(property) {
        // Basic info
        $('#propertyId').value = property.id;
        $('#propertyTitle').value = property.title;
        $('#propertyType').value = property.type;
        $('#propertyStatus').value = property.status;
        
        // Location & price
        $('#propertyLocation').value = property.location;
        $('#propertyNeighborhood').value = property.neighborhood;
        $('#propertyPrice').value = property.price;
        $('#propertyPriceValue').value = property.priceValue || 0;
        
        // Property details
        $('#propertyArea').value = property.area;
        $('#propertyRooms').value = property.rooms;
        $('#propertyBathrooms').value = property.bathrooms;
        $('#propertyDescription').value = property.description;
        
        // Additional details
        $('#propertyYearBuilt').value = property.yearBuilt || '';
        $('#propertyParking').value = property.parking || '';
        $('#propertyFloor').value = property.floor || '';
        $('#propertyView').value = property.view || '';
        $('#propertyFurnished').checked = property.furnished || false;
        $('#propertyFeatured').checked = property.featured || false;
        
        // Images
        $('#propertyMainImage').value = property.mainImage || '';
        $('#propertyImages').value = (property.images || []).join(', ');
        
        // Features
        this.renderFeatures();
    }

    resetForm() {
        const form = $('#propertyForm');
        if (form) {
            form.reset();
        }
        this.features = [];
        this.renderFeatures();
    }

    addFeature() {
        const featureInput = $('#featureInput');
        const feature = featureInput.value.trim();
        
        if (feature && !this.features.includes(feature)) {
            this.features.push(feature);
            featureInput.value = '';
            this.renderFeatures();
        }
    }

    removeFeature(index) {
        this.features.splice(index, 1);
        this.renderFeatures();
    }

    renderFeatures() {
        const featuresList = $('#featuresList');
        if (!featuresList) return;

        featuresList.innerHTML = '';
        
        this.features.forEach((feature, index) => {
            const featureItem = createElement('div', 'feature-item');
            featureItem.innerHTML = `
                <span class="feature-text">${feature}</span>
                <button type="button" class="remove-feature-btn" onclick="propertyManager.removeFeature(${index})">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                        <path d="M18 6L6 18M6 6l12 12" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                    </svg>
                </button>
            `;
            featuresList.appendChild(featureItem);
        });
    }

    handleFormSubmit(e) {
        e.preventDefault();
        
        const formData = new FormData(e.target);
        const propertyData = this.collectFormData(formData);
        
        if (this.isEditMode) {
            this.updateProperty(propertyData);
        } else {
            this.addProperty(propertyData);
        }
    }

    collectFormData(formData) {
        const images = formData.get('images') ? 
            formData.get('images').split(',').map(img => img.trim()).filter(img => img) : [];
        
        return {
            id: parseInt(formData.get('id')),
            title: formData.get('title'),
            type: formData.get('type'),
            status: formData.get('status'),
            location: formData.get('location'),
            neighborhood: formData.get('neighborhood'),
            price: formData.get('price'),
            priceValue: parseInt(formData.get('priceValue')) || 0,
            area: formData.get('area'),
            rooms: parseInt(formData.get('rooms')),
            bathrooms: parseInt(formData.get('bathrooms')),
            description: formData.get('description'),
            yearBuilt: formData.get('yearBuilt') ? parseInt(formData.get('yearBuilt')) : undefined,
            parking: formData.get('parking') ? parseInt(formData.get('parking')) : undefined,
            floor: formData.get('floor') ? parseInt(formData.get('floor')) : undefined,
            view: formData.get('view') || undefined,
            furnished: formData.get('furnished') === 'on',
            featured: formData.get('featured') === 'on',
            mainImage: formData.get('mainImage'),
            images: images.length > 0 ? images : [formData.get('mainImage')],
            features: this.features
        };
    }

    addProperty(propertyData) {
        // Check if ID already exists
        if (this.properties.find(p => p.id === propertyData.id)) {
            this.showNotification('رقم العقار موجود بالفعل!', 'error');
            return;
        }

        this.properties.push(propertyData);
        this.filterProperties();
        this.closeModal();
        this.showNotification('تم إضافة العقار بنجاح!', 'success');
        this.saveToLocalStorage();
    }

    updateProperty(propertyData) {
        const index = this.properties.findIndex(p => p.id === propertyData.id);
        if (index !== -1) {
            this.properties[index] = propertyData;
            this.filterProperties();
            this.closeModal();
            this.showNotification('تم تحديث العقار بنجاح!', 'success');
            this.saveToLocalStorage();
        }
    }

    deleteProperty(propertyId) {
        const property = this.properties.find(p => p.id === propertyId);
        if (!property) return;

        this.currentProperty = property;
        this.showConfirmModal(`هل أنت متأكد من حذف "${property.title}"؟`);
    }

    confirmDelete() {
        if (this.currentProperty) {
            this.properties = this.properties.filter(p => p.id !== this.currentProperty.id);
            this.filterProperties();
            this.closeConfirmModal();
            this.showNotification('تم حذف العقار بنجاح!', 'success');
            this.saveToLocalStorage();
        }
    }

    exportData() {
        const dataStr = JSON.stringify(this.properties, null, 2);
        const dataBlob = new Blob([dataStr], {type: 'application/json'});
        const url = URL.createObjectURL(dataBlob);
        
        const link = createElement('a');
        link.href = url;
        link.download = 'properties-data.json';
        link.click();
        
        URL.revokeObjectURL(url);
        this.showNotification('تم تصدير البيانات بنجاح!', 'success');
    }

    saveToLocalStorage() {
        try {
            localStorage.setItem('properties_data', JSON.stringify(this.properties));
        } catch (error) {
            console.error('Error saving to localStorage:', error);
        }
    }

    loadFromLocalStorage() {
        try {
            const saved = localStorage.getItem('properties_data');
            if (saved) {
                this.properties = JSON.parse(saved);
                this.filteredProperties = [...this.properties];
            }
        } catch (error) {
            console.error('Error loading from localStorage:', error);
        }
    }

    updateEmptyState() {
        const emptyState = $('#emptyState');
        const propertiesGrid = $('#propertiesGrid');
        
        if (this.filteredProperties.length === 0) {
            emptyState.style.display = 'block';
            propertiesGrid.style.display = 'none';
        } else {
            emptyState.style.display = 'none';
            propertiesGrid.style.display = 'grid';
        }
    }

    updateModalTitle(title) {
        const modalTitle = $('#modalTitle');
        if (modalTitle) {
            modalTitle.textContent = title;
        }
    }

    showModal() {
        const modal = $('#propertyModal');
        if (modal) {
            modal.style.display = 'flex';
            document.body.style.overflow = 'hidden';
        }
    }

    closeModal() {
        const modal = $('#propertyModal');
        if (modal) {
            modal.style.display = 'none';
            document.body.style.overflow = '';
        }
    }

    showConfirmModal(message) {
        const modal = $('#confirmModal');
        const messageEl = $('#confirmMessage');
        
        if (modal && messageEl) {
            messageEl.textContent = message;
            modal.style.display = 'flex';
            document.body.style.overflow = 'hidden';
        }
    }

    closeConfirmModal() {
        const modal = $('#confirmModal');
        if (modal) {
            modal.style.display = 'none';
            document.body.style.overflow = '';
        }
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
                        type === 'error' ?
                        '<svg width="20" height="20" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="10" stroke="currentColor" stroke-width="2"/><path d="M15 9l-6 6M9 9l6 6" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>' :
                        '<svg width="20" height="20" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="10" stroke="currentColor" stroke-width="2"/><path d="M12 16v-4M12 8h.01" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>'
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
// Initialize Property Manager
// ========================================

let propertyManager;

document.addEventListener('DOMContentLoaded', () => {
    propertyManager = new PropertyManager();
});

// ========================================
// Export for testing or external use
// ========================================

if (typeof module !== 'undefined' && module.exports) {
    module.exports = { PropertyManager };
}
