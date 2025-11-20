// ====================================
// FUTURISTIC PORTFOLIO - JAVASCRIPT
// ====================================

// ====================================
// ANIMATED GRAPH BACKGROUND
// ====================================

const graphCanvas = document.getElementById('graph-background');
const ctx = graphCanvas ? graphCanvas.getContext('2d') : null;

if (ctx) {
    // Set canvas size
    function resizeCanvas() {
        graphCanvas.width = window.innerWidth;
        graphCanvas.height = window.innerHeight;
    }
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    // Graph configuration
    const graphs = [
        { 
            offset: 0, 
            speed: 0.5, 
            amplitude: 60, 
            frequency: 0.015,
            yPosition: 0.3,
            glowPoints: []
        },
        { 
            offset: 0, 
            speed: 0.7, 
            amplitude: 80, 
            frequency: 0.012,
            yPosition: 0.5,
            glowPoints: []
        },
        { 
            offset: 0, 
            speed: 0.4, 
            amplitude: 50, 
            frequency: 0.02,
            yPosition: 0.7,
            glowPoints: []
        }
    ];

    // Initialize glow points for each graph
    graphs.forEach(graph => {
        const numPoints = 3;
        for (let i = 0; i < numPoints; i++) {
            graph.glowPoints.push({
                x: (graphCanvas.width / numPoints) * i,
                intensity: Math.random()
            });
        }
    });

    // Animation function
    function animateGraph() {
        // Clear canvas with fade effect for smooth trails
        ctx.fillStyle = 'rgba(0, 0, 0, 0.05)';
        ctx.fillRect(0, 0, graphCanvas.width, graphCanvas.height);

        graphs.forEach(graph => {
            // Draw the line graph
            ctx.beginPath();
            ctx.strokeStyle = 'rgba(255, 255, 255, 0.6)';
            ctx.lineWidth = 1.5;
            
            let firstPoint = true;
            for (let x = 0; x < graphCanvas.width + 50; x += 5) {
                // Calculate wave using multiple sine waves for complexity
                const y1 = Math.sin((x + graph.offset) * graph.frequency) * graph.amplitude;
                const y2 = Math.sin((x + graph.offset) * graph.frequency * 1.5 + 50) * (graph.amplitude * 0.5);
                const y3 = Math.sin((x + graph.offset) * graph.frequency * 0.8 + 100) * (graph.amplitude * 0.3);
                
                const y = graphCanvas.height * graph.yPosition + y1 + y2 + y3;

                if (firstPoint) {
                    ctx.moveTo(x, y);
                    firstPoint = false;
                } else {
                    ctx.lineTo(x, y);
                }
            }
            ctx.stroke();

            // Update and draw glowing points
            graph.glowPoints.forEach(point => {
                // Move point along the graph
                point.x += graph.speed * 2;
                
                // Reset point when it goes off screen
                if (point.x > graphCanvas.width + 50) {
                    point.x = -50;
                    point.intensity = Math.random();
                }

                // Calculate y position on the graph
                const y1 = Math.sin((point.x + graph.offset) * graph.frequency) * graph.amplitude;
                const y2 = Math.sin((point.x + graph.offset) * graph.frequency * 1.5 + 50) * (graph.amplitude * 0.5);
                const y3 = Math.sin((point.x + graph.offset) * graph.frequency * 0.8 + 100) * (graph.amplitude * 0.3);
                const y = graphCanvas.height * graph.yPosition + y1 + y2 + y3;

                // Pulsing intensity
                point.intensity += 0.02;
                const intensity = (Math.sin(point.intensity) + 1) / 2;

                // Draw glow effect
                const gradient = ctx.createRadialGradient(point.x, y, 0, point.x, y, 15);
                gradient.addColorStop(0, `rgba(255, 255, 255, ${0.8 * intensity})`);
                gradient.addColorStop(0.5, `rgba(255, 255, 255, ${0.4 * intensity})`);
                gradient.addColorStop(1, 'rgba(255, 255, 255, 0)');
                
                ctx.fillStyle = gradient;
                ctx.beginPath();
                ctx.arc(point.x, y, 15, 0, Math.PI * 2);
                ctx.fill();

                // Draw bright center point
                ctx.fillStyle = `rgba(255, 255, 255, ${0.9 * intensity})`;
                ctx.beginPath();
                ctx.arc(point.x, y, 2, 0, Math.PI * 2);
                ctx.fill();
            });

            // Update offset for animation
            graph.offset += graph.speed;
        });

        requestAnimationFrame(animateGraph);
    }

    // Start animation
    animateGraph();
}

// ====================================
// Mobile Navigation Toggle
const navToggle = document.querySelector('.nav-toggle');
const navMenu = document.querySelector('.nav-menu');
const navLinks = document.querySelectorAll('.nav-menu a');

if (navToggle) {
    navToggle.addEventListener('click', () => {
        navMenu.classList.toggle('active');
        
        // Animate hamburger
        const spans = navToggle.querySelectorAll('span');
        spans[0].style.transform = navMenu.classList.contains('active') 
            ? 'rotate(45deg) translate(5px, 5px)' 
            : 'none';
        spans[1].style.opacity = navMenu.classList.contains('active') ? '0' : '1';
        spans[2].style.transform = navMenu.classList.contains('active') 
            ? 'rotate(-45deg) translate(7px, -7px)' 
            : 'none';
    });
}

// Close mobile menu when clicking on a link
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        const spans = navToggle.querySelectorAll('span');
        spans[0].style.transform = 'none';
        spans[1].style.opacity = '1';
        spans[2].style.transform = 'none';
    });
});

// ====================================
// Smooth Scroll for Navigation Links
// ====================================

navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const targetId = link.getAttribute('href');
        const targetSection = document.querySelector(targetId);
        
        if (targetSection) {
            const offsetTop = targetSection.offsetTop - 80;
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
});

// ====================================
// Active Navigation Link on Scroll
// ====================================

function updateActiveNavLink() {
    const sections = document.querySelectorAll('.section, .hero');
    const navLinks = document.querySelectorAll('.nav-menu a');
    
    let current = '';
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        
        if (window.pageYOffset >= sectionTop - 150) {
            current = section.getAttribute('id');
        }
    });
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
}

window.addEventListener('scroll', updateActiveNavLink);

// ====================================
// Scroll Animations - Intersection Observer
// ====================================

const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, observerOptions);

// Observe all sections
const sections = document.querySelectorAll('.section');
sections.forEach(section => {
    section.classList.add('fade-in');
    observer.observe(section);
});

// Observe individual elements
const animatedElements = document.querySelectorAll(
    '.about-paragraph, .stat-card, .skill-category, .timeline-item, ' +
    '.education-card, .cert-card, .project-card, .contact-link'
);

animatedElements.forEach((element, index) => {
    element.style.transitionDelay = `${index * 0.1}s`;
    element.classList.add('fade-in');
    observer.observe(element);
});

// ====================================
// Typing Effect for Hero Section
// ====================================

const typingText = document.querySelector('.typing-text');
const originalText = typingText?.textContent || '';
let charIndex = 0;

function typeText() {
    if (charIndex < originalText.length) {
        typingText.textContent = originalText.slice(0, charIndex + 1);
        charIndex++;
        setTimeout(typeText, 100);
    }
}

// Start typing effect after initial animations
setTimeout(() => {
    if (typingText) {
        typingText.textContent = '';
        typeText();
    }
}, 1600);

// ====================================
// Parallax Effect for Hero Grid
// ====================================

window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const heroGrid = document.querySelector('.hero-grid');
    
    if (heroGrid && scrolled < window.innerHeight) {
        heroGrid.style.transform = `translate(${scrolled * 0.1}px, ${scrolled * 0.1}px)`;
    }
});

// ====================================
// Dynamic Background Grid
// ====================================

function createBackgroundGrid() {
    const sections = document.querySelectorAll('.section');
    
    sections.forEach(section => {
        const existingGrid = section.querySelector('.section-bg-grid');
        if (!existingGrid && !section.classList.contains('hero')) {
            const grid = document.createElement('div');
            grid.className = 'section-bg-grid';
            grid.style.cssText = `
                position: absolute;
                top: 0;
                left: 0;
                right: 0;
                bottom: 0;
                background-image: 
                    linear-gradient(rgba(255, 255, 255, 0.02) 1px, transparent 1px),
                    linear-gradient(90deg, rgba(255, 255, 255, 0.02) 1px, transparent 1px);
                background-size: 30px 30px;
                pointer-events: none;
                opacity: 0.5;
            `;
            section.style.position = 'relative';
            section.insertBefore(grid, section.firstChild);
        }
    });
}

createBackgroundGrid();

// ====================================
// Skill Badge Interactive Effect
// ====================================

const skillBadges = document.querySelectorAll('.skill-badge');

skillBadges.forEach(badge => {
    badge.addEventListener('mouseenter', (e) => {
        const rect = badge.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        badge.style.setProperty('--mouse-x', `${x}px`);
        badge.style.setProperty('--mouse-y', `${y}px`);
    });
});

// ====================================
// Form Submission Handler
// ====================================

const contactForm = document.querySelector('.contact-form');

if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Get form data
        const formData = new FormData(contactForm);
        const data = Object.fromEntries(formData);
        
        // Show success message (you can replace this with actual form submission)
        const button = contactForm.querySelector('.btn-primary');
        const originalText = button.querySelector('span').textContent;
        
        button.querySelector('span').textContent = 'MESSAGE SENT!';
        button.style.background = 'var(--color-primary)';
        button.style.color = 'var(--color-bg)';
        
        setTimeout(() => {
            button.querySelector('span').textContent = originalText;
            contactForm.reset();
        }, 3000);
        
        // Log form data (replace with actual submission logic)
        console.log('Form submitted:', data);
    });
}

// ====================================
// Cursor Trail Effect (Optional)
// ====================================

let cursorTrail = [];
const trailLength = 10;

document.addEventListener('mousemove', (e) => {
    cursorTrail.push({ x: e.clientX, y: e.clientY, time: Date.now() });
    
    if (cursorTrail.length > trailLength) {
        cursorTrail.shift();
    }
});

// ====================================
// Glitch Effect on Hover for Nav Logo
// ====================================

const navLogo = document.querySelector('.nav-logo');

if (navLogo) {
    navLogo.addEventListener('mouseenter', () => {
        navLogo.style.animation = 'none';
        setTimeout(() => {
            navLogo.style.animation = '';
            navLogo.querySelector('.glitch').style.animation = 'glitch 0.3s infinite';
        }, 10);
        
        setTimeout(() => {
            navLogo.querySelector('.glitch').style.animation = 'glitch 3s infinite';
        }, 300);
    });
}

// ====================================
// Section Number Animation on Scroll
// ====================================

const sectionNumbers = document.querySelectorAll('.section-number');

const numberObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const number = entry.target;
            number.style.transform = 'scale(1.2)';
            number.style.opacity = '1';
            
            setTimeout(() => {
                number.style.transform = 'scale(1)';
                number.style.opacity = '0.5';
            }, 500);
        }
    });
}, { threshold: 0.5 });

sectionNumbers.forEach(number => {
    numberObserver.observe(number);
});

// ====================================
// Project Card Interactive Tilt Effect
// ====================================

const projectCards = document.querySelectorAll('.project-card:not(.project-placeholder)');

projectCards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        
        const rotateX = (y - centerY) / 20;
        const rotateY = (centerX - x) / 20;
        
        card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-10px)`;
    });
    
    card.addEventListener('mouseleave', () => {
        card.style.transform = '';
    });
});

// Handle project placeholders separately
const placeholderCards = document.querySelectorAll('.project-card.project-placeholder');
placeholderCards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        
        const rotateX = (y - centerY) / 20;
        const rotateY = (centerX - x) / 20;
        
        card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-10px)`;
    });
    
    card.addEventListener('mouseleave', () => {
        card.style.transform = '';
    });
});

// ====================================
// Certificate Card Hologram Effect Enhanced
// ====================================

const certCards = document.querySelectorAll('.cert-card');

certCards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        const xPercent = (x / rect.width) * 100;
        const yPercent = (y / rect.height) * 100;
        
        const hologram = card.querySelector('.cert-hologram');
        if (hologram) {
            hologram.style.background = `
                linear-gradient(
                    ${xPercent}deg,
                    transparent 40%,
                    rgba(255, 255, 255, 0.1) 50%,
                    transparent 60%
                )
            `;
        }
    });
});

// ====================================
// Timeline Item Progressive Reveal
// ====================================

const timelineItems = document.querySelectorAll('.timeline-item');

const timelineObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry, index) => {
        if (entry.isIntersecting) {
            setTimeout(() => {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateX(0)';
            }, index * 200);
        }
    });
}, { threshold: 0.2 });

timelineItems.forEach(item => {
    item.style.opacity = '0';
    item.style.transform = 'translateX(-50px)';
    item.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    timelineObserver.observe(item);
});

// ====================================
// Scroll Progress Indicator
// ====================================

function createScrollProgress() {
    const progressBar = document.createElement('div');
    progressBar.id = 'scroll-progress';
    progressBar.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        height: 3px;
        background: linear-gradient(90deg, var(--color-primary), rgba(255, 255, 255, 0.5));
        box-shadow: 0 0 10px var(--color-primary);
        z-index: 9999;
        transform-origin: left;
        transform: scaleX(0);
        transition: transform 0.1s ease;
    `;
    document.body.appendChild(progressBar);
}

createScrollProgress();

window.addEventListener('scroll', () => {
    const windowHeight = document.documentElement.scrollHeight - window.innerHeight;
    const scrolled = (window.pageYOffset / windowHeight);
    
    const progressBar = document.getElementById('scroll-progress');
    if (progressBar) {
        progressBar.style.transform = `scaleX(${scrolled})`;
    }
});

// ====================================
// Education Card Decoration Animation
// ====================================

const educationCards = document.querySelectorAll('.education-card');

educationCards.forEach(card => {
    const decoration = card.querySelector('.education-decoration');
    
    card.addEventListener('mouseenter', () => {
        if (decoration) {
            decoration.style.transform = 'rotate(45deg) scale(1.2)';
            decoration.style.opacity = '0.3';
        }
    });
    
    card.addEventListener('mouseleave', () => {
        if (decoration) {
            decoration.style.transform = 'rotate(45deg) scale(1)';
            decoration.style.opacity = '0.1';
        }
    });
});

// ====================================
// Button Ripple Effect
// ====================================

const buttons = document.querySelectorAll('.btn');

buttons.forEach(button => {
    button.addEventListener('click', function(e) {
        const ripple = document.createElement('span');
        const rect = button.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        const x = e.clientX - rect.left - size / 2;
        const y = e.clientY - rect.top - size / 2;
        
        ripple.style.cssText = `
            position: absolute;
            width: ${size}px;
            height: ${size}px;
            border-radius: 50%;
            background: rgba(255, 255, 255, 0.5);
            left: ${x}px;
            top: ${y}px;
            transform: scale(0);
            animation: ripple 0.6s ease-out;
            pointer-events: none;
        `;
        
        button.style.position = 'relative';
        button.style.overflow = 'hidden';
        button.appendChild(ripple);
        
        setTimeout(() => ripple.remove(), 600);
    });
});

// Add ripple animation
const style = document.createElement('style');
style.textContent = `
    @keyframes ripple {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// ====================================
// Initialize on Page Load
// ====================================

window.addEventListener('load', () => {
    // Add loaded class to body
    document.body.classList.add('loaded');
    
    // Update active nav link on load
    updateActiveNavLink();
    
    // Console welcome message
    console.log('%c🚀 SYSTEM INITIALIZED', 'font-family: Orbitron; font-size: 20px; color: #fff; background: #000; padding: 10px;');
    console.log('%cPortfolio v1.0 | Mohamed Tarek Essam', 'font-family: Space Grotesk; font-size: 12px; color: #666;');
});

// ====================================
// Performance Optimization
// ====================================

// Debounce function for scroll events
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Apply debounce to scroll-heavy functions
const debouncedActiveNav = debounce(updateActiveNavLink, 100);
window.removeEventListener('scroll', updateActiveNavLink);
window.addEventListener('scroll', debouncedActiveNav);

