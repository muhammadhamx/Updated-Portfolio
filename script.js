// Loading Screen
window.addEventListener('load', () => {
    const loadingScreen = document.getElementById('loadingScreen');
    const loadingProgress = document.getElementById('loadingProgress');

    let progress = 0;
    const interval = setInterval(() => {
        progress += 5;
        loadingProgress.style.width = progress + '%';

        if (progress >= 100) {
            clearInterval(interval);
            setTimeout(() => {
                loadingScreen.style.opacity = '0';
                setTimeout(() => {
                    loadingScreen.style.display = 'none';
                    // Initialize animations after loading
                    initAnimations();
                }, 1000);
            }, 500);
        }
    }, 100);
});

// Custom Cursor
const cursor = document.querySelector('.cursor');
const cursorFollower = document.querySelector('.cursor-follower');

document.addEventListener('mousemove', (e) => {
    cursor.style.left = e.clientX + 'px';
    cursor.style.top = e.clientY + 'px';

    setTimeout(() => {
        cursorFollower.style.left = e.clientX + 'px';
        cursorFollower.style.top = e.clientY + 'px';
    }, 100);
});

// Cursor effects on hover
const hoverElements = document.querySelectorAll('a, button, .project-card, .skill-card, .contact-item, .timeline-content, .education-card, .nav-toggle, .nav-close, .nav-dot');

hoverElements.forEach(element => {
    element.addEventListener('mouseenter', () => {
        cursor.classList.add('cursor-grow');
    });

    element.addEventListener('mouseleave', () => {
        cursor.classList.remove('cursor-grow');
    });
});

// Navigation Toggle
const navToggle = document.getElementById('navToggle');
const navMenu = document.getElementById('navMenu');
const navClose = document.getElementById('navClose');

navToggle.addEventListener('click', () => {
    navMenu.classList.add('active');
});

navClose.addEventListener('click', () => {
    navMenu.classList.remove('active');
});

// Close menu when clicking on a link
const navLinks = document.querySelectorAll('.nav-menu a');
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
    });
});

// Particle Canvas Background
const canvas = document.getElementById('particleCanvas');
const ctx = canvas.getContext('2d');

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

const particles = [];
const particleCount = 100;
const connectionDistance = 150;
const mouseRadius = 100;

let mouse = {
    x: null,
    y: null
};

window.addEventListener('mousemove', (e) => {
    mouse.x = e.x;
    mouse.y = e.y;
});

window.addEventListener('resize', () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
});

class Particle {
    constructor() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.size = Math.random() * 3 + 1;
        this.speedX = Math.random() * 3 - 1.5;
        this.speedY = Math.random() * 3 - 1.5;
        this.color = `hsl(${Math.random() * 360}, 70%, 60%)`;
    }

    update() {
        this.x += this.speedX;
        this.y += this.speedY;

        // Bounce off edges
        if (this.x < 0 || this.x > canvas.width) {
            this.speedX = -this.speedX;
        }
        if (this.y < 0 || this.y > canvas.height) {
            this.speedY = -this.speedY;
        }

        // Mouse interaction
        if (mouse.x != null && mouse.y != null) {
            const dx = mouse.x - this.x;
            const dy = mouse.y - this.y;
            const distance = Math.sqrt(dx * dx + dy * dy);

            if (distance < mouseRadius) {
                const force = (mouseRadius - distance) / mouseRadius;
                const angle = Math.atan2(dy, dx);
                this.x -= Math.cos(angle) * force * 5;
                this.y -= Math.sin(angle) * force * 5;
            }
        }
    }

    draw() {
        ctx.fillStyle = this.color;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
    }
}

// Create particles
for (let i = 0; i < particleCount; i++) {
    particles.push(new Particle());
}

// Connect particles
function connectParticles() {
    for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
            const dx = particles[i].x - particles[j].x;
            const dy = particles[i].y - particles[j].y;
            const distance = Math.sqrt(dx * dx + dy * dy);

            if (distance < connectionDistance) {
                const opacity = 1 - (distance / connectionDistance);
                ctx.strokeStyle = `rgba(0, 212, 255, ${opacity})`;
                ctx.lineWidth = 1;
                ctx.beginPath();
                ctx.moveTo(particles[i].x, particles[i].y);
                ctx.lineTo(particles[j].x, particles[j].y);
                ctx.stroke();
            }
        }
    }
}

// Animation loop
function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    for (let i = 0; i < particles.length; i++) {
        particles[i].update();
        particles[i].draw();
    }

    connectParticles();
    requestAnimationFrame(animate);
}

animate();

// Progress Bar
const progressBar = document.getElementById('progressBar');
const scrollContainer = document.getElementById('scrollContainer');

scrollContainer.addEventListener('scroll', () => {
    const scrollHeight = scrollContainer.scrollHeight - scrollContainer.clientHeight;
    const scrollPercentage = (scrollContainer.scrollTop / scrollHeight) * 100;
    progressBar.style.width = scrollPercentage + '%';

    // Update navigation dots
    updateNavDots();

    // Trigger animations on scroll
    triggerAnimations();
});

// Navigation Dots
const navDots = document.querySelectorAll('.nav-dot');
const sections = document.querySelectorAll('section');

function updateNavDots() {
    const scrollPosition = scrollContainer.scrollTop + 200;

    sections.forEach((section, index) => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.offsetHeight;

        if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
            navDots.forEach(dot => dot.classList.remove('active'));
            navDots[index].classList.add('active');
        }
    });
}

// Navigation dots click
navDots.forEach((dot, index) => {
    dot.addEventListener('click', () => {
        const targetSection = sections[index];
        scrollContainer.scrollTo({
            top: targetSection.offsetTop,
            behavior: 'smooth'
        });
    });
});

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();

        const targetId = this.getAttribute('href');
        const targetSection = document.querySelector(targetId);

        if (targetSection) {
            scrollContainer.scrollTo({
                top: targetSection.offsetTop,
                behavior: 'smooth'
            });
        }
    });
});

// Initialize animations
function initAnimations() {
    // Animate hero section
    const heroContent = document.querySelector('.hero-content');
    const heroButtons = document.querySelector('.hero-buttons');

    setTimeout(() => {
        heroContent.classList.add('animate');
    }, 300);

    setTimeout(() => {
        heroButtons.classList.add('animate');
    }, 600);

    // Trigger initial animations
    triggerAnimations();
}

// Trigger animations on scroll
function triggerAnimations() {
    const animatedElements = document.querySelectorAll('.section-title, .about, .about-img, .about-text, .info-list li, .skill-card, .project-card, .timeline, .timeline-item, .education-card, .contact-item, footer, .social-links a, footer p');

    animatedElements.forEach(element => {
        const elementPosition = element.getBoundingClientRect().top;
        const screenPosition = window.innerHeight / 1.2;

        if (elementPosition < screenPosition) {
            element.classList.add('animate');

            // Animate list items in skill cards
            if (element.classList.contains('skill-card')) {
                const listItems = element.querySelectorAll('li');
                listItems.forEach(item => {
                    item.classList.add('animate');
                });
            }
        }
    });
}

// Header scroll effect
scrollContainer.addEventListener('scroll', () => {
    const header = document.querySelector('header');
    if (scrollContainer.scrollTop > 50) {
        header.style.background = 'rgba(10, 10, 26, 0.95)';
    } else {
        header.style.background = 'linear-gradient(to bottom, rgba(10, 10, 26, 0.8), transparent)';
    }
});

// Parallax effect for floating elements
const floatingElements = document.querySelectorAll('.floating-element');

scrollContainer.addEventListener('scroll', () => {
    const scrollPosition = scrollContainer.scrollTop;

    floatingElements.forEach(element => {
        const speed = element.dataset.speed || 0.5;
        element.style.transform = `translateY(${scrollPosition * speed}px)`;
    });
});