// Enhanced animations and interactions
document.addEventListener('DOMContentLoaded', function() {
    
    // Create floating particles
    createParticles();
    
    // Initialize skill progress bars
    initSkillBars();
    
    // Initialize language levels
    initLanguageLevels();
    
    // Scroll animations
    initScrollAnimations();
    
    // Mouse trail effect
    initMouseTrail();
    
    // Typing effect for name
    typeWriterEffect();
    
    // Parallax effect
    initParallax();
});

function createParticles() {
    const particlesContainer = document.getElementById('particles');
    for (let i = 0; i < 30; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        particle.style.left = Math.random() * 100 + '%';
        particle.style.width = particle.style.height = (Math.random() * 8 + 2) + 'px';
        particle.style.animationDelay = Math.random() * 8 + 's';
        particle.style.animationDuration = (Math.random() * 5 + 6) + 's';
        particlesContainer.appendChild(particle);
    }
}

function initSkillBars() {
    const skills = document.querySelectorAll('.skills-list li[data-skill]');
    skills.forEach(skill => {
        const skillLevel = skill.getAttribute('data-skill');
        skill.style.setProperty('--skill-level', `${skillLevel}%`);
        
        skill.addEventListener('mouseenter', () => {
            skill.style.background = 'linear-gradient(90deg, #fff, transparent)';
        });
        
        skill.addEventListener('mouseleave', () => {
            skill.style.background = '';
        });
    });
}

function initLanguageLevels() {
    const languages = document.querySelectorAll('.lang-item[data-level]');
    languages.forEach(lang => {
        const level = lang.getAttribute('data-level');
        lang.innerHTML += `<span class="level">${level}%</span>`;
        
        lang.addEventListener('mouseenter', function() {
            this.style.background = 'linear-gradient(135deg, #fff, rgba(255,255,255,0.5))';
        });
        
        lang.addEventListener('mouseleave', function() {
            this.style.background = '';
        });
    });
}

function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
            }
        });
    }, observerOptions);
    
    document.querySelectorAll('.section').forEach(el => {
        observer.observe(el);
    });
}

function initMouseTrail() {
    document.addEventListener('mousemove', (e) => {
        const spark = document.createElement('div');
        spark.className = 'mouse-spark';
        spark.style.left = (e.clientX - 10) + 'px';
        spark.style.top = (e.clientY - 10) + 'px';
        document.body.appendChild(spark);
        
        setTimeout(() => {
            spark.remove();
        }, 500);
    });
}

function typeWriterEffect() {
    const name = document.querySelector('.name');
    const text = name.textContent;
    name.textContent = '';
    
    let i = 0;
    function type() {
        if (i < text.length) {
            name.textContent += text.charAt(i);
            i++;
            setTimeout(type, 100);
        }
    }
    setTimeout(type, 500);
}

function initParallax() {
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        const parallax = document.querySelector('.header');
        const speed = scrolled * 0.5;
        parallax.style.transform = `translateY(${speed}px)`;
    });
}

// Add CSS for mouse spark (injected dynamically)
const style = document.createElement('style');
style.textContent = `
    .mouse-spark {
        position: fixed;
        width: 6px;
        height: 6px;
        background: radial-gradient(circle, rgba(255,255,255,0.8), transparent);
        border-radius: 50%;
        pointer-events: none;
        z-index: 9999;
        animation: spark 0.5s ease-out forwards;
    }
    
    @keyframes spark {
        0% {
            transform: scale(0) rotate(0deg);
            opacity: 1;
        }
        100% {
            transform: scale(2) rotate(180deg);
            opacity: 0;
        }
    }
    
    .level {
        position: absolute;
        right: 15px;
        top: 50%;
        transform: translateY(-50%);
        font-size: 0.8em;
        opacity: 0;
        transition: opacity 0.3s ease;
    }
    
    .lang-item:hover .level {
        opacity: 1;
    }
`;
document.head.appendChild(style);

// Continuous floating animation for hobby cards
setInterval(() => {
    document.querySelectorAll('.hobby-card').forEach((card, index) => {
        card.style.transform += ` translateY(${Math.sin(Date.now() * 0.001 + index) * 3}px)`;
    });
}, 50);
