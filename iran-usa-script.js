// DOM Elements
const warButton = document.getElementById('warButton');
const buyButton = document.getElementById('buyButton');
const copyContract = document.getElementById('copyContract');
const contractAddress = document.getElementById('contractAddress');
const copyFeedback = document.getElementById('copyFeedback');
const explosionContainer = document.getElementById('explosionContainer');
const missileContainer = document.getElementById('missileContainer');
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');
const navLinks = document.querySelectorAll('.nav-link');
const statNumbers = document.querySelectorAll('.stat-number');

// War Sound System
class WarSoundSystem {
    constructor() {
        this.audioContext = null;
        this.sounds = {};
        this.initAudio();
    }

    initAudio() {
        try {
            window.AudioContext = window.AudioContext || window.webkitAudioContext;
            this.audioContext = new AudioContext();
            this.createWarSounds();
        } catch (e) {
            console.log('Web Audio API not supported');
        }
    }

    createWarSounds() {
        // Explosion sound
        this.sounds.explosion = () => {
            if (!this.audioContext) return;
            
            const oscillator = this.audioContext.createOscillator();
            const gainNode = this.audioContext.createGain();
            
            oscillator.connect(gainNode);
            gainNode.connect(this.audioContext.destination);
            
            oscillator.frequency.setValueAtTime(100, this.audioContext.currentTime);
            oscillator.frequency.exponentialRampToValueAtTime(0.01, this.audioContext.currentTime + 0.5);
            
            gainNode.gain.setValueAtTime(0.3, this.audioContext.currentTime);
            gainNode.gain.exponentialRampToValueAtTime(0.01, this.audioContext.currentTime + 0.5);
            
            oscillator.start(this.audioContext.currentTime);
            oscillator.stop(this.audioContext.currentTime + 0.5);
        };

        // Missile sound
        this.sounds.missile = () => {
            if (!this.audioContext) return;
            
            const oscillator = this.audioContext.createOscillator();
            const gainNode = this.audioContext.createGain();
            
            oscillator.connect(gainNode);
            gainNode.connect(this.audioContext.destination);
            
            oscillator.frequency.setValueAtTime(800, this.audioContext.currentTime);
            oscillator.frequency.exponentialRampToValueAtTime(200, this.audioContext.currentTime + 0.3);
            
            gainNode.gain.setValueAtTime(0.2, this.audioContext.currentTime);
            gainNode.gain.exponentialRampToValueAtTime(0.01, this.audioContext.currentTime + 0.3);
            
            oscillator.start(this.audioContext.currentTime);
            oscillator.stop(this.audioContext.currentTime + 0.3);
        };

        // Click sound
        this.sounds.click = () => {
            if (!this.audioContext) return;
            
            const oscillator = this.audioContext.createOscillator();
            const gainNode = this.audioContext.createGain();
            
            oscillator.connect(gainNode);
            gainNode.connect(this.audioContext.destination);
            
            oscillator.frequency.setValueAtTime(1000, this.audioContext.currentTime);
            gainNode.gain.setValueAtTime(0.1, this.audioContext.currentTime);
            gainNode.gain.exponentialRampToValueAtTime(0.01, this.audioContext.currentTime + 0.1);
            
            oscillator.start(this.audioContext.currentTime);
            oscillator.stop(this.audioContext.currentTime + 0.1);
        };

        // Victory sound
        this.sounds.victory = () => {
            if (!this.audioContext) return;
            
            const oscillator = this.audioContext.createOscillator();
            const gainNode = this.audioContext.createGain();
            
            oscillator.connect(gainNode);
            gainNode.connect(this.audioContext.destination);
            
            oscillator.frequency.setValueAtTime(523.25, this.audioContext.currentTime); // C5
            oscillator.frequency.setValueAtTime(659.25, this.audioContext.currentTime + 0.1); // E5
            oscillator.frequency.setValueAtTime(783.99, this.audioContext.currentTime + 0.2); // G5
            
            gainNode.gain.setValueAtTime(0.2, this.audioContext.currentTime);
            gainNode.gain.exponentialRampToValueAtTime(0.01, this.audioContext.currentTime + 0.3);
            
            oscillator.start(this.audioContext.currentTime);
            oscillator.stop(this.audioContext.currentTime + 0.3);
        };
    }

    play(soundName) {
        if (this.sounds[soundName]) {
            this.sounds[soundName]();
        }
    }
}

// War Effects System
class WarEffectsSystem {
    constructor() {
        this.explosionCount = 0;
        this.missileCount = 0;
    }

    createExplosion(x, y) {
        const explosion = document.createElement('div');
        explosion.className = 'explosion';
        explosion.style.left = x + 'px';
        explosion.style.top = y + 'px';
        
        explosionContainer.appendChild(explosion);
        
        // Remove explosion after animation
        setTimeout(() => {
            explosion.remove();
        }, 1000);
        
        this.explosionCount++;
        this.updateExplosionCount();
    }

    createMissile(side) {
        const missile = document.createElement('div');
        missile.className = `missile ${side}-missile`;
        missile.textContent = side === 'usa' ? '🚀' : '💥';
        
        const startX = side === 'usa' ? Math.random() * window.innerWidth * 0.3 : window.innerWidth * 0.7 + Math.random() * window.innerWidth * 0.3;
        missile.style.left = startX + 'px';
        missile.style.top = '-100px';
        
        missileContainer.appendChild(missile);
        
        // Remove missile after animation
        setTimeout(() => {
            missile.remove();
            // Create explosion at landing point
            const endX = parseFloat(missile.style.left);
            const endY = window.innerHeight - 100;
            this.createExplosion(endX, endY);
        }, 3000);
        
        this.missileCount++;
    }

    updateExplosionCount() {
        const explosionStat = document.querySelector('[data-target="42069"]');
        if (explosionStat) {
            explosionStat.textContent = this.explosionCount;
        }
    }

    launchWar() {
        // Launch multiple missiles
        for (let i = 0; i < 5; i++) {
            setTimeout(() => {
                const side = Math.random() > 0.5 ? 'usa' : 'iran';
                this.createMissile(side);
                soundSystem.play('missile');
            }, i * 200);
        }
        
        // Create random explosions
        for (let i = 0; i < 8; i++) {
            setTimeout(() => {
                const x = Math.random() * window.innerWidth;
                const y = Math.random() * window.innerHeight;
                this.createExplosion(x, y);
                soundSystem.play('explosion');
            }, i * 300);
        }
        
        // Screen shake effect
        document.body.classList.add('war-shake');
        setTimeout(() => {
            document.body.classList.remove('war-shake');
        }, 1000);
    }
}

// Initialize systems
const soundSystem = new WarSoundSystem();
const warEffects = new WarEffectsSystem();

// Mobile Navigation Toggle
hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// Close mobile menu when clicking on a link
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    });
});

// War Button Functionality
warButton.addEventListener('click', function() {
    // Play war sound
    soundSystem.play('explosion');
    
    // Add button animation
    this.style.transform = 'scale(0.95)';
    setTimeout(() => {
        this.style.transform = '';
    }, 100);
    
    // Launch war effects
    warEffects.launchWar();
    
    // Update stats randomly
    updateRandomStats();
    
    // Play victory sound after war
    setTimeout(() => {
        soundSystem.play('victory');
    }, 2000);
});

// Buy Button Functionality
buyButton.addEventListener('click', function() {
    // Play click sound
    soundSystem.play('click');
    
    // Add button animation
    this.style.transform = 'scale(0.95)';
    setTimeout(() => {
        this.style.transform = '';
    }, 100);
    
    // Open PumpFun in new tab
    const pumpFunUrl = `https://pump.fun/coin/${contractAddress.textContent}`;
    window.open(pumpFunUrl, '_blank');
    
    // Launch a small celebration
    for (let i = 0; i < 3; i++) {
        setTimeout(() => {
            const x = Math.random() * window.innerWidth;
            const y = Math.random() * window.innerHeight * 0.5;
            warEffects.createExplosion(x, y);
            soundSystem.play('victory');
        }, i * 200);
    }
});

// Copy Contract Address Functionality
copyContract.addEventListener('click', async function() {
    try {
        // Copy to clipboard
        await navigator.clipboard.writeText(contractAddress.textContent);
        
        // Show feedback
        copyFeedback.classList.add('show');
        
        // Play success sound
        soundSystem.play('click');
        
        // Hide feedback after 2 seconds
        setTimeout(() => {
            copyFeedback.classList.remove('show');
        }, 2000);
        
        console.log('Contract address copied to clipboard');
    } catch (err) {
        console.error('Failed to copy contract address:', err);
        
        // Fallback for older browsers
        const textArea = document.createElement('textarea');
        textArea.value = contractAddress.textContent;
        document.body.appendChild(textArea);
        textArea.select();
        document.execCommand('copy');
        document.body.removeChild(textArea);
        
        // Show feedback
        copyFeedback.classList.add('show');
        setTimeout(() => {
            copyFeedback.classList.remove('show');
        }, 2000);
    }
});

// Animated Counter
function animateCounter(element, target) {
    const duration = 2000;
    const step = target / (duration / 16);
    let current = 0;
    
    const timer = setInterval(() => {
        current += step;
        if (current >= target) {
            current = target;
            clearInterval(timer);
        }
        element.textContent = Math.floor(current).toLocaleString();
    }, 16);
}

// Initialize counters
statNumbers.forEach(stat => {
    const target = parseInt(stat.getAttribute('data-target'));
    animateCounter(stat, target);
});

// Update Random Stats
function updateRandomStats() {
    statNumbers.forEach(stat => {
        const current = parseInt(stat.textContent.replace(/,/g, ''));
        const increase = Math.floor(Math.random() * 100) + 10;
        const newValue = current + increase;
        animateCounter(stat, newValue);
    });
}

// Ambient War Effects
function startAmbientWar() {
    setInterval(() => {
        if (Math.random() > 0.7) {
            const x = Math.random() * window.innerWidth;
            const y = Math.random() * window.innerHeight;
            warEffects.createExplosion(x, y);
            soundSystem.play('explosion');
        }
        
        if (Math.random() > 0.8) {
            const side = Math.random() > 0.5 ? 'usa' : 'iran';
            warEffects.createMissile(side);
            soundSystem.play('missile');
        }
    }, 5000);
}

// Screen shake CSS
const shakeStyle = document.createElement('style');
shakeStyle.textContent = `
    @keyframes war-shake {
        0%, 100% { transform: translateX(0); }
        10%, 30%, 50%, 70%, 90% { transform: translateX(-10px); }
        20%, 40%, 60%, 80% { transform: translateX(10px); }
    }
    
    .war-shake {
        animation: war-shake 1s ease-in-out;
    }
`;
document.head.appendChild(shakeStyle);

// Smooth Scrolling
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Intersection Observer for animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe elements for animation
document.querySelectorAll('.about-card, .token-card, .step').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
});

// Easter Egg: Konami Code for Super War
let konamiCode = [];
const konamiPattern = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];

document.addEventListener('keydown', (e) => {
    konamiCode.push(e.key);
    konamiCode = konamiCode.slice(-10);
    
    if (konamiCode.join(',') === konamiPattern.join(',')) {
        launchSuperWar();
    }
});

function launchSuperWar() {
    console.log('SUPER WAR ACTIVATED!');
    
    // Launch massive war
    for (let i = 0; i < 20; i++) {
        setTimeout(() => {
            const side = Math.random() > 0.5 ? 'usa' : 'iran';
            warEffects.createMissile(side);
            soundSystem.play('missile');
        }, i * 100);
    }
    
    for (let i = 0; i < 30; i++) {
        setTimeout(() => {
            const x = Math.random() * window.innerWidth;
            const y = Math.random() * window.innerHeight;
            warEffects.createExplosion(x, y);
            soundSystem.play('explosion');
        }, i * 150);
    }
    
    // Change background
    document.body.style.background = 'linear-gradient(45deg, #ff0000, #0000ff, #ff0000, #0000ff)';
    setTimeout(() => {
        document.body.style.background = '';
    }, 5000);
}

// Initialize ambient effects
startAmbientWar();

// Mobile touch optimizations
if ('ontouchstart' in window) {
    document.addEventListener('touchstart', function() {
        if (soundSystem.audioContext && soundSystem.audioContext.state === 'suspended') {
            soundSystem.audioContext.resume();
        }
    }, { once: true });
}

console.log('🇺🇸 vs 🇮🇷 War System Loaded! Ready for battle! 💣');
