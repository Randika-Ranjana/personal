// 🚀 Enhanced Loading Screen with Progress Simulation
class LoadingScreen {
    constructor() {
        this.loadingScreen = document.getElementById('loadingScreen');
        this.progressBar = document.querySelector('.progress-bar');
        this.loaderText = document.querySelector('.loader-text');
        this.progress = 0;
        this.targetProgress = 0;
        this.loadingMessages = [
            'INITIALIZING SYSTEMS...',
            'LOADING COMPONENTS...',
            'COMPILING SHADERS...',
            'CONNECTING NEURAL NETWORK...',
            'CALIBRATING HOLOGRAM...',
            'ACTIVATING MATRIX...',
            'READY TO LAUNCH...'
        ];
        this.currentMessageIndex = 0;
        
        if (this.loadingScreen) {
            this.init();
        }
    }
    
    init() {
        this.simulateLoading();
        this.animateProgress();
        this.cycleMessages();
    }
    
    simulateLoading() {
        const loadingSteps = [
            { progress: 15, delay: 300 },
            { progress: 35, delay: 600 },
            { progress: 55, delay: 400 },
            { progress: 75, delay: 500 },
            { progress: 90, delay: 300 },
            { progress: 100, delay: 400 }
        ];
        
        let totalDelay = 0;
        loadingSteps.forEach((step, index) => {
            totalDelay += step.delay;
            setTimeout(() => {
                this.targetProgress = step.progress;
                if (index < this.loadingMessages.length - 1) {
                    this.currentMessageIndex = index;
                }
            }, totalDelay);
        });
        
        // Complete loading
        setTimeout(() => {
            this.completeLoading();
        }, totalDelay + 800);
    }
    
    animateProgress() {
        const animate = () => {
            if (this.progress < this.targetProgress) {
                this.progress += (this.targetProgress - this.progress) * 0.1;
                
                if (this.progressBar) {
                    this.progressBar.style.transform = `scaleX(${this.progress / 100})`;
                }
                
                // Add glitch effect at certain progress points
                if (Math.floor(this.progress) % 25 === 0 && Math.floor(this.progress) > 0) {
                    this.addGlitchEffect();
                }
            }
            
            if (this.progress < 100) {
                requestAnimationFrame(animate);
            }
        };
        
        requestAnimationFrame(animate);
    }
    
    cycleMessages() {
        const updateMessage = () => {
            if (this.loaderText && this.currentMessageIndex < this.loadingMessages.length) {
                this.loaderText.textContent = this.loadingMessages[this.currentMessageIndex];
                
                // Add typing effect
                this.typeMessage(this.loadingMessages[this.currentMessageIndex]);
            }
        };
        
        // Update message every 500ms
        setInterval(updateMessage, 500);
        updateMessage(); // Initial call
    }
    
    typeMessage(message) {
        if (!this.loaderText) return;
        
        this.loaderText.textContent = '';
        let index = 0;
        
        const typeInterval = setInterval(() => {
            this.loaderText.textContent = message.slice(0, index);
            index++;
            
            if (index > message.length) {
                clearInterval(typeInterval);
            }
        }, 50);
    }
    
    addGlitchEffect() {
        if (!this.loaderText) return;
        
        const originalText = this.loaderText.textContent;
        const glitchChars = '!@#$%^&*()_+-=[]{}|;:,.<>?';
        
        // Brief glitch effect
        let glitchCount = 0;
        const glitchInterval = setInterval(() => {
            if (glitchCount < 3) {
                this.loaderText.textContent = originalText
                    .split('')
                    .map(char => Math.random() < 0.1 ? glitchChars[Math.floor(Math.random() * glitchChars.length)] : char)
                    .join('');
                glitchCount++;
            } else {
                this.loaderText.textContent = originalText;
                clearInterval(glitchInterval);
            }
        }, 100);
    }
    
    completeLoading() {
        // Final message
        if (this.loaderText) {
            this.loaderText.textContent = 'WELCOME TO THE MATRIX';
        }
        
        // Add completion effects
        this.loadingScreen.style.transition = 'all 0.8s cubic-bezier(0.25, 0.46, 0.45, 0.94)';
        
        setTimeout(() => {
            // Fade out with scale effect
            this.loadingScreen.style.opacity = '0';
            this.loadingScreen.style.transform = 'scale(1.1)';
            this.loadingScreen.style.filter = 'blur(10px)';
            
            // Remove loading screen
            setTimeout(() => {
                this.loadingScreen.style.display = 'none';
                document.body.classList.remove('hide-scroll');
                
                // Trigger page animations
                document.body.classList.add('loaded');
                
                // Dispatch custom event for other systems
                document.dispatchEvent(new CustomEvent('loadingComplete'));
            }, 800);
        }, 200);
    }
}

// Initialize loading screen
document.addEventListener('DOMContentLoaded', () => {
    new LoadingScreen();
});