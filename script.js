// Premium Responsive Navbar Control Nodes
const menuBtn = document.querySelector('.menu-btn');
const navbar = document.querySelector('nav');
const menuIcon = menuBtn.querySelector('i');

menuBtn.addEventListener('click', () => {
    navbar.classList.toggle('active');
    if(navbar.classList.contains('active')) {
        menuIcon.className = 'fas fa-xmark';
    } else {
        menuIcon.className = 'fas fa-bars';
    }
});

// Dynamic Scroll Track Links Updates
const sections = document.querySelectorAll('section');
const navLinks = document.querySelectorAll('.nav-link');

window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (pageYOffset >= (sectionTop - 160)) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href').includes(current)) {
            link.classList.add('active');
        }
    });
    
    // Auto collapse navbar layout parameters on interaction scroll
    if(navbar.classList.contains('active')) {
        navbar.classList.remove('active');
        menuIcon.className = 'fas fa-bars';
    }
});

// ScrollReveal UI Animation Layout Matrix Configuration
ScrollReveal({
    reset: false,
    distance: '40px',
    duration: 1400,
    delay: 100,
    viewFactor: 0.15
});

ScrollReveal().reveal('.welcome-badge, .section-title', { origin: 'top' });
ScrollReveal().reveal('.hero-content h1, .about-text-card, .timeline-block', { origin: 'left' });
ScrollReveal().reveal('.hero-image-wrapper, .skill-premium-card', { origin: 'bottom', interval: 100 });
ScrollReveal().reveal('.project-premium-card', { origin: 'right', interval: 120 });
