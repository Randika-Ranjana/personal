// 🎭 Main Application Orchestrator
class PortfolioApp {
    constructor() {
        this.isLoaded = false;
        this.systems = {};
        this.debugMode = false;
        
        this.init();
    }
    
    init() {
        this.setupDebugMode();
        this.bindGlobalEvents();
        this.setupPerformanceMonitoring();
        this.initializeSystems();
    }
    
    setupDebugMode() {
        // Enable debug mode with URL parameter or console command
        const urlParams = new URLSearchParams(window.location.search);
        this.debugMode = urlParams.get('debug') === 'true' || window.localStorage.getItem('portfolio-debug') === 'true';
        
        if (this.debugMode) {
            this.createDebugPanel();
        }
        
        // Global debug functions
        window.portfolioDebug = {
            enable: () => {
                this.debugMode = true;
                window.localStorage.setItem('portfolio-debug', 'true');
                this.createDebugPanel();
                console.log('🐛 Debug mode enabled');
            },
            disable: () => {
                this.debugMode = false;
                window.localStorage.removeItem('portfolio-debug');
                const debugPanel = document.getElementById('debug-panel');
                if (debugPanel) debugPanel.remove();
                console.log('🐛 Debug mode disabled');
            },
            systems: () => this.systems,
            performance: () => this.getPerformanceStats()
        };
    }
    
    createDebugPanel() {
        const debugPanel = document.createElement('div');
        debugPanel.id = 'debug-panel';
        debugPanel.style.cssText = `
            position: fixed;
            top: 10px;
            right: 10px;
            background: rgba(0, 0, 0, 0.9);
            color: #00ffff;
            padding: 10px;
            border-radius: 5px;
            font-family: monospace;
            font-size: 12px;
            z-index: 10002;
            min-width: 200px;
            border: 1px solid #00ffff;
        `;
        
        debugPanel.innerHTML = `
            <div style="margin-bottom: 5px; font-weight: bold;">🐛 DEBUG MODE</div>
            <div id="debug-fps">FPS: 0</div>
            <div id="debug-memory">Memory: 0 MB</div>
            <div id="debug-particles">Particles: 0</div>
            <div id="debug-cursor">Cursor: Active</div>
            <div style="margin-top: 10px;">
                <button onclick="portfolioDebug.disable()" style="background: #ff0000; color: white; border: none; padding: 2px 5px; border-radius: 3px; font-size: 10px;">Disable</button>
            </div>
        `;
        
        document.body.appendChild(debugPanel);
        this.updateDebugPanel();
    }
    
    updateDebugPanel() {
        if (!this.debugMode) return;
        
        const updateStats = () => {
            const fpsElement = document.getElementById('debug-fps');
            const memoryElement = document.getElementById('debug-memory');
            const particlesElement = document.getElementById('debug-particles');
            
            if (fpsElement) {
                fpsElement.textContent = `FPS: ${Math.round(this.currentFPS || 0)}`;
            }
            
            if (memoryElement && performance.memory) {
                const memory = Math.round(performance.memory.usedJSHeapSize / 1024 / 1024);
                memoryElement.textContent = `Memory: ${memory} MB`;
            }
            
            if (particlesElement && window.particleSystem) {
                const count = window.particleSystem.particles ? window.particleSystem.particles.length : 0;
                particlesElement.textContent = `Particles: ${count}`;
            }
        };
        
        setInterval(updateStats, 1000);
    }
    
    setupPerformanceMonitoring() {
        let lastTime = performance.now();
        let frames = 0;
        
        const measureFPS = () => {
            frames++;
            const currentTime = performance.now();
            
            if (currentTime - lastTime >= 1000) {
                this.currentFPS = (frames * 1000) / (currentTime - lastTime);
                frames = 0;
                lastTime = currentTime;
            }
            
            requestAnimationFrame(measureFPS);
        };
        
        requestAnimationFrame(measureFPS);
    }
    
    bindGlobalEvents() {
        // Listen for loading complete
        document.addEventListener('loadingComplete', () => {
            this.isLoaded = true;
            this.onLoadingComplete();
        });
        
        // Global error handling
        window.addEventListener('error', (e) => {
            console.error('🚨 Global error:', e.error);
            if (this.debugMode) {
                this.showErrorNotification(e.error.message);
            }
        });
        
        // Performance warnings
        if ('connection' in navigator) {
            const connection = navigator.connection;
            if (connection.effectiveType === 'slow-2g' || connection.effectiveType === '2g') {
                this.optimizeForSlowConnection();
            }
        }
        
        // Visibility change handling
        document.addEventListener('visibilitychange', () => {
            if (document.hidden) {
                this.pauseAnimations();
            } else {
                this.resumeAnimations();
            }
        });
        
        // Keyboard shortcuts
        document.addEventListener('keydown', (e) => {
            this.handleKeyboardShortcuts(e);
        });
        
        // Touch device optimizations
        if ('ontouchstart' in window) {
            this.optimizeForTouch();
        }
    }
    
    initializeSystems() {
        // Initialize core systems in order
        this.systems = {
            loading: 'Initialized via loading-screen.js',
            cursor: 'Initialized via custom-cursor.js',
            particles: 'Initialized via particles.js',
            navigation: 'Initialized via navigation.js',
            animations: 'Initialized via animations.js'
        };
        
        if (this.debugMode) {
            console.log('🎭 Portfolio systems initialized:', this.systems);
        }
    }
    
    onLoadingComplete() {
        // Trigger welcome animations
        this.playWelcomeSequence();
        
        // Initialize lazy-loaded components
        this.initializeLazyComponents();
        
        // Start background processes
        this.startBackgroundProcesses();
        
        if (this.debugMode) {
            console.log('🎉 Portfolio fully loaded and operational');
        }
    }
    
    playWelcomeSequence() {
        // Add welcome message
        const welcomeMessage = document.createElement('div');
        welcomeMessage.style.cssText = `
            position: fixed;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
            background: rgba(0, 0, 0, 0.9);
            color: #00ffff;
            padding: 20px 40px;
            border-radius: 10px;
            font-family: 'Courier New', monospace;
            font-size: 18px;
            text-align: center;
            z-index: 10001;
            border: 2px solid #00ffff;
            opacity: 0;
            transition: all 0.5s ease;
        `;
        welcomeMessage.innerHTML = `
            <div style="margin-bottom: 10px;">🚀 SYSTEM ONLINE</div>
            <div style="font-size: 14px; color: #ffffff;">Welcome to the Matrix</div>
        `;
        
        document.body.appendChild(welcomeMessage);
        
        // Animate in
        setTimeout(() => {
            welcomeMessage.style.opacity = '1';
            welcomeMessage.style.transform = 'translate(-50%, -50%) scale(1.05)';
        }, 100);
        
        // Animate out
        setTimeout(() => {
            welcomeMessage.style.opacity = '0';
            welcomeMessage.style.transform = 'translate(-50%, -50%) scale(0.95)';
            setTimeout(() => {
                document.body.removeChild(welcomeMessage);
            }, 500);
        }, 2000);
    }
    
    initializeLazyComponents() {
        // Initialize components that don't need to be loaded immediately
        this.setupFormEnhancements();
        this.setupImageOptimization();
        this.setupAnalytics();
    }
    
    setupFormEnhancements() {
        const forms = document.querySelectorAll('form');
        forms.forEach(form => {
            // Add form validation and enhancement
            this.enhanceForm(form);
        });
    }
    
    enhanceForm(form) {
        const inputs = form.querySelectorAll('input, textarea');
        
        inputs.forEach(input => {
            // Add focus effects
            input.addEventListener('focus', () => {
                input.style.borderColor = '#00ffff';
                input.style.boxShadow = '0 0 20px rgba(0, 255, 255, 0.3)';
            });
            
            input.addEventListener('blur', () => {
                input.style.borderColor = 'rgba(0, 255, 255, 0.3)';
                input.style.boxShadow = 'none';
            });
            
            // Add typing effects
            input.addEventListener('input', () => {
                this.addTypingEffect(input);
            });
        });
        
        // Add form submission enhancement
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            this.handleFormSubmission(form);
        });
    }
    
    addTypingEffect(input) {
        // Add subtle glow effect while typing
        input.style.textShadow = '0 0 5px rgba(0, 255, 255, 0.5)';
        clearTimeout(input.glowTimeout);
        input.glowTimeout = setTimeout(() => {
            input.style.textShadow = 'none';
        }, 1000);
    }
    
    handleFormSubmission(form) {
        const submitButton = form.querySelector('button[type="submit"]');
        const originalText = submitButton.innerHTML;
        
        // Animate button
        submitButton.innerHTML = '<i class="fas fa-spinner fa-spin"></i> SENDING...';
        submitButton.disabled = true;
        
        // Simulate form submission
        setTimeout(() => {
            submitButton.innerHTML = '<i class="fas fa-check"></i> SENT!';
            submitButton.style.background = 'linear-gradient(45deg, #00ff00, #008800)';
            
            setTimeout(() => {
                submitButton.innerHTML = originalText;
                submitButton.disabled = false;
                submitButton.style.background = '';
            }, 2000);
        }, 2000);
    }
    
    setupImageOptimization() {
        // Lazy load images and optimize performance
        const images = document.querySelectorAll('img');
        const imageObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    if (img.dataset.src) {
                        img.src = img.dataset.src;
                        img.classList.add('loaded');
                    }
                    imageObserver.unobserve(img);
                }
            });
        });
        
        images.forEach(img => imageObserver.observe(img));
    }
    
    setupAnalytics() {
        // Track user interactions for portfolio analytics
        const trackEvent = (category, action, label) => {
            if (this.debugMode) {
                console.log(`📊 Analytics: ${category} - ${action} - ${label}`);
            }
        };
        
        // Track navigation clicks
        document.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', () => {
                trackEvent('Navigation', 'Click', link.getAttribute('href'));
            });
        });
        
        // Track button clicks
        document.querySelectorAll('button').forEach(button => {
            button.addEventListener('click', () => {
                trackEvent('Button', 'Click', button.textContent.trim());
            });
        });
    }
    
    startBackgroundProcesses() {
        // Start periodic cleanup
        setInterval(() => {
            this.performMaintenance();
        }, 60000); // Every minute
        
        // Start resource monitoring
        this.monitorResources();
    }
    
    performMaintenance() {
        // Clean up unused DOM elements
        const unusedElements = document.querySelectorAll('.removed, .hidden');
        unusedElements.forEach(el => {
            if (el.style.display === 'none' && !el.id) {
                el.remove();
            }
        });
        
        if (this.debugMode) {
            console.log('🧹 Maintenance performed');
        }
    }
    
    monitorResources() {
        if (!performance.memory) return;
        
        setInterval(() => {
            const memory = performance.memory.usedJSHeapSize / 1024 / 1024;
            if (memory > 100) { // 100MB threshold
                console.warn('⚠️ High memory usage detected:', Math.round(memory) + 'MB');
                this.optimizePerformance();
            }
        }, 30000); // Every 30 seconds
    }
    
    optimizePerformance() {
        // Reduce particle count if memory is high
        if (window.particleSystem && window.particleSystem.particles) {
            const currentCount = window.particleSystem.particles.length;
            if (currentCount > 50) {
                window.particleSystem.particleCount = Math.max(30, currentCount - 20);
                window.particleSystem.createParticles();
                console.log('🔧 Optimized particle count');
            }
        }
    }
    
    optimizeForSlowConnection() {
        // Reduce animations and effects for slow connections
        document.body.classList.add('slow-connection');
        
        // Reduce particle count
        if (window.particleSystem) {
            window.particleSystem.particleCount = 20;
        }
        
        // Disable some visual effects
        const style = document.createElement('style');
        style.textContent = `
            .slow-connection .matrix-rain { display: none; }
            .slow-connection .floating { animation-duration: 10s; }
            .slow-connection .neon-border { animation: none; }
        `;
        document.head.appendChild(style);
        
        console.log('🐌 Optimized for slow connection');
    }
    
    optimizeForTouch() {
        // Add touch-specific optimizations
        document.body.classList.add('touch-device');
        
        // Disable hover effects that don't work on touch
        const style = document.createElement('style');
        style.textContent = `
            .touch-device .cursor-dot,
            .touch-device .cursor-outline,
            .touch-device .cursor-trail { display: none; }
            .touch-device .skill-card:hover,
            .touch-device .project-card:hover { transform: none; }
        `;
        document.head.appendChild(style);
    }
    
    pauseAnimations() {
        document.body.classList.add('paused');
        if (window.particleSystem) {
            window.particleSystem.paused = true;
        }
    }
    
    resumeAnimations() {
        document.body.classList.remove('paused');
        if (window.particleSystem) {
            window.particleSystem.paused = false;
        }
    }
    
    handleKeyboardShortcuts(e) {
        // Ctrl/Cmd + D = Toggle debug mode
        if ((e.ctrlKey || e.metaKey) && e.key === 'd') {
            e.preventDefault();
            if (this.debugMode) {
                window.portfolioDebug.disable();
            } else {
                window.portfolioDebug.enable();
            }
        }
        
        // Escape = Close any open modals/menus
        if (e.key === 'Escape') {
            // Close mobile menu if open
            const mobileMenu = document.getElementById('mobileMenu');
            if (mobileMenu && !mobileMenu.classList.contains('hidden')) {
                const menuToggle = document.getElementById('menuToggle');
                if (menuToggle) menuToggle.click();
            }
        }
    }
    
    showErrorNotification(message) {
        const notification = document.createElement('div');
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: #ff0000;
            color: white;
            padding: 10px 20px;
            border-radius: 5px;
            font-family: monospace;
            z-index: 10003;
            max-width: 300px;
        `;
        notification.textContent = `Error: ${message}`;
        
        document.body.appendChild(notification);
        
        setTimeout(() => {
            notification.style.opacity = '0';
            setTimeout(() => {
                if (notification.parentNode) {
                    notification.parentNode.removeChild(notification);
                }
            }, 300);
        }, 5000);
    }
    
    getPerformanceStats() {
        return {
            fps: Math.round(this.currentFPS || 0),
            memory: performance.memory ? Math.round(performance.memory.usedJSHeapSize / 1024 / 1024) : 'N/A',
            particles: window.particleSystem?.particles?.length || 0,
            isLoaded: this.isLoaded,
            debugMode: this.debugMode
        };
    }
}

// Initialize the main application
document.addEventListener('DOMContentLoaded', () => {
    window.portfolioApp = new PortfolioApp();
    
    // Add global utilities
    window.portfolio = {
        app: window.portfolioApp,
        debug: window.portfolioDebug,
        version: '2.0.0',
        author: 'RANDIKA.DEV'
    };
    
    console.log(`
    🚀 PORTFOLIO SYSTEM INITIALIZED
    ================================
    Version: ${window.portfolio.version}
    Author: ${window.portfolio.author}
    Debug: Type 'portfolioDebug.enable()' to enable debug mode
    Stats: Type 'portfolio.app.getPerformanceStats()' for performance info
    ================================
    `);
});