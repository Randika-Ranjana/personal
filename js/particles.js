// 🌌 Advanced Canvas-Based Particle System
class AdvancedParticleSystem {
    constructor() {
        this.canvas = document.getElementById('particles-canvas');
        if (!this.canvas) return;
        
        this.ctx = this.canvas.getContext('2d');
        this.particles = [];
        this.particleCount = 80;
        this.mouseX = 0;
        this.mouseY = 0;
        this.mouseRadius = 100;
        
        this.init();
        this.bindEvents();
        this.animate();
    }
    
    init() {
        this.resize();
        this.createParticles();
    }
    
    resize() {
        this.canvas.width = window.innerWidth;
        this.canvas.height = window.innerHeight;
    }
    
    createParticles() {
        this.particles = [];
        for (let i = 0; i < this.particleCount; i++) {
            this.particles.push({
                x: Math.random() * this.canvas.width,
                y: Math.random() * this.canvas.height,
                vx: (Math.random() - 0.5) * 0.8,
                vy: (Math.random() - 0.5) * 0.8,
                size: Math.random() * 3 + 1,
                opacity: Math.random() * 0.6 + 0.2,
                originalVx: (Math.random() - 0.5) * 0.8,
                originalVy: (Math.random() - 0.5) * 0.8,
                hue: Math.random() * 40 + 180, // Darker cyan to deep blue range
                connections: []
            });
        }
    }
    
    bindEvents() {
        document.addEventListener('mousemove', (e) => {
            this.mouseX = e.clientX;
            this.mouseY = e.clientY;
        });
        
        window.addEventListener('resize', () => {
            this.resize();
            this.createParticles();
        });
    }
    
    updateParticles() {
        this.particles.forEach((particle, index) => {
            // Mouse interaction
            const dx = this.mouseX - particle.x;
            const dy = this.mouseY - particle.y;
            const distance = Math.sqrt(dx * dx + dy * dy);
            
            if (distance < this.mouseRadius) {
                const force = (this.mouseRadius - distance) / this.mouseRadius;
                const angle = Math.atan2(dy, dx);
                particle.vx -= Math.cos(angle) * force * 0.5;
                particle.vy -= Math.sin(angle) * force * 0.5;
            } else {
                // Return to original velocity
                particle.vx += (particle.originalVx - particle.vx) * 0.02;
                particle.vy += (particle.originalVy - particle.vy) * 0.02;
            }
            
            // Update position
            particle.x += particle.vx;
            particle.y += particle.vy;
            
            // Wrap around edges
            if (particle.x < 0) particle.x = this.canvas.width;
            if (particle.x > this.canvas.width) particle.x = 0;
            if (particle.y < 0) particle.y = this.canvas.height;
            if (particle.y > this.canvas.height) particle.y = 0;
            
            // Find nearby particles for connections
            particle.connections = [];
            for (let j = index + 1; j < this.particles.length; j++) {
                const other = this.particles[j];
                const dist = Math.sqrt((particle.x - other.x) ** 2 + (particle.y - other.y) ** 2);
                if (dist < 120) {
                    particle.connections.push({
                        particle: other,
                        distance: dist
                    });
                }
            }
        });
    }
    
    drawParticles() {
        // Clear canvas
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
        
        // Draw connections first
        this.particles.forEach(particle => {
            particle.connections.forEach(connection => {
                const opacity = 1 - (connection.distance / 120);
                this.ctx.strokeStyle = `hsla(${particle.hue}, 100%, 50%, ${opacity * 0.3})`;
                this.ctx.lineWidth = 1;
                this.ctx.beginPath();
                this.ctx.moveTo(particle.x, particle.y);
                this.ctx.lineTo(connection.particle.x, connection.particle.y);
                this.ctx.stroke();
            });
        });
        
        // Draw particles
        this.particles.forEach(particle => {
            // Create gradient for particle
            const gradient = this.ctx.createRadialGradient(
                particle.x, particle.y, 0,
                particle.x, particle.y, particle.size * 2
            );
            gradient.addColorStop(0, `hsla(${particle.hue}, 100%, 40%, ${particle.opacity})`);
            gradient.addColorStop(1, `hsla(${particle.hue}, 100%, 20%, 0)`);
            
            this.ctx.fillStyle = gradient;
            this.ctx.beginPath();
            this.ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
            this.ctx.fill();
            
            // Add glow effect
            this.ctx.shadowBlur = 10;
            this.ctx.shadowColor = `hsl(${particle.hue}, 100%, 50%)`;
            this.ctx.fillStyle = `hsla(${particle.hue}, 100%, 30%, ${particle.opacity * 0.6})`;
            this.ctx.beginPath();
            this.ctx.arc(particle.x, particle.y, particle.size * 0.5, 0, Math.PI * 2);
            this.ctx.fill();
            this.ctx.shadowBlur = 0;
        });
        
        // Draw mouse interaction area
        if (this.mouseX && this.mouseY) {
            const gradient = this.ctx.createRadialGradient(
                this.mouseX, this.mouseY, 0,
                this.mouseX, this.mouseY, this.mouseRadius
            );
            gradient.addColorStop(0, 'rgba(0, 255, 255, 0.1)');
            gradient.addColorStop(1, 'rgba(0, 255, 255, 0)');
            
            this.ctx.fillStyle = gradient;
            this.ctx.beginPath();
            this.ctx.arc(this.mouseX, this.mouseY, this.mouseRadius, 0, Math.PI * 2);
            this.ctx.fill();
        }
    }
    
    animate() {
        this.updateParticles();
        this.drawParticles();
        requestAnimationFrame(() => this.animate());
    }
}

// Matrix Rain Effect
class MatrixRain {
    constructor() {
        this.container = document.getElementById('matrix-container');
        if (!this.container) return;
        
        this.drops = [];
        this.dropCount = 50;
        this.characters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789@#$%^&*()';
        
        this.init();
        this.animate();
    }
    
    init() {
        for (let i = 0; i < this.dropCount; i++) {
            this.createDrop();
        }
    }
    
    createDrop() {
        const drop = document.createElement('div');
        drop.className = 'matrix-rain';
        drop.textContent = this.getRandomCharacter();
        drop.style.left = Math.random() * 100 + '%';
        drop.style.animationDuration = (Math.random() * 3 + 2) + 's';
        drop.style.animationDelay = Math.random() * 2 + 's';
        drop.style.fontSize = (Math.random() * 10 + 10) + 'px';
        
        this.container.appendChild(drop);
        this.drops.push(drop);
        
        // Remove and recreate after animation
        setTimeout(() => {
            if (drop.parentNode) {
                drop.parentNode.removeChild(drop);
                const index = this.drops.indexOf(drop);
                if (index > -1) {
                    this.drops.splice(index, 1);
                }
            }
        }, 5000);
    }
    
    getRandomCharacter() {
        return this.characters[Math.floor(Math.random() * this.characters.length)];
    }
    
    animate() {
        // Continuously create new drops
        if (Math.random() < 0.1 && this.drops.length < this.dropCount) {
            this.createDrop();
        }
        
        // Update existing drops
        this.drops.forEach(drop => {
            if (Math.random() < 0.05) {
                drop.textContent = this.getRandomCharacter();
            }
        });
        
        setTimeout(() => this.animate(), 100);
    }
}

// Initialize particle systems after loading
document.addEventListener('DOMContentLoaded', function() {
    setTimeout(() => {
        window.particleSystem = new AdvancedParticleSystem();
        window.matrixRain = new MatrixRain();
    }, 4000);
});