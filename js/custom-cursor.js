// 🔘 Advanced Custom Cursor with Trails and Magnetic Effects
class AdvancedCursor {
    constructor() {
        this.dot = document.getElementById("cursor-dot");
        this.outline = document.getElementById("cursor-outline");
        
        if (!this.dot || !this.outline) return;
        
        this.mouseX = 0;
        this.mouseY = 0;
        this.outlineX = 0;
        this.outlineY = 0;
        this.delay = 8;
        this.trail = [];
        this.maxTrailLength = 10;
        this.isHovering = false;
        
        this.init();
        this.bindEvents();
        this.animate();
    }
    
    init() {
        // Create trail elements
        for (let i = 0; i < this.maxTrailLength; i++) {
            const trailDot = document.createElement('div');
            trailDot.className = 'cursor-trail';
            trailDot.style.cssText = `
                position: fixed;
                width: 4px;
                height: 4px;
                background: rgba(0, 255, 255, ${0.9 - (i * 0.09)});
                border-radius: 50%;
                pointer-events: none;
                z-index: 9998;
                transform: translate(-50%, -50%);
                transition: opacity 0.3s ease;
            `;
            document.body.appendChild(trailDot);
            this.trail.push({
                element: trailDot,
                x: 0,
                y: 0
            });
        }
        
        // Hide default cursor
        document.body.style.cursor = 'none';
    }
    
    bindEvents() {
        document.addEventListener("mousemove", (e) => {
            this.mouseX = e.clientX;
            this.mouseY = e.clientY;
        });
        
        // Enhanced hover effects for various elements
        const interactiveElements = document.querySelectorAll(
            'a, button, .neon-button, .neon-button-primary, .neon-button-secondary, .skill-card, .project-card, .nav-link, input, textarea'
        );
        
        interactiveElements.forEach(element => {
            element.addEventListener('mouseenter', () => this.onHover(element));
            element.addEventListener('mouseleave', () => this.onLeave());
        });
        
        // Magnetic effect for buttons
        const magneticElements = document.querySelectorAll('.neon-button, .neon-button-primary, .neon-button-secondary');
        magneticElements.forEach(element => {
            element.addEventListener('mousemove', (e) => this.magneticEffect(e, element));
            element.addEventListener('mouseleave', () => this.resetMagnetic(element));
        });
        
        // Click effect
        document.addEventListener('mousedown', () => this.onMouseDown());
        document.addEventListener('mouseup', () => this.onMouseUp());
        
        // Hide cursor when leaving window
        document.addEventListener('mouseleave', () => this.hideCursor());
        document.addEventListener('mouseenter', () => this.showCursor());
    }
    
    onHover(element) {
        this.isHovering = true;
        const rect = element.getBoundingClientRect();
        const isButton = element.matches('.neon-button, .neon-button-primary, .neon-button-secondary');
        
        if (isButton) {
            this.dot.style.transform = 'translate(-50%, -50%) scale(0.5)';
            this.outline.style.transform = 'translate(-50%, -50%) scale(2)';
            this.outline.style.borderColor = '#ff00ff';
            this.outline.style.background = 'rgba(255, 0, 255, 0.1)';
        } else {
            this.dot.style.transform = 'translate(-50%, -50%) scale(1.5)';
            this.outline.style.transform = 'translate(-50%, -50%) scale(1.8)';
            this.outline.style.borderColor = '#ffff00';
        }
        
        // Add glow effect
        this.dot.style.boxShadow = '0 0 20px currentColor';
        this.outline.style.boxShadow = '0 0 30px currentColor';
    }
    
    onLeave() {
        this.isHovering = false;
        this.dot.style.transform = 'translate(-50%, -50%) scale(1)';
        this.outline.style.transform = 'translate(-50%, -50%) scale(1)';
        this.outline.style.borderColor = '#00ffff';
        this.outline.style.background = 'transparent';
        this.dot.style.boxShadow = 'none';
        this.outline.style.boxShadow = 'none';
    }
    
    magneticEffect(e, element) {
        const rect = element.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;
        const deltaX = e.clientX - centerX;
        const deltaY = e.clientY - centerY;
        const distance = Math.sqrt(deltaX * deltaX + deltaY * deltaY);
        const maxDistance = 100;
        
        if (distance < maxDistance) {
            const strength = (maxDistance - distance) / maxDistance;
            const moveX = deltaX * strength * 0.3;
            const moveY = deltaY * strength * 0.3;
            
            element.style.transform = `translate(${moveX}px, ${moveY}px)`;
            
            // Update cursor position to follow
            this.dot.style.left = (centerX + moveX) + 'px';
            this.dot.style.top = (centerY + moveY) + 'px';
        }
    }
    
    resetMagnetic(element) {
        element.style.transform = 'translate(0, 0)';
    }
    
    onMouseDown() {
        this.dot.style.transform = 'translate(-50%, -50%) scale(0.8)';
        this.outline.style.transform = 'translate(-50%, -50%) scale(1.2)';
    }
    
    onMouseUp() {
        if (this.isHovering) {
            this.dot.style.transform = 'translate(-50%, -50%) scale(1.5)';
            this.outline.style.transform = 'translate(-50%, -50%) scale(1.8)';
        } else {
            this.dot.style.transform = 'translate(-50%, -50%) scale(1)';
            this.outline.style.transform = 'translate(-50%, -50%) scale(1)';
        }
    }
    
    hideCursor() {
        this.dot.style.opacity = '0';
        this.outline.style.opacity = '0';
        this.trail.forEach(dot => dot.element.style.opacity = '0');
    }
    
    showCursor() {
        this.dot.style.opacity = '1';
        this.outline.style.opacity = '1';
        this.trail.forEach((dot, index) => {
            dot.element.style.opacity = 0.8 - (index * 0.08);
        });
    }
    
    animate() {
        // Update main cursor position
        this.dot.style.left = this.mouseX + "px";
        this.dot.style.top = this.mouseY + "px";
        
        // Update outline with delay
        this.outlineX += (this.mouseX - this.outlineX) / this.delay;
        this.outlineY += (this.mouseY - this.outlineY) / this.delay;
        this.outline.style.left = this.outlineX + "px";
        this.outline.style.top = this.outlineY + "px";
        
        // Update trail
        for (let i = this.trail.length - 1; i > 0; i--) {
            this.trail[i].x = this.trail[i - 1].x;
            this.trail[i].y = this.trail[i - 1].y;
            this.trail[i].element.style.left = this.trail[i].x + 'px';
            this.trail[i].element.style.top = this.trail[i].y + 'px';
        }
        
        if (this.trail.length > 0) {
            this.trail[0].x = this.mouseX;
            this.trail[0].y = this.mouseY;
            this.trail[0].element.style.left = this.trail[0].x + 'px';
            this.trail[0].element.style.top = this.trail[0].y + 'px';
        }
        
        requestAnimationFrame(() => this.animate());
    }
}

// Initialize advanced cursor
document.addEventListener("DOMContentLoaded", () => {
    new AdvancedCursor();
});
  