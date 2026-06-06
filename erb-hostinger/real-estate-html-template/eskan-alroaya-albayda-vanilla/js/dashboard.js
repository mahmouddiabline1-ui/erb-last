// ========================================
// Dashboard Page Controller
// ========================================

class DashboardPage {
    constructor() {
        this.isMenuOpen = false;
        this.searchTerm = '';
        this.filterStatus = 'all';
        this.filteredProperties = [];
        
        this.init();
    }

    init() {
        this.setupEventListeners();
        this.setupScrollEffects();
        this.loadDashboardData();
    }

    loadDashboardData() {
        this.updateStats();
        this.filterProperties();
        this.renderPropertiesTable();
    }

    updateStats() {
        const totalProperties = $('#totalProperties');
        const forSaleProperties = $('#forSaleProperties');
        const forRentProperties = $('#forRentProperties');
        const featuredProperties = $('#featuredProperties');

        if (totalProperties) {
            totalProperties.textContent = properties.length;
        }

        if (forSaleProperties) {
            const forSale = properties.filter(p => p.status === 'للبيع').length;
            forSaleProperties.textContent = forSale;
        }

        if (forRentProperties) {
            const forRent = properties.filter(p => p.status === 'للإيجار').length;
            forRentProperties.textContent = forRent;
        }

        if (featuredProperties) {
            const featured = properties.filter(p => p.featured).length;
            featuredProperties.textContent = featured;
        }
    }

    filterProperties() {
        this.filteredProperties = properties.filter(property => {
            const matchesSearch = property.title.includes(this.searchTerm) || 
                                 property.location.includes(this.searchTerm) ||
                                 property.neighborhood.includes(this.searchTerm);
            const matchesStatus = this.filterStatus === 'all' || property.status === this.filterStatus;
            return matchesSearch && matchesStatus;
        });
    }

    renderPropertiesTable() {
        const tableBody = $('#propertiesTableBody');
        const noResultsMessage = $('#noResultsMessage');
        
        if (!tableBody) return;

        if (this.filteredProperties.length === 0) {
            tableBody.innerHTML = '';
            if (noResultsMessage) {
                noResultsMessage.style.display = 'block';
            }
            return;
        }

        if (noResultsMessage) {
            noResultsMessage.style.display = 'none';
        }

        tableBody.innerHTML = '';
        this.filteredProperties.forEach(property => {
            const row = this.createPropertyRow(property);
            tableBody.appendChild(row);
        });
    }

    createPropertyRow(property) {
        const row = createElement('tr', 'property-row');
        
        const statusColors = {
            'للبيع': 'status-sale',
            'للإيجار': 'status-rent',
            'مباع': 'status-sold'
        };
        
        const statusClass = statusColors[property.status] || 'status-sold';
        
        row.innerHTML = `
            <td class="property-id">#${property.id}</td>
            <td class="property-image">
                <img src="${property.mainImage}" alt="${property.title}" class="property-thumb">
            </td>
            <td class="property-title-cell">
                <div class="property-title">${property.title}</div>
                ${property.featured ? '<span class="featured-badge">مميز</span>' : ''}
            </td>
            <td class="property-type">${property.type}</td>
            <td class="property-location">${property.neighborhood}</td>
            <td class="property-price">${property.price}</td>
            <td class="property-status">
                <span class="status-badge ${statusClass}">${property.status}</span>
            </td>
            <td class="property-actions">
                <div class="action-buttons">
                    <a href="property-details.html?id=${property.id}" class="action-btn view-btn" title="عرض">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                            <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" stroke="currentColor" stroke-width="2"/>
                            <circle cx="12" cy="12" r="3" stroke="currentColor" stroke-width="2"/>
                        </svg>
                    </a>
                    <button class="action-btn edit-btn" title="تعديل" onclick="dashboardPage.editProperty(${property.id})">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                            <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                            <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                        </svg>
                    </button>
                    <button class="action-btn delete-btn" title="حذف" onclick="dashboardPage.deleteProperty(${property.id})">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                            <path d="M3 6h18M19 6v14c0 1.105-.895 2-2 2H7c-1.105 0-2-.895-2-2V6M8 6V4c0-1.105.895-2 2-2h4c1.105 0 2 .895 2 2v2" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                        </svg>
                    </button>
                </div>
            </td>
        `;
        
        return row;
    }

    editProperty(propertyId) {
        const property = properties.find(p => p.id === propertyId);
        if (!property) return;

        const message = `لتعديل العقار #${propertyId}:

1. افتح الملف: js/data.js
2. ابحث عن id: ${propertyId}
3. عدّل البيانات المطلوبة
4. احفظ الملف وأعد تحميل الصفحة

العقار: ${property.title}`;

        this.showNotification(message, 'info');
    }

    deleteProperty(propertyId) {
        const property = properties.find(p => p.id === propertyId);
        if (!property) return;

        const message = `هل أنت متأكد من حذف "${property.title}"؟

لحذف العقار:
1. افتح الملف: js/data.js
2. ابحث عن id: ${propertyId}
3. احذف الكائن بالكامل من الملف
4. احفظ الملف وأعد تحميل الصفحة`;

        if (confirm(message)) {
            this.showNotification('لحذف العقار، افتح الملف وامسح الكود الخاص به', 'warning');
        }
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

        // Search input
        const searchInput = $('#searchInput');
        if (searchInput) {
            searchInput.addEventListener('input', (e) => {
                this.searchTerm = e.target.value;
                this.filterProperties();
                this.renderPropertiesTable();
            });
        }

        // Status filter
        const statusFilter = $('#statusFilter');
        if (statusFilter) {
            statusFilter.addEventListener('change', (e) => {
                this.filterStatus = e.target.value;
                this.filterProperties();
                this.renderPropertiesTable();
            });
        }

        // Filter button
        const filterBtn = $('#filterBtn');
        if (filterBtn) {
            filterBtn.addEventListener('click', () => {
                this.filterProperties();
                this.renderPropertiesTable();
            });
        }

        // Quick action buttons
        const addPropertyBtn = $('#addPropertyBtn');
        if (addPropertyBtn) {
            addPropertyBtn.addEventListener('click', () => this.showAddPropertyInstructions());
        }

        const guideBtn = $('#guideBtn');
        if (guideBtn) {
            guideBtn.addEventListener('click', () => this.showGuideInstructions());
        }
    }

    showAddPropertyInstructions() {
        const message = `لإضافة عقار جديد:

1. افتح الملف: js/data.js
2. انسخ أحد العقارات كنموذج
3. عدّل البيانات (تأكد من تغيير ID)
4. احفظ الملف وأعد تحميل الصفحة

مثال:
{
    id: 10,
    title: "عقار جديد",
    type: "شقة",
    price: "500,000 ريال",
    // ... باقي البيانات
}`;

        this.showNotification(message, 'info');
    }

    showGuideInstructions() {
        const message = `دليل إدارة العقارات:

📁 الملف الرئيسي: js/data.js

🔧 العمليات المتاحة:
• إضافة عقار جديد
• تعديل بيانات عقار موجود
• حذف عقار
• تغيير حالة العقار (للبيع/للإيجار/مباع)
• إضافة/إزالة المميز

💡 نصائح:
• تأكد من استخدام ID فريد لكل عقار
• احفظ الملف بعد كل تعديل
• أعد تحميل الصفحة لرؤية التغييرات`;

        this.showNotification(message, 'info');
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
                        type === 'warning' ?
                        '<svg width="20" height="20" viewBox="0 0 24 24" fill="none"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><line x1="12" y1="9" x2="12" y2="13" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><line x1="12" y1="17" x2="12.01" y2="17" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>' :
                        '<svg width="20" height="20" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="10" stroke="currentColor" stroke-width="2"/><path d="M12 16v-4M12 8h.01" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>'
                    }
                </div>
                <div class="notification-message">
                    <pre style="white-space: pre-wrap; font-family: inherit; margin: 0;">${message}</pre>
                </div>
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

        // Auto remove after 10 seconds for longer messages
        setTimeout(() => {
            if (notification.parentElement) {
                notification.classList.remove('show');
                setTimeout(() => notification.remove(), 300);
            }
        }, 10000);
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
// Initialize Dashboard Page
// ========================================

let dashboardPage;

document.addEventListener('DOMContentLoaded', () => {
    dashboardPage = new DashboardPage();
});

// ========================================
// Export for testing or external use
// ========================================

if (typeof module !== 'undefined' && module.exports) {
    module.exports = { DashboardPage };
}
