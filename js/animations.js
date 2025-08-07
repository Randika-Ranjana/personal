// 🎬 Advanced Scroll Animations and Effects
class ScrollAnimations {
    constructor() {
        this.elements = [];
        this.scrollProgress = 0;
        this.ticking = false;
        
        this.init();
        this.bindEvents();
    }
    
    init() {
        // Register elements for animation
        this.registerElements();
        this.createScrollProgress();
        this.setupIntersectionObserver();
    }
    
    registerElements() {
        // Hero section animations
        this.elements.push({
            selector: '.glitch',
            animation: 'fadeInUp',
            delay: 200
        });
        
        this.elements.push({
            selector: '.typing-text',
            animation: 'fadeInUp',
            delay: 400
        });
        
        this.elements.push({
            selector: '.neon-button-primary',
            animation: 'fadeInUp',
            delay: 600
        });
        
        this.elements.push({
            selector: '.neon-button-secondary',
            animation: 'fadeInUp',
            delay: 800
        });
        
        this.elements.push({
            selector: '.tech-orbit',
            animation: 'zoomIn',
            delay: 1000
        });
        
        // Section titles
        document.querySelectorAll('.section-title').forEach((title, index) => {
            this.elements.push({
                element: title,
                animation: 'slideInFromLeft',
                delay: 100
            });
        });
        
        // Skill cards
        document.querySelectorAll('.skill-card').forEach((card, index) => {
            this.elements.push({
                element: card,
                animation: 'fadeInUp',
                delay: index * 100 + 200
            });
        });
        
        // Project cards
        document.querySelectorAll('.project-card').forEach((card, index) => {
            this.elements.push({
                element: card,
                animation: 'slideInFromBottom',
                delay: index * 150 + 200
            });
        });
        
        // Neon borders
        document.querySelectorAll('.neon-border').forEach((border, index) => {
            this.elements.push({
                element: border,
                animation: 'fadeIn',
                delay: index * 200 + 300
            });
        });
    }
    
    createScrollProgress() {
        // Create scroll progress indicator
        const progressBar = document.createElement('div');
        progressBar.id = 'scroll-progress';
        progressBar.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            width: 0%;
            height: 3px;
            background: linear-gradient(90deg, #00ffff, #ff00ff, #ffff00);
            z-index: 10001;
            transition: width 0.1s ease;
        `;
        document.body.appendChild(progressBar);
    }
    
    setupIntersectionObserver() {
        const options = {
            root: null,
            rootMargin: '0px 0px -100px 0px',
            threshold: [0, 0.1, 0.5, 1]
        };
        
        this.observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const element = entry.target;
                    const animationClass = element.dataset.animation;
                    const delay = parseInt(element.dataset.delay) || 0;
                    
                    setTimeout(() => {
                        element.classList.add('animate-in', animationClass);
                        element.style.visibility = 'visible';
                    }, delay);
                    
                    this.observer.unobserve(element);
                }
            });
        }, options);
        
        // Observe all registered elements
        this.elements.forEach(item => {
            const elements = item.element ? [item.element] : document.querySelectorAll(item.selector);
            elements.forEach(el => {
                if (el) {
                    el.dataset.animation = item.animation;
                    el.dataset.delay = item.delay;
                    el.style.visibility = 'hidden';
                    el.classList.add('animate-ready');
                    this.observer.observe(el);
                }
            });
        });
    }
    
    bindEvents() {
        window.addEventListener('scroll', () => {
            if (!this.ticking) {
                requestAnimationFrame(() => {
                    this.updateScrollProgress();
                    this.handleParallax();
                    this.ticking = false;
                });
                this.ticking = true;
            }
        });
        
        // Mouse parallax for floating elements
        document.addEventListener('mousemove', (e) => {
            this.handleMouseParallax(e);
        });
    }
    
    updateScrollProgress() {
        const scrollTop = window.pageYOffset;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const scrollPercent = (scrollTop / docHeight) * 100;
        
        const progressBar = document.getElementById('scroll-progress');
        if (progressBar) {
            progressBar.style.width = scrollPercent + '%';
        }
    }
    
    handleParallax() {
        const scrolled = window.pageYOffset;
        const parallaxElements = document.querySelectorAll('.floating, .floating-delayed');
        
        parallaxElements.forEach((element, index) => {
            const speed = 0.5 + (index * 0.1);
            const yPos = -(scrolled * speed);
            element.style.transform = `translateY(${yPos}px) rotate(${scrolled * 0.02}deg)`;
        });
        
        // Parallax for tech orbit
        const techOrbit = document.querySelector('.tech-orbit');
        if (techOrbit) {
            const rect = techOrbit.getBoundingClientRect();
            if (rect.top < window.innerHeight && rect.bottom > 0) {
                const rotation = scrolled * 0.1;
                techOrbit.style.transform = `rotate(${rotation}deg)`;
            }
        }
    }
    
    handleMouseParallax(e) {
        const mouseX = e.clientX / window.innerWidth - 0.5;
        const mouseY = e.clientY / window.innerHeight - 0.5;
        
        // Apply subtle parallax to floating elements
        const floatingElements = document.querySelectorAll('.floating, .floating-delayed');
        floatingElements.forEach((element, index) => {
            const intensity = (index + 1) * 10;
            const x = mouseX * intensity;
            const y = mouseY * intensity;
            
            element.style.transform += ` translate(${x}px, ${y}px)`;
        });
        
        // Apply parallax to hero content
        const heroContent = document.querySelector('.hero-content');
        if (heroContent) {
            const x = mouseX * 20;
            const y = mouseY * 20;
            heroContent.style.transform = `translate(${x}px, ${y}px)`;
        }
    }
}

// Text Animation Effects
class TextAnimations {
    constructor() {
        this.init();
    }
    
    init() {
        this.setupTypewriter();
        this.setupGlitchEffect();
        this.setupCounters();
    }
    
    setupTypewriter() {
        const typewriterElements = document.querySelectorAll('.typing-text');
        typewriterElements.forEach(element => {
            const text = element.textContent;
            element.textContent = '';
            element.style.borderRight = '3px solid #00ffff';
            
            let index = 0;
            const typeInterval = setInterval(() => {
                element.textContent = text.slice(0, index);
                index++;
                
                if (index > text.length) {
                    clearInterval(typeInterval);
                    // Blinking cursor animation
                    setInterval(() => {
                        element.style.borderRight = element.style.borderRight === '3px solid transparent' 
                            ? '3px solid #00ffff' 
                            : '3px solid transparent';
                    }, 750);
                }
            }, 100);
        });
    }
    
    setupGlitchEffect() {
        const glitchElements = document.querySelectorAll('.glitch-text');
        glitchElements.forEach(element => {
            element.addEventListener('mouseenter', () => {
                this.triggerGlitch(element);
            });
        });
    }
    
    triggerGlitch(element) {
        const originalText = element.textContent;
        const glitchChars = '!<>-_\\/[]{}—=+*^?#________';
        let iterations = 0;
        
        const glitchInterval = setInterval(() => {
            element.textContent = originalText
                .split('')
                .map((char, index) => {
                    if (index < iterations) {
                        return originalText[index];
                    }
                    return glitchChars[Math.floor(Math.random() * glitchChars.length)];
                })
                .join('');
            
            if (iterations >= originalText.length) {
                clearInterval(glitchInterval);
            }
            
            iterations += 1/3;
        }, 30);
    }
    
    setupCounters() {
        const counterElements = document.querySelectorAll('[data-count]');
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    this.animateCounter(entry.target);
                    observer.unobserve(entry.target);
                }
            });
        });
        
        counterElements.forEach(element => observer.observe(element));
    }
    
    animateCounter(element) {
        const target = parseInt(element.dataset.count);
        const duration = 2000;
        const start = performance.now();
        
        const animate = (currentTime) => {
            const elapsed = currentTime - start;
            const progress = Math.min(elapsed / duration, 1);
            const easeOut = 1 - Math.pow(1 - progress, 3);
            const current = Math.floor(easeOut * target);
            
            element.textContent = current + (element.dataset.suffix || '');
            
            if (progress < 1) {
                requestAnimationFrame(animate);
            }
        };
        
        requestAnimationFrame(animate);
    }
}

// Page Transition Effects
class PageTransitions {
    constructor() {
        this.init();
    }
    
    init() {
        this.setupSmoothScrolling();
        this.setupPageLoad();
    }
    
    setupSmoothScrolling() {
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', (e) => {
                e.preventDefault();
                const target = document.querySelector(anchor.getAttribute('href'));
                if (target) {
                    const offset = 80; // Account for fixed header
                    const targetPosition = target.offsetTop - offset;
                    
                    window.scrollTo({
                        top: targetPosition,
                        behavior: 'smooth'
                    });
                    
                    // Add active state to navigation
                    document.querySelectorAll('.nav-link').forEach(link => {
                        link.classList.remove('active');
                    });
                    anchor.classList.add('active');
                }
            });
        });
    }
    
    setupPageLoad() {
        // Page load animation
        window.addEventListener('load', () => {
            document.body.classList.add('page-loaded');
            
            // Trigger initial animations
            setTimeout(() => {
                const heroElements = document.querySelectorAll('#hero .animate-ready');
                heroElements.forEach((element, index) => {
                    setTimeout(() => {
                        element.classList.add('animate-in', element.dataset.animation);
                        element.style.visibility = 'visible';
                    }, index * 200);
                });
            }, 500);
        });
    }
}

// Initialize all animation systems
document.addEventListener('DOMContentLoaded', () => {
    // Wait for loading screen to finish
    setTimeout(() => {
        new ScrollAnimations();
        new TextAnimations();
        new PageTransitions();
    }, 4000);
});