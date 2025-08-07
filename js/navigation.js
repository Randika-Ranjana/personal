// 🧭 Navigation and Mobile Menu System
class NavigationSystem {
    constructor() {
        this.mobileMenu = document.getElementById('mobileMenu');
        this.menuToggle = document.getElementById('menuToggle');
        this.navLinks = document.querySelectorAll('.nav-link');
        this.header = document.querySelector('header');
        this.isMenuOpen = false;
        this.lastScrollY = 0;
        
        this.init();
        this.bindEvents();
    }
    
    init() {
        this.setupMobileMenu();
        this.setupScrollHeader();
        this.setupActiveNavigation();
    }
    
    setupMobileMenu() {
        if (!this.menuToggle || !this.mobileMenu) return;
        
        // Create hamburger animation
        this.menuToggle.innerHTML = `
            <div class="hamburger">
                <span class="line line1"></span>
                <span class="line line2"></span>
                <span class="line line3"></span>
            </div>
        `;
        
        // Add hamburger styles
        const hamburgerStyles = document.createElement('style');
        hamburgerStyles.textContent = `
            .hamburger {
                width: 24px;
                height: 24px;
                position: relative;
                cursor: pointer;
            }
            
            .hamburger .line {
                display: block;
                width: 100%;
                height: 2px;
                background: #00ffff;
                position: absolute;
                transition: all 0.3s cubic-bezier(0.68, -0.55, 0.265, 1.55);
                border-radius: 1px;
            }
            
            .hamburger .line1 { top: 4px; }
            .hamburger .line2 { top: 11px; }
            .hamburger .line3 { top: 18px; }
            
            .hamburger.active .line1 {
                transform: rotate(45deg);
                top: 11px;
                background: #ff00ff;
            }
            
            .hamburger.active .line2 {
                opacity: 0;
                transform: translateX(-20px);
            }
            
            .hamburger.active .line3 {
                transform: rotate(-45deg);
                top: 11px;
                background: #ff00ff;
            }
        `;
        document.head.appendChild(hamburgerStyles);
    }
    
    setupScrollHeader() {
        // Add scroll effects to header
        const scrollThreshold = 100;
        
        window.addEventListener('scroll', () => {
            const currentScrollY = window.scrollY;
            
            if (currentScrollY > scrollThreshold) {
                this.header.classList.add('scrolled');
                this.header.style.background = 'rgba(0, 0, 0, 0.95)';
                this.header.style.backdropFilter = 'blur(20px)';
                this.header.style.borderBottom = '1px solid rgba(0, 255, 255, 0.5)';
            } else {
                this.header.classList.remove('scrolled');
                this.header.style.background = 'rgba(0, 0, 0, 0.8)';
                this.header.style.backdropFilter = 'blur(10px)';
                this.header.style.borderBottom = '1px solid rgba(0, 255, 255, 0.3)';
            }
            
            // Hide/show header based on scroll direction
            if (currentScrollY > this.lastScrollY && currentScrollY > 200) {
                this.header.style.transform = 'translateY(-100%)';
            } else {
                this.header.style.transform = 'translateY(0)';
            }
            
            this.lastScrollY = currentScrollY;
        });
    }
    
    setupActiveNavigation() {
        // Set up intersection observer for active navigation
        const sections = document.querySelectorAll('section[id]');
        const options = {
            root: null,
            rootMargin: '-20% 0px -80% 0px',
            threshold: 0
        };
        
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const activeLink = document.querySelector(`a[href="#${entry.target.id}"]`);
                    if (activeLink) {
                        // Remove active class from all links
                        this.navLinks.forEach(link => link.classList.remove('active'));
                        // Add active class to current link
                        activeLink.classList.add('active');
                    }
                }
            });
        }, options);
        
        sections.forEach(section => observer.observe(section));
    }
    
    bindEvents() {
        // Mobile menu toggle
        if (this.menuToggle) {
            this.menuToggle.addEventListener('click', () => {
                this.toggleMobileMenu();
            });
        }
        
        // Close mobile menu when clicking nav links
        this.navLinks.forEach(link => {
            link.addEventListener('click', () => {
                if (this.isMenuOpen) {
                    this.toggleMobileMenu();
                }
            });
        });
        
        // Close mobile menu when clicking outside
        document.addEventListener('click', (e) => {
            if (this.isMenuOpen && 
                !this.mobileMenu.contains(e.target) && 
                !this.menuToggle.contains(e.target)) {
                this.toggleMobileMenu();
            }
        });
        
        // Handle escape key
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && this.isMenuOpen) {
                this.toggleMobileMenu();
            }
        });
        
        // Smooth scroll for all navigation links
        this.navLinks.forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const targetId = link.getAttribute('href');
                const targetSection = document.querySelector(targetId);
                
                if (targetSection) {
                    const headerHeight = this.header.offsetHeight;
                    const targetPosition = targetSection.offsetTop - headerHeight - 20;
                    
                    // Smooth scroll with easing
                    this.smoothScrollTo(targetPosition, 800);
                    
                    // Add click effect
                    this.addClickEffect(link);
                }
            });
        });
    }
    
    toggleMobileMenu() {
        this.isMenuOpen = !this.isMenuOpen;
        const hamburger = this.menuToggle.querySelector('.hamburger');
        
        if (this.isMenuOpen) {
            this.mobileMenu.classList.remove('hidden');
            this.mobileMenu.classList.add('animate-slide-down');
            hamburger.classList.add('active');
            document.body.style.overflow = 'hidden'; // Prevent background scrolling
        } else {
            this.mobileMenu.classList.add('animate-slide-up');
            hamburger.classList.remove('active');
            document.body.style.overflow = ''; // Restore scrolling
            
            setTimeout(() => {
                this.mobileMenu.classList.add('hidden');
                this.mobileMenu.classList.remove('animate-slide-down', 'animate-slide-up');
            }, 300);
        }
    }
    
    smoothScrollTo(targetPosition, duration) {
        const startPosition = window.pageYOffset;
        const distance = targetPosition - startPosition;
        const startTime = performance.now();
        
        const easeInOutCubic = (t) => {
            return t < 0.5 ? 4 * t * t * t : (t - 1) * (2 * t - 2) * (2 * t - 2) + 1;
        };
        
        const animateScroll = (currentTime) => {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            const ease = easeInOutCubic(progress);
            
            window.scrollTo(0, startPosition + distance * ease);
            
            if (progress < 1) {
                requestAnimationFrame(animateScroll);
            }
        };
        
        requestAnimationFrame(animateScroll);
    }
    
    addClickEffect(element) {
        // Create ripple effect
        const ripple = document.createElement('div');
        ripple.style.cssText = `
            position: absolute;
            border-radius: 50%;
            background: rgba(0, 255, 255, 0.6);
            transform: scale(0);
            animation: ripple 0.6s linear;
            pointer-events: none;
            z-index: 1000;
        `;
        
        const rect = element.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        ripple.style.width = ripple.style.height = size + 'px';
        ripple.style.left = rect.left + rect.width / 2 - size / 2 + 'px';
        ripple.style.top = rect.top + rect.height / 2 - size / 2 + 'px';
        
        document.body.appendChild(ripple);
        
        // Add ripple animation
        const rippleAnimation = document.createElement('style');
        rippleAnimation.textContent = `
            @keyframes ripple {
                to {
                    transform: scale(4);
                    opacity: 0;
                }
            }
        `;
        document.head.appendChild(rippleAnimation);
        
        setTimeout(() => {
            document.body.removeChild(ripple);
        }, 600);
    }
}

// Back to Top Button Enhancement
class BackToTopButton {
    constructor() {
        this.button = document.getElementById('backToTopBtn');
        this.scrollThreshold = 300;
        
        if (this.button) {
            this.init();
            this.bindEvents();
        }
    }
    
    init() {
        // Enhanced button with progress indicator
        this.button.innerHTML = `
            <div class="back-to-top-content">
                <svg class="progress-ring" width="50" height="50">
                    <circle class="progress-ring-circle" 
                            cx="25" cy="25" r="20"
                            stroke="rgba(0, 255, 255, 0.3)" 
                            stroke-width="2" 
                            fill="transparent"/>
                    <circle class="progress-ring-progress" 
                            cx="25" cy="25" r="20"
                            stroke="#00ffff" 
                            stroke-width="2" 
                            fill="transparent"
                            stroke-linecap="round"/>
                </svg>
                <i class="fas fa-rocket"></i>
            </div>
        `;
        
        // Add progress ring styles
        const progressStyles = document.createElement('style');
        progressStyles.textContent = `
            .back-to-top-content {
                position: relative;
                width: 50px;
                height: 50px;
                display: flex;
                align-items: center;
                justify-content: center;
            }
            
            .progress-ring {
                position: absolute;
                transform: rotate(-90deg);
            }
            
            .progress-ring-progress {
                stroke-dasharray: 125.6;
                stroke-dashoffset: 125.6;
                transition: stroke-dashoffset 0.1s ease;
            }
            
            .back-to-top-content i {
                font-size: 1.2rem;
                z-index: 1;
            }
        `;
        document.head.appendChild(progressStyles);
    }
    
    bindEvents() {
        window.addEventListener('scroll', () => {
            this.updateButton();
        });
        
        this.button.addEventListener('click', () => {
            this.scrollToTop();
        });
    }
    
    updateButton() {
        const scrollTop = window.pageYOffset;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const scrollPercent = (scrollTop / docHeight);
        
        // Show/hide button
        if (scrollTop > this.scrollThreshold) {
            this.button.classList.remove('hidden');
            this.button.classList.add('show');
        } else {
            this.button.classList.add('hidden');
            this.button.classList.remove('show');
        }
        
        // Update progress ring
        const progressRing = this.button.querySelector('.progress-ring-progress');
        if (progressRing) {
            const circumference = 2 * Math.PI * 20; // radius = 20
            const offset = circumference - (scrollPercent * circumference);
            progressRing.style.strokeDashoffset = offset;
        }
    }
    
    scrollToTop() {
        const duration = 800;
        const start = window.pageYOffset;
        const startTime = performance.now();
        
        const easeOutCubic = (t) => {
            return 1 - Math.pow(1 - t, 3);
        };
        
        const animateScroll = (currentTime) => {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            const ease = easeOutCubic(progress);
            
            window.scrollTo(0, start * (1 - ease));
            
            if (progress < 1) {
                requestAnimationFrame(animateScroll);
            }
        };
        
        // Add rocket launch effect
        this.button.style.transform = 'translateY(-10px) scale(1.1)';
        setTimeout(() => {
            this.button.style.transform = '';
        }, 200);
        
        requestAnimationFrame(animateScroll);
    }
}

// Initialize navigation systems
document.addEventListener('DOMContentLoaded', () => {
    new NavigationSystem();
    new BackToTopButton();
});