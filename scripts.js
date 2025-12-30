// Smooth scroll
document.querySelectorAll('nav a').forEach(link => {
    link.addEventListener('click', function(e){
        e.preventDefault();
        document.querySelector(this.getAttribute('href')).scrollIntoView({behavior:'smooth'});
    });
});

// Fade-in sections on scroll
const faders = document.querySelectorAll('.fade-in');
window.addEventListener('scroll', checkFade);
function checkFade() {
    faders.forEach(fader => {
        const top = fader.getBoundingClientRect().top;
        const screen = window.innerHeight / 1.2;
        if(top < screen){
            fader.classList.add('show');
        }
    });
}

// Skill bar animation
const skills = document.querySelectorAll('.skill span');
const skillPercents = document.querySelectorAll('.skill .percent');
window.addEventListener('scroll', animateSkills);
function animateSkills() {
    const skillsSection = document.getElementById('skills').getBoundingClientRect().top;
    if(window.innerHeight > skillsSection){
        skills.forEach((skill, index) => {
            const target = skill.getAttribute('data-percent');
            let width = 0;
            const interval = setInterval(()=>{
                if(width >= target) clearInterval(interval);
                skill.style.width = width + '%';
                skillPercents[index].textContent = width + '%';
                width++;
            }, 20);
        });
        window.removeEventListener('scroll', animateSkills);
    }
}

// Contact form submit
document.getElementById('contactForm').addEventListener('submit', function(e){
    e.preventDefault();
    alert('Thank you! I will get back to you soon.');
    this.reset();
});

// Particle.js initialization
particlesJS('particles-js', {
    "particles": {
        "number": {"value": 80},
        "color": {"value": "#ff6b6b"},
        "shape": {"type": "circle"},
        "opacity": {"value": 0.5},
        "size": {"value": 3},
        "line_linked": {"enable": true,"distance": 150,"color": "#ff6b6b","opacity": 0.4,"width": 1},
        "move": {"enable": true,"speed": 2}
    },
    "interactivity": {
        "detect_on": "canvas",
        "events": {
            "onhover": {"enable": true,"mode": "repulse"},
            "onclick": {"enable": true,"mode": "push"}
        }
    }
});
