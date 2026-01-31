// DOM Elements
const explodeBtn = document.getElementById('explodeBtn');
const buyBtn = document.getElementById('buyBtn');
const mainBuyBtn = document.getElementById('mainBuyBtn');
const copyBtn = document.getElementById('copyBtn');
const contractAddr = document.getElementById('contractAddr');
const copySuccess = document.getElementById('copySuccess');
const statNumbers = document.querySelectorAll('.stat-number');

// Sound System
class SoundSystem {
    constructor() {
        this.audioContext = null;
        this.sounds = {};
        this.initAudio();
    }

    initAudio() {
        try {
            window.AudioContext = window.AudioContext || window.webkitAudioContext;
            this.audioContext = new AudioContext();
            this.createSounds();
        } catch (e) {
            console.log('Audio not supported');
        }
    }

    createSounds() {
        // Explosion sound (from original)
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

        // Missile sound (from original)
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

        // Victory sound (from original)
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

        // Success sound
        this.sounds.success = () => {
            if (!this.audioContext) return;
            
            const oscillator = this.audioContext.createOscillator();
            const gainNode = this.audioContext.createGain();
            
            oscillator.connect(gainNode);
            gainNode.connect(this.audioContext.destination);
            
            oscillator.frequency.setValueAtTime(523.25, this.audioContext.currentTime);
            oscillator.frequency.setValueAtTime(659.25, this.audioContext.currentTime + 0.1);
            oscillator.frequency.setValueAtTime(783.99, this.audioContext.currentTime + 0.2);
            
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

// Effects System (from original)
class EffectsSystem {
    constructor() {
        this.explosionCount = 0;
        this.missileCount = 0;
    }

    createExplosion(x, y) {
        const explosion = document.createElement('div');
        explosion.className = 'explosion';
        explosion.style.left = x + 'px';
        explosion.style.top = y + 'px';
        
        document.body.appendChild(explosion);
        
        setTimeout(() => {
            explosion.remove();
        }, 1000);
        
        this.explosionCount++;
    }

    createMissile(side) {
        const missile = document.createElement('div');
        missile.className = `missile ${side}-missile`;
        missile.textContent = side === 'usa' ? '🚀' : '💥';
        
        const startX = side === 'usa' ? Math.random() * window.innerWidth * 0.3 : window.innerWidth * 0.7 + Math.random() * window.innerWidth * 0.3;
        missile.style.left = startX + 'px';
        missile.style.top = '-100px';
        
        document.body.appendChild(missile);
        
        setTimeout(() => {
            missile.remove();
            const endX = parseFloat(missile.style.left);
            const endY = window.innerHeight - 100;
            this.createExplosion(endX, endY);
        }, 3000);
        
        this.missileCount++;
    }

    createMultipleExplosions() {
        for (let i = 0; i < 10; i++) {
            setTimeout(() => {
                const x = Math.random() * window.innerWidth;
                const y = Math.random() * window.innerHeight;
                this.createExplosion(x, y);
                soundSystem.play('explosion');
            }, i * 100);
        }
    }

    launchWar() {
        // Launch multiple missiles (from original)
        for (let i = 0; i < 5; i++) {
            setTimeout(() => {
                const side = Math.random() > 0.5 ? 'usa' : 'iran';
                this.createMissile(side);
                soundSystem.play('missile');
            }, i * 200);
        }
        
        // Create random explosions (from original)
        for (let i = 0; i < 8; i++) {
            setTimeout(() => {
                const x = Math.random() * window.innerWidth;
                const y = Math.random() * window.innerHeight;
                this.createExplosion(x, y);
                soundSystem.play('explosion');
            }, i * 300);
        }
        
        // Screen shake effect
        document.body.classList.add('shake');
        setTimeout(() => {
            document.body.classList.remove('shake');
        }, 1000);
    }

    screenShake() {
        document.body.classList.add('shake');
        setTimeout(() => {
            document.body.classList.remove('shake');
        }, 500);
    }

    celebrate() {
        for (let i = 0; i < 5; i++) {
            setTimeout(() => {
                const x = Math.random() * window.innerWidth;
                const y = Math.random() * window.innerHeight * 0.5;
                this.createExplosion(x, y);
                soundSystem.play('victory');
            }, i * 200);
        }
    }
}

// Initialize systems
const soundSystem = new SoundSystem();
const effectsSystem = new EffectsSystem();

// Counter Animation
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
    const target = parseInt(stat.getAttribute('data-count'));
    animateCounter(stat, target);
});

// Explode Button
explodeBtn.addEventListener('click', function() {
    soundSystem.play('explosion');
    
    // Button animation
    this.style.transform = 'scale(0.95)';
    setTimeout(() => {
        this.style.transform = '';
    }, 100);
    
    // Launch war with original effects
    effectsSystem.launchWar();
    
    // Update stats
    updateRandomStats();
    
    // Play victory sound after war
    setTimeout(() => {
        soundSystem.play('victory');
    }, 2000);
});

// Buy Buttons
function handleBuyClick() {
    soundSystem.play('success');
    
    // Button animation
    this.style.transform = 'scale(0.95)';
    setTimeout(() => {
        this.style.transform = '';
    }, 100);
    
    // Open PumpFun
    const pumpFunUrl = `https://pump.fun/coin/${contractAddr.textContent}`;
    window.open(pumpFunUrl, '_blank');
    
    // Celebrate
    effectsSystem.celebrate();
}

buyBtn.addEventListener('click', handleBuyClick);
mainBuyBtn.addEventListener('click', handleBuyClick);

// Copy Contract
copyBtn.addEventListener('click', async function() {
    try {
        await navigator.clipboard.writeText(contractAddr.textContent);
        
        copySuccess.classList.add('show');
        soundSystem.play('click');
        
        setTimeout(() => {
            copySuccess.classList.remove('show');
        }, 2000);
        
        // Small celebration
        effectsSystem.createExplosion(
            this.getBoundingClientRect().left + 17,
            this.getBoundingClientRect().top - 20
        );
    } catch (err) {
        console.error('Copy failed:', err);
        
        // Fallback
        const textArea = document.createElement('textarea');
        textArea.value = contractAddr.textContent;
        document.body.appendChild(textArea);
        textArea.select();
        document.execCommand('copy');
        document.body.removeChild(textArea);
        
        copySuccess.classList.add('show');
        setTimeout(() => {
            copySuccess.classList.remove('show');
        }, 2000);
    }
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

// Observe elements
document.querySelectorAll('.about-card, .token-item, .step').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
});

// Ambient Effects
function startAmbientEffects() {
    setInterval(() => {
        if (Math.random() > 0.8) {
            const x = Math.random() * window.innerWidth;
            const y = Math.random() * window.innerHeight;
            effectsSystem.createExplosion(x, y);
            soundSystem.play('explosion');
        }
    }, 5000);
}

// Easter Egg: Konami Code
let konamiCode = [];
const konamiPattern = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];

document.addEventListener('keydown', (e) => {
    konamiCode.push(e.key);
    konamiCode = konamiCode.slice(-10);
    
    if (konamiCode.join(',') === konamiPattern.join(',')) {
        activateNuclearMode();
    }
});

function activateNuclearMode() {
    console.log('NUCLEAR MODE ACTIVATED!');
    
    // Massive explosion
    for (let i = 0; i < 50; i++) {
        setTimeout(() => {
            const x = Math.random() * window.innerWidth;
            const y = Math.random() * window.innerHeight;
            effectsSystem.createExplosion(x, y);
            soundSystem.play('explosion');
        }, i * 50);
    }
    
    // Screen effects
    document.body.style.animation = 'screenShake 2s ease-in-out';
    setTimeout(() => {
        document.body.style.animation = '';
    }, 2000);
    
    // Update stats massively
    statNumbers.forEach(stat => {
        const current = parseInt(stat.textContent.replace(/,/g, ''));
        const newValue = current + 10000;
        animateCounter(stat, newValue);
    });
}

// Mobile touch support
if ('ontouchstart' in window) {
    document.addEventListener('touchstart', function() {
        if (soundSystem.audioContext && soundSystem.audioContext.state === 'suspended') {
            soundSystem.audioContext.resume();
        }
    }, { once: true });
}

// Start ambient effects
startAmbientEffects();

console.log('IRANVSUSA Meme Coin Loaded! 💣🚀');
