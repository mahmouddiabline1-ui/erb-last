// ========================================
// Calculator Page Controller
// ========================================

class CalculatorPage {
    constructor() {
        this.isMenuOpen = false;
        this.sakaniSupport = true;
        this.banks = [
            { name: "البنك الأهلي", baseRate: 1.89, features: ["خدمة عملاء 24/7", "موافقة سريعة", "ربح إدارية مخفضة"] },
            { name: "بنك البلاد", baseRate: 1.99, features: ["أقل نسبة فائدة", "موافقة سريعة", "دعم سكني"] },
            { name: "بنك الراجحي", baseRate: 2.95, features: ["بدون تحويل راتب", "موافقة سريعة", "دعم سكني"] },
            { name: "البنك السعودي الفرنسي", baseRate: 4.5, features: ["ربح إدارية مخفضة", "موافقة سريعة", "تمويل يصل إلى 85%"] },
            { name: "بنك الرياض", baseRate: 4.75, features: ["تمويل يصل إلى 90%", "موافقة سريعة", "دعم سكني"] },
            { name: "مصرف الإنماء", baseRate: 4.8, features: ["موافقة خلال 48 ساعة", "دعم سكني", "موافقة سريعة"] },
        ];
        
        this.init();
    }

    init() {
        this.setupEventListeners();
        this.setupScrollEffects();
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

        // Calculator form
        this.setupCalculatorForm();
    }

    setupCalculatorForm() {
        // Calculate button
        const calculateBtn = $('#calculateBtn');
        if (calculateBtn) {
            calculateBtn.addEventListener('click', () => this.calculateFinancing());
        }

        // Calculate max loan button
        const calculateMaxLoanBtn = $('#calculateMaxLoan');
        if (calculateMaxLoanBtn) {
            calculateMaxLoanBtn.addEventListener('click', () => this.calculateMaxLoan());
        }

        // Sakani support toggle
        const sakaniYes = $('#sakaniYes');
        const sakaniNo = $('#sakaniNo');
        
        if (sakaniYes && sakaniNo) {
            sakaniYes.addEventListener('click', () => this.setSakaniSupport(true));
            sakaniNo.addEventListener('click', () => this.setSakaniSupport(false));
        }

        // Input validation
        const inputs = $$('#salary, #loanAmount, #loanDuration');
        inputs.forEach(input => {
            input.addEventListener('input', () => this.validateInputs());
        });
    }

    setSakaniSupport(support) {
        this.sakaniSupport = support;
        const sakaniYes = $('#sakaniYes');
        const sakaniNo = $('#sakaniNo');
        
        if (support) {
            sakaniYes.classList.add('active');
            sakaniNo.classList.remove('active');
        } else {
            sakaniYes.classList.remove('active');
            sakaniNo.classList.add('active');
        }
    }

    validateInputs() {
        const salary = $('#salary').value;
        const loanAmount = $('#loanAmount').value;
        const calculateBtn = $('#calculateBtn');
        
        if (salary && loanAmount) {
            calculateBtn.disabled = false;
            calculateBtn.classList.remove('disabled');
        } else {
            calculateBtn.disabled = true;
            calculateBtn.classList.add('disabled');
        }
    }

    calculateMaxLoan() {
        const salary = $('#salary').value;
        if (!salary) {
            this.showNotification('الرجاء إدخال الراتب أولاً', 'error');
            return;
        }

        const salaryNum = parseFloat(salary);
        const maxMonthlyPayment = salaryNum * 0.33;
        const loanDuration = parseInt($('#loanDuration').value);
        
        // Using average APR of 3.8%
        const avgApr = 3.8;
        const monthlyInterestRate = avgApr / 100 / 12;
        const numberOfPayments = loanDuration * 12;

        // Reverse amortization calculation to find max loan amount
        const numerator = monthlyInterestRate * Math.pow(1 + monthlyInterestRate, numberOfPayments);
        const denominator = Math.pow(1 + monthlyInterestRate, numberOfPayments) - 1;
        const factor = numerator / denominator;
        
        const maxLoan = maxMonthlyPayment / factor;
        $('#loanAmount').value = Math.floor(maxLoan);
        
        this.showNotification(`الحد الأقصى للتمويل: ${this.formatCurrency(maxLoan)} ريال`, 'success');
    }

    calculateFinancing() {
        const salary = $('#salary').value;
        const loanAmount = $('#loanAmount').value;
        
        if (!salary || !loanAmount) {
            this.showNotification('الرجاء إدخال الراتب ومبلغ التمويل', 'error');
            return;
        }

        const salaryNum = parseFloat(salary);
        const loanAmountNum = parseFloat(loanAmount);
        const loanDuration = parseInt($('#loanDuration').value);

        // Check affordability
        const maxMonthlyPayment = salaryNum * 0.33;

        const offers = this.banks.map((bank) => {
            let apr = bank.baseRate;

            // Adjust APR based on loan duration
            if (loanDuration >= 25) {
                apr += 0.2;
            } else if (loanDuration >= 20) {
                apr += 0.1;
            }
            
            // Sakani support reduces rate
            if (this.sakaniSupport) {
                apr -= 0.3;
            }

            // Amortization formula: M = P × [r(1+r)^n] / [(1+r)^n - 1]
            const monthlyInterestRate = apr / 100 / 12;
            const numberOfPayments = loanDuration * 12;

            let monthlyPayment = 0;
            let totalPayment = 0;
            let totalInterest = 0;

            if (monthlyInterestRate > 0) {
                const numerator = monthlyInterestRate * Math.pow(1 + monthlyInterestRate, numberOfPayments);
                const denominator = Math.pow(1 + monthlyInterestRate, numberOfPayments) - 1;
                monthlyPayment = loanAmountNum * (numerator / denominator);
                totalPayment = monthlyPayment * numberOfPayments;
                totalInterest = totalPayment - loanAmountNum;
            } else {
                monthlyPayment = loanAmountNum / numberOfPayments;
                totalPayment = loanAmountNum;
                totalInterest = 0;
            }

            return {
                name: bank.name,
                apr,
                monthlyPayment,
                totalPayment,
                totalInterest,
                features: bank.features,
            };
        });

        // Sort by monthly payment (lowest first)
        offers.sort((a, b) => a.monthlyPayment - b.monthlyPayment);

        this.displayResults(offers);
        this.scrollToResults();
    }

    displayResults(offers) {
        const resultsSection = $('#resultsSection');
        const resultsGrid = $('#resultsGrid');
        const resultsDescription = $('#resultsDescription');
        
        if (!resultsSection || !resultsGrid) return;

        resultsDescription.textContent = `وجدنا ${offers.length} عروض تمويل مناسبة لك - مرتبة من الأفضل إلى الأقل`;
        
        resultsGrid.innerHTML = '';
        
        offers.forEach((offer, index) => {
            const offerCard = this.createOfferCard(offer, index);
            resultsGrid.appendChild(offerCard);
        });

        resultsSection.style.display = 'block';
        resultsSection.scrollIntoView({ behavior: 'smooth' });
    }

    createOfferCard(offer, index) {
        const card = createElement('div', 'offer-card');
        if (index === 0) {
            card.classList.add('best-offer');
        }
        
        card.innerHTML = `
            ${index === 0 ? '<div class="best-badge">الأفضل</div>' : ''}
            <div class="offer-header">
                <div class="offer-icon">
                    <svg width="32" height="32" viewBox="0 0 24 24" fill="none">
                        <path d="M3 9L12 2L21 9V20C21 20.5304 20.7893 21.0391 20.4142 21.4142C20.0391 21.7893 19.5304 22 19 22H5C4.46957 22 3.96086 21.7893 3.58579 21.4142C3.21071 21.0391 3 20.5304 3 20V9Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                        <path d="M9 22V12H15V22" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                    </svg>
                </div>
                <h3 class="offer-bank">${offer.name}</h3>
                <div class="offer-apr">معدل النسبة السنوية ${offer.apr.toFixed(2)}%</div>
            </div>
            
            <div class="offer-details">
                <div class="offer-monthly">
                    <div class="offer-label">القسط الشهري</div>
                    <div class="offer-value">${this.formatCurrency(offer.monthlyPayment)} ريال</div>
                </div>
                
                <div class="offer-summary">
                    <div class="offer-summary-item">
                        <div class="summary-label">إجمالي المبلغ</div>
                        <div class="summary-value">${this.formatCurrency(offer.totalPayment)}</div>
                    </div>
                    <div class="offer-summary-item">
                        <div class="summary-label">إجمالي الفائدة</div>
                        <div class="summary-value">${this.formatCurrency(offer.totalInterest)}</div>
                    </div>
                </div>
            </div>
            
            <button class="btn ${index === 0 ? 'btn-primary' : 'btn-outline'} offer-apply">
                تقدم بطلب
            </button>
        `;
        
        return card;
    }

    formatCurrency(amount) {
        return new Intl.NumberFormat("ar-SA", {
            style: "decimal",
            maximumFractionDigits: 0,
        }).format(amount);
    }

    scrollToResults() {
        const resultsSection = $('#resultsSection');
        if (resultsSection) {
            resultsSection.scrollIntoView({ behavior: 'smooth' });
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
// Initialize Calculator Page
// ========================================

let calculatorPage;

document.addEventListener('DOMContentLoaded', () => {
    calculatorPage = new CalculatorPage();
});

// ========================================
// Export for testing or external use
// ========================================

if (typeof module !== 'undefined' && module.exports) {
    module.exports = { CalculatorPage };
}
