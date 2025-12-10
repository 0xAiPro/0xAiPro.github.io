// ===== Particle System =====
function createParticles() {
    const container = document.getElementById('particles');
    const particleCount = 50;

    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        particle.style.left = Math.random() * 100 + '%';
        particle.style.animationDelay = Math.random() * 15 + 's';
        particle.style.animationDuration = (Math.random() * 10 + 10) + 's';
        
        // Random colors
        const colors = ['#00ffff', '#ff00ff', '#ffff00'];
        particle.style.background = colors[Math.floor(Math.random() * colors.length)];
        particle.style.boxShadow = `0 0 ${Math.random() * 10 + 5}px ${particle.style.background}`;
        
        container.appendChild(particle);
    }
}

// ===== Glitch Effect Enhancement =====
function randomGlitch() {
    const glitchElement = document.querySelector('.glitch');
    
    setInterval(() => {
        if (Math.random() > 0.95) {
            glitchElement.style.animation = 'none';
            setTimeout(() => {
                glitchElement.style.animation = '';
            }, 100);
        }
    }, 100);
}

// ===== Cursor Trail Effect =====
function createCursorTrail() {
    const trail = [];
    const trailLength = 10;

    document.addEventListener('mousemove', (e) => {
        const dot = document.createElement('div');
        dot.style.cssText = `
            position: fixed;
            width: 4px;
            height: 4px;
            background: #00ffff;
            border-radius: 50%;
            pointer-events: none;
            z-index: 9999;
            left: ${e.clientX}px;
            top: ${e.clientY}px;
            box-shadow: 0 0 10px #00ffff;
            transition: opacity 0.5s, transform 0.5s;
        `;
        document.body.appendChild(dot);
        trail.push(dot);

        setTimeout(() => {
            dot.style.opacity = '0';
            dot.style.transform = 'scale(0)';
        }, 10);

        setTimeout(() => {
            dot.remove();
            trail.shift();
        }, 500);

        // Limit trail length
        if (trail.length > trailLength) {
            const oldDot = trail.shift();
            oldDot.remove();
        }
    });
}

// ===== Terminal Typing Effect =====
function initTerminalEffects() {
    const outputLines = document.querySelectorAll('.output-line');
    
    // Add hover effect to terminal lines
    outputLines.forEach(line => {
        line.addEventListener('mouseenter', () => {
            line.style.textShadow = '0 0 10px rgba(0, 255, 255, 0.5)';
        });
        line.addEventListener('mouseleave', () => {
            line.style.textShadow = 'none';
        });
    });
}

// ===== Card Hover Sound Effect (Visual) =====
function initCardEffects() {
    const cards = document.querySelectorAll('.info-card');
    
    cards.forEach(card => {
        card.addEventListener('mouseenter', () => {
            // Add a brief flash effect
            card.style.filter = 'brightness(1.2)';
            setTimeout(() => {
                card.style.filter = '';
            }, 100);
        });
    });
}

// ===== Button Ripple Effect =====
function initButtonEffects() {
    const btn = document.querySelector('.cyber-btn');
    
    btn.addEventListener('click', (e) => {
        const ripple = document.createElement('span');
        const rect = btn.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        ripple.style.cssText = `
            position: absolute;
            width: 0;
            height: 0;
            background: rgba(255, 255, 255, 0.5);
            border-radius: 50%;
            transform: translate(-50%, -50%);
            left: ${x}px;
            top: ${y}px;
            animation: ripple 0.6s ease-out;
            pointer-events: none;
        `;
        
        btn.appendChild(ripple);
        
        setTimeout(() => ripple.remove(), 600);
    });
}

// ===== Add Ripple Animation =====
const style = document.createElement('style');
style.textContent = `
    @keyframes ripple {
        to {
            width: 300px;
            height: 300px;
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// ===== Random Glitch Lines =====
function createGlitchLine() {
    const line = document.createElement('div');
    line.style.cssText = `
        position: fixed;
        left: 0;
        width: 100%;
        height: 2px;
        background: linear-gradient(90deg, transparent, #00ffff, #ff00ff, transparent);
        z-index: 1000;
        pointer-events: none;
        top: ${Math.random() * 100}%;
        animation: glitchLine 0.1s ease-out;
    `;
    document.body.appendChild(line);
    
    setTimeout(() => line.remove(), 100);
}

// Add glitch line animation
const glitchLineStyle = document.createElement('style');
glitchLineStyle.textContent = `
    @keyframes glitchLine {
        0% { opacity: 1; transform: scaleX(0); }
        50% { opacity: 1; transform: scaleX(1); }
        100% { opacity: 0; transform: scaleX(1); }
    }
`;
document.head.appendChild(glitchLineStyle);

// Random glitch lines
setInterval(() => {
    if (Math.random() > 0.97) {
        createGlitchLine();
    }
}, 100);

// ===== Initialize =====
document.addEventListener('DOMContentLoaded', () => {
    createParticles();
    randomGlitch();
    createCursorTrail();
    initTerminalEffects();
    initCardEffects();
    initButtonEffects();
    
    // Add loaded class for animations
    document.body.classList.add('loaded');
    
    console.log('%c Welcome to 0xAi\'s space! ', 'background: linear-gradient(90deg, #00ffff, #ff00ff); color: #000; font-size: 20px; font-weight: bold; padding: 10px;');
});
