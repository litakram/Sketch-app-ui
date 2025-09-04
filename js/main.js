// JavaScript principal pour la page d'accueil de Sketra

// Fonction pour aller à la page de dessin
function goToSketch() {
    // Créer un effet de transition fluide
    const button = event.target.closest('.cta-button');
    button.style.transform = 'scale(0.95)';
    
    setTimeout(() => {
        window.location.href = 'sketch.html';
    }, 200);
}

// Fonction pour aller à l'accueil
function goHome() {
    window.location.href = 'index.html';
}

// Navigation fluide entre les sections
document.addEventListener('DOMContentLoaded', function() {
    // Navigation smooth scroll
    const navLinks = document.querySelectorAll('.nav-link');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            
            if (targetId.startsWith('#')) {
                const targetSection = document.querySelector(targetId);
                if (targetSection) {
                    targetSection.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            }
        });
    });

    // Animation des éléments au scroll
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
            }
        });
    }, observerOptions);

    // Observer les cartes de service
    const serviceCards = document.querySelectorAll('.service-card');
    serviceCards.forEach(card => {
        observer.observe(card);
    });

    // Animation des personnages flottants
    animateFloatingCharacters();

    // Animation des particules
    createParticleSystem();

    // Gestion du formulaire de contact
    setupContactForm();

    // Animation du demo
    animateDemo();
});

// Animation des personnages flottants
function animateFloatingCharacters() {
    const characters = document.querySelectorAll('.character');
    
    characters.forEach((character, index) => {
        // Animation aléatoire pour chaque personnage
        const randomDelay = Math.random() * 2000;
        const randomDuration = 3000 + Math.random() * 2000;
        
        setTimeout(() => {
            character.style.animation = `characterFloat ${randomDuration}ms ease-in-out infinite`;
        }, randomDelay);
    });

    // Animation des icônes flottantes
    const floatingIcons = document.querySelectorAll('.floating-icon');
    floatingIcons.forEach((icon, index) => {
        icon.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px) scale(1.2)';
            this.style.boxShadow = '0 0 20px rgba(0, 245, 255, 0.8)';
        });
        
        icon.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
            this.style.boxShadow = 'none';
        });
    });
}

// Système de particules animées
function createParticleSystem() {
    const particlesContainer = document.querySelector('.particles');
    if (!particlesContainer) return;

    // Créer des particules supplémentaires
    for (let i = 0; i < 20; i++) {
        const particle = document.createElement('div');
        particle.className = 'dynamic-particle';
        particle.style.cssText = `
            position: absolute;
            width: ${Math.random() * 4 + 1}px;
            height: ${Math.random() * 4 + 1}px;
            background: ${getRandomNeonColor()};
            border-radius: 50%;
            left: ${Math.random() * 100}%;
            top: ${Math.random() * 100}%;
            animation: particleDrift ${10 + Math.random() * 20}s linear infinite;
            opacity: ${0.3 + Math.random() * 0.7};
        `;
        
        particlesContainer.appendChild(particle);
    }
}

// Couleurs néon aléatoires
function getRandomNeonColor() {
    const colors = [
        '#00f5ff',
        '#ff0080',
        '#8b5cf6',
        '#ffd700',
        '#ff4500',
        '#00ff00'
    ];
    return colors[Math.floor(Math.random() * colors.length)];
}

// Animation CSS dynamique pour les particules
const style = document.createElement('style');
style.textContent = `
    @keyframes particleDrift {
        0% {
            transform: translateY(100vh) translateX(-50px) rotate(0deg);
            opacity: 0;
        }
        10% {
            opacity: 1;
        }
        90% {
            opacity: 1;
        }
        100% {
            transform: translateY(-100px) translateX(50px) rotate(360deg);
            opacity: 0;
        }
    }
    
    .animate-in {
        animation: slideInUp 0.8s ease-out forwards;
    }
    
    @keyframes slideInUp {
        from {
            opacity: 0;
            transform: translateY(50px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
`;
document.head.appendChild(style);

// Configuration du formulaire de contact
function setupContactForm() {
    const form = document.querySelector('.form');
    if (!form) return;

    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const button = form.querySelector('.form-submit');
        const originalText = button.innerHTML;
        
        // Animation de chargement
        button.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Envoi en cours...';
        button.disabled = true;
        
        // Simuler l'envoi
        setTimeout(() => {
            button.innerHTML = '<i class="fas fa-check"></i> Message envoyé !';
            button.style.background = 'linear-gradient(135deg, #00ff00 0%, #00aa00 100%)';
            
            setTimeout(() => {
                button.innerHTML = originalText;
                button.disabled = false;
                button.style.background = 'var(--gradient-main)';
                form.reset();
            }, 2000);
        }, 1500);
    });

    // Animation des champs de saisie
    const inputs = form.querySelectorAll('.form-input');
    inputs.forEach(input => {
        input.addEventListener('focus', function() {
            this.parentElement.classList.add('focused');
            const glow = this.parentElement.querySelector('.input-glow');
            if (glow) {
                glow.style.opacity = '0.3';
            }
        });
        
        input.addEventListener('blur', function() {
            this.parentElement.classList.remove('focused');
            const glow = this.parentElement.querySelector('.input-glow');
            if (glow) {
                glow.style.opacity = '0';
            }
        });
    });
}

// Animation de la démo
function animateDemo() {
    const demoSketch = document.querySelector('.demo-sketch');
    const demoResult = document.querySelector('.animated-character');
    
    if (!demoSketch || !demoResult) return;

    let isAnimating = false;

    function startDemoAnimation() {
        if (isAnimating) return;
        isAnimating = true;

        // Phase 1: Croquis actif
        demoSketch.style.borderColor = '#00f5ff';
        demoSketch.style.boxShadow = '0 0 20px rgba(0, 245, 255, 0.5)';
        
        setTimeout(() => {
            // Phase 2: Transformation
            demoResult.style.transform = 'scale(1.2) rotate(180deg)';
            demoResult.style.boxShadow = '0 0 30px rgba(255, 0, 128, 0.8)';
            
            setTimeout(() => {
                // Phase 3: Retour au calme
                demoSketch.style.borderColor = '#a1a1aa';
                demoSketch.style.boxShadow = 'none';
                demoResult.style.transform = 'scale(1) rotate(0deg)';
                demoResult.style.boxShadow = 'none';
                
                isAnimating = false;
            }, 1500);
        }, 1000);
    }

    // Démarrer l'animation automatiquement
    setInterval(startDemoAnimation, 5000);
}

// Gestion des effets de survol des cartes
document.addEventListener('DOMContentLoaded', function() {
    const serviceCards = document.querySelectorAll('.service-card');
    
    serviceCards.forEach(card => {
        const cardGlow = card.querySelector('.card-glow');
        
        card.addEventListener('mouseenter', function() {
            if (cardGlow) {
                cardGlow.style.opacity = '0.15';
            }
            this.style.transform = 'translateY(-15px) scale(1.02)';
        });
        
        card.addEventListener('mouseleave', function() {
            if (cardGlow) {
                cardGlow.style.opacity = '0';
            }
            this.style.transform = 'translateY(0) scale(1)';
        });
    });
});

// Animation du bouton CTA au survol
document.addEventListener('DOMContentLoaded', function() {
    const ctaButton = document.querySelector('.cta-button');
    
    if (ctaButton) {
        ctaButton.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-5px) scale(1.05)';
            
            // Créer des étincelles
            createSparkles(this);
        });
        
        ctaButton.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    }
});

// Créer des étincelles autour du bouton
function createSparkles(element) {
    const rect = element.getBoundingClientRect();
    
    for (let i = 0; i < 6; i++) {
        const sparkle = document.createElement('div');
        sparkle.style.cssText = `
            position: fixed;
            width: 4px;
            height: 4px;
            background: ${getRandomNeonColor()};
            border-radius: 50%;
            pointer-events: none;
            z-index: 1000;
            left: ${rect.left + Math.random() * rect.width}px;
            top: ${rect.top + Math.random() * rect.height}px;
            animation: sparkleEffect 1s ease-out forwards;
        `;
        
        document.body.appendChild(sparkle);
        
        setTimeout(() => {
            if (sparkle.parentNode) {
                sparkle.parentNode.removeChild(sparkle);
            }
        }, 1000);
    }
}

// Animation CSS pour les étincelles
const sparkleStyle = document.createElement('style');
sparkleStyle.textContent = `
    @keyframes sparkleEffect {
        0% {
            transform: scale(0) rotate(0deg);
            opacity: 1;
        }
        50% {
            transform: scale(1) rotate(180deg);
            opacity: 1;
        }
        100% {
            transform: scale(0) rotate(360deg);
            opacity: 0;
        }
    }
`;
document.head.appendChild(sparkleStyle);

// Gestion des liens sociaux
document.addEventListener('DOMContentLoaded', function() {
    const socialLinks = document.querySelectorAll('.social-link');
    
    socialLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Animation de clic
            this.style.transform = 'scale(0.9)';
            this.style.background = 'rgba(0, 245, 255, 0.3)';
            
            setTimeout(() => {
                this.style.transform = 'scale(1)';
                this.style.background = 'rgba(0, 245, 255, 0.1)';
                
                // Simuler l'ouverture du lien
                showNotification('Lien vers les réseaux sociaux !', 'info');
            }, 150);
        });
    });
});

// Système de notifications
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: var(--bg-panel);
        color: var(--text-white);
        padding: 1rem 1.5rem;
        border-radius: 10px;
        border: 1px solid var(--primary-neon);
        box-shadow: var(--shadow-glow);
        z-index: 2000;
        transform: translateX(100%);
        transition: transform 0.3s ease;
        max-width: 300px;
    `;
    
    notification.textContent = message;
    document.body.appendChild(notification);
    
    // Animer l'apparition
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);
    
    // Disparition automatique
    setTimeout(() => {
        notification.style.transform = 'translateX(100%)';
        setTimeout(() => {
            if (notification.parentNode) {
                notification.parentNode.removeChild(notification);
            }
        }, 300);
    }, 3000);
}

// Gestion des feature tags interactifs
document.addEventListener('DOMContentLoaded', function() {
    const featureTags = document.querySelectorAll('.feature-tag');
    
    featureTags.forEach(tag => {
        tag.addEventListener('mouseenter', function() {
            this.style.transform = 'scale(1.1)';
            this.style.boxShadow = '0 0 20px rgba(0, 245, 255, 0.6)';
            this.style.background = 'rgba(0, 245, 255, 0.2)';
        });
        
        tag.addEventListener('mouseleave', function() {
            this.style.transform = 'scale(1)';
            this.style.boxShadow = 'none';
            this.style.background = 'rgba(0, 245, 255, 0.1)';
        });
    });
});

// Animation de typing pour le titre
function createTypingEffect() {
    const titleLines = document.querySelectorAll('.title-line');
    
    titleLines.forEach((line, index) => {
        const text = line.textContent;
        line.textContent = '';
        line.style.opacity = '1';
        
        setTimeout(() => {
            let charIndex = 0;
            const typingInterval = setInterval(() => {
                line.textContent += text[charIndex];
                charIndex++;
                
                if (charIndex >= text.length) {
                    clearInterval(typingInterval);
                }
            }, 100);
        }, index * 1000);
    });
}

// Gestion du scroll indicator
document.addEventListener('DOMContentLoaded', function() {
    const scrollIndicator = document.querySelector('.scroll-indicator');
    
    if (scrollIndicator) {
        scrollIndicator.addEventListener('click', function() {
            const serviceSection = document.querySelector('#service');
            if (serviceSection) {
                serviceSection.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
        
        // Masquer l'indicateur après le scroll
        window.addEventListener('scroll', function() {
            if (window.scrollY > 100) {
                scrollIndicator.style.opacity = '0';
                scrollIndicator.style.transform = 'translateX(-50%) translateY(20px)';
            } else {
                scrollIndicator.style.opacity = '1';
                scrollIndicator.style.transform = 'translateX(-50%) translateY(0)';
            }
        });
    }
});

// Performance optimization
document.addEventListener('DOMContentLoaded', function() {
    // Lazy loading pour les animations coûteuses
    let animationsEnabled = true;
    
    // Détecter si l'utilisateur préfère moins d'animations
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        animationsEnabled = false;
        document.body.classList.add('reduced-motion');
    }
    
    // Optimisation des performances sur mobile
    if (window.innerWidth < 768) {
        // Réduire le nombre de particules sur mobile
        const particles = document.querySelectorAll('.dynamic-particle');
        particles.forEach((particle, index) => {
            if (index > 10) {
                particle.remove();
            }
        });
    }
});

// Console log créatif pour les développeurs
console.log(`
🚀 Bienvenue dans Sketra ! 🚀
     
    ╔══════════════════════════════════╗
    ║        SKETRA - IA CREATIVE      ║
    ║                                  ║
    ║   Transformez vos croquis en     ║
    ║   œuvres d'art animées avec      ║
    ║   l'intelligence artificielle    ║
    ║                                  ║
    ║   🎨 Outils professionnels       ║
    ║   ⚡ Animations temps réel        ║
    ║   🤖 IA révolutionnaire          ║
    ║                                  ║
    ╚══════════════════════════════════╝
    
Prêt à créer quelque chose d'extraordinaire ?
Cliquez sur "Commencer à Créer" ! ✨
`);

// Détection des capacités du navigateur
document.addEventListener('DOMContentLoaded', function() {
    const canvas = document.createElement('canvas');
    const gl = canvas.getContext('webgl') || canvas.getContext('experimental-webgl');
    
    if (!gl) {
        console.warn('WebGL non supporté - certaines animations peuvent être limitées');
    }
    
    // Vérifier le support des animations CSS
    const testElement = document.createElement('div');
    testElement.style.animation = 'test 1s';
    
    if (!testElement.style.animation) {
        console.warn('Animations CSS limitées sur ce navigateur');
        document.body.classList.add('no-animations');
    }
});