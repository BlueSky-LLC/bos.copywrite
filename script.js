// ==========================================================================
// Theme Toggle
// ==========================================================================

const themeToggle = document.getElementById('themeToggle');
const body = document.body;

// Check for saved theme preference or default to dark
const currentTheme = localStorage.getItem('theme') || 'dark';
body.className = `${currentTheme}-theme`;

themeToggle.addEventListener('click', () => {
    const isDark = body.classList.contains('dark-theme');
    body.className = isDark ? 'light-theme' : 'dark-theme';
    localStorage.setItem('theme', isDark ? 'light' : 'dark');
});

// ==========================================================================
// Hamburger Menu
// ==========================================================================

const hamburger = document.getElementById('hamburger');
const navMenu = document.querySelector('.nav-menu');

hamburger.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    hamburger.classList.toggle('active');
});

// Close menu when clicking a link
document.querySelectorAll('.nav-menu a').forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        hamburger.classList.remove('active');
    });
});

// ==========================================================================
// Smooth Scroll
// ==========================================================================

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

// ==========================================================================
// Number Counter Animation
// ==========================================================================

function animateCounter(element, target, suffix = '') {
    const duration = 2000;
    const start = 0;
    const increment = target / (duration / 16);
    let current = start;
    
    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            current = target;
            clearInterval(timer);
        }
        
        if (suffix === '%') {
            element.textContent = Math.floor(current) + suffix;
        } else if (target >= 1000000) {
            element.textContent = '$' + (current / 1000000).toFixed(2) + 'M';
        } else if (target >= 1000) {
            element.textContent = '$' + (current / 1000).toFixed(0) + 'K';
        } else {
            element.textContent = Math.floor(current) + suffix;
        }
    }, 16);
}

// ==========================================================================
// Intersection Observer for Animations
// ==========================================================================

const observerOptions = {
    threshold: 0.2,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            // Counter animation
            if (entry.target.classList.contains('stat-number')) {
                const target = parseInt(entry.target.dataset.target);
                const suffix = target <= 100 && entry.target.textContent.includes('%') ? '%' : '';
                animateCounter(entry.target, target, suffix);
                observer.unobserve(entry.target);
            }
            
            // AOS-like animations
            if (entry.target.dataset.aos) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0) translateX(0)';
            }
            
            // KPI Bar animation
            if (entry.target.classList.contains('kpi-bar-fill')) {
                const target = entry.target.dataset.target;
                entry.target.style.setProperty('--target', target + '%');
                entry.target.style.width = target + '%';
                observer.unobserve(entry.target);
            }
        }
    });
}, observerOptions);

// Observe all counter elements
document.querySelectorAll('.stat-number').forEach(el => observer.observe(el));

// Observe all AOS elements
document.querySelectorAll('[data-aos]').forEach(el => {
    el.style.opacity = '0';
    const aosType = el.dataset.aos;
    
    if (aosType === 'fade-up') {
        el.style.transform = 'translateY(30px)';
    } else if (aosType === 'fade-right') {
        el.style.transform = 'translateX(-30px)';
    } else if (aosType === 'zoom-in') {
        el.style.transform = 'scale(0.9)';
    } else if (aosType === 'flip-left') {
        el.style.transform = 'perspective(1000px) rotateY(-20deg)';
    }
    
    el.style.transition = `all 0.8s ease ${el.dataset.aosDelay || '0'}ms`;
    observer.observe(el);
});

// Observe KPI bars
document.querySelectorAll('.kpi-bar-fill').forEach(el => observer.observe(el));

// ==========================================================================
// Phase Selector
// ==========================================================================

const phaseButtons = document.querySelectorAll('.phase-btn');
const phaseContents = document.querySelectorAll('.phase-content');

phaseButtons.forEach(button => {
    button.addEventListener('click', () => {
        const phase = button.dataset.phase;
        
        // Update active button
        phaseButtons.forEach(btn => btn.classList.remove('active'));
        button.classList.add('active');
        
        // Update active content
        phaseContents.forEach(content => {
            content.classList.remove('active');
            if (content.dataset.phaseContent === phase) {
                content.classList.add('active');
            }
        });
    });
});

// ==========================================================================
// Charts
// ==========================================================================

// Performance Chart
const performanceCtx = document.getElementById('performanceChart');
if (performanceCtx) {
    const isDark = body.classList.contains('dark-theme');
    const textColor = isDark ? '#ffffff' : '#1a1a27';
    const gridColor = isDark ? 'rgba(255, 255, 255, 0.1)' : 'rgba(0, 0, 0, 0.1)';
    
    new Chart(performanceCtx, {
        type: 'line',
        data: {
            labels: ['Q1', 'Q2', 'Q3', 'Q4'],
            datasets: [
                {
                    label: 'Ad Spend ($K)',
                    data: [220, 400, 560, 605],
                    borderColor: '#6366f1',
                    backgroundColor: 'rgba(99, 102, 241, 0.1)',
                    borderWidth: 3,
                    tension: 0.4,
                    fill: true
                },
                {
                    label: 'Revenue ($K)',
                    data: [440, 1000, 1680, 2420],
                    borderColor: '#10b981',
                    backgroundColor: 'rgba(16, 185, 129, 0.1)',
                    borderWidth: 3,
                    tension: 0.4,
                    fill: true
                },
                {
                    label: 'ROI (%)',
                    data: [200, 250, 300, 400],
                    borderColor: '#ec4899',
                    backgroundColor: 'rgba(236, 72, 153, 0.1)',
                    borderWidth: 3,
                    tension: 0.4,
                    fill: true
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    display: true,
                    position: 'top',
                    labels: {
                        color: textColor,
                        font: {
                            size: 14,
                            weight: 600
                        },
                        padding: 20
                    }
                },
                tooltip: {
                    backgroundColor: isDark ? 'rgba(26, 26, 39, 0.95)' : 'rgba(255, 255, 255, 0.95)',
                    titleColor: textColor,
                    bodyColor: textColor,
                    borderColor: '#6366f1',
                    borderWidth: 1,
                    padding: 12,
                    displayColors: true
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    grid: {
                        color: gridColor
                    },
                    ticks: {
                        color: textColor,
                        font: {
                            size: 12
                        }
                    }
                },
                x: {
                    grid: {
                        color: gridColor
                    },
                    ticks: {
                        color: textColor,
                        font: {
                            size: 12
                        }
                    }
                }
            }
        }
    });
}

// Budget Allocation Chart
const budgetCtx = document.getElementById('budgetChart');
if (budgetCtx) {
    const isDark = body.classList.contains('dark-theme');
    const textColor = isDark ? '#ffffff' : '#1a1a27';
    
    new Chart(budgetCtx, {
        type: 'doughnut',
        data: {
            labels: ['Ad Spend', 'Technology', 'Copywriting', 'R&D', 'Consulting'],
            datasets: [{
                data: [1385000, 250000, 200000, 85000, 80000],
                backgroundColor: [
                    '#6366f1',
                    '#8b5cf6',
                    '#ec4899',
                    '#f59e0b',
                    '#10b981'
                ],
                borderWidth: 0,
                hoverOffset: 10
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: true,
            plugins: {
                legend: {
                    display: false
                },
                tooltip: {
                    backgroundColor: isDark ? 'rgba(26, 26, 39, 0.95)' : 'rgba(255, 255, 255, 0.95)',
                    titleColor: textColor,
                    bodyColor: textColor,
                    borderColor: '#6366f1',
                    borderWidth: 1,
                    padding: 12,
                    callbacks: {
                        label: function(context) {
                            const label = context.label || '';
                            const value = context.parsed || 0;
                            const total = context.dataset.data.reduce((a, b) => a + b, 0);
                            const percentage = ((value / total) * 100).toFixed(2);
                            return `${label}: $${(value / 1000).toFixed(0)}K (${percentage}%)`;
                        }
                    }
                }
            }
        }
    });
}

// Update charts when theme changes
themeToggle.addEventListener('click', () => {
    setTimeout(() => {
        location.reload(); // Simple reload to update chart colors
    }, 300);
});

// ==========================================================================
// Navbar Scroll Effect
// ==========================================================================

let lastScroll = 0;
const navbar = document.querySelector('.navbar');

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    
    if (currentScroll > 100) {
        navbar.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.15)';
    } else {
        navbar.style.boxShadow = 'none';
    }
    
    lastScroll = currentScroll;
});

// ==========================================================================
// Form Submission
// ==========================================================================

const contactForm = document.querySelector('.contact-form');
if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Simulate form submission
        const submitButton = contactForm.querySelector('button[type="submit"]');
        const originalText = submitButton.innerHTML;
        
        submitButton.innerHTML = '<span>Sending...</span> <i class="fas fa-spinner fa-spin"></i>';
        submitButton.disabled = true;
        
        setTimeout(() => {
            submitButton.innerHTML = '<span>Sent Successfully!</span> <i class="fas fa-check"></i>';
            submitButton.style.background = 'linear-gradient(135deg, #10b981 0%, #059669 100%)';
            
            setTimeout(() => {
                submitButton.innerHTML = originalText;
                submitButton.disabled = false;
                submitButton.style.background = '';
                contactForm.reset();
            }, 3000);
        }, 2000);
    });
}

// ==========================================================================
// Parallax Effect for Hero Orbs
// ==========================================================================

window.addEventListener('mousemove', (e) => {
    const orbs = document.querySelectorAll('.gradient-orb');
    const mouseX = e.clientX / window.innerWidth;
    const mouseY = e.clientY / window.innerHeight;
    
    orbs.forEach((orb, index) => {
        const speed = (index + 1) * 20;
        const x = (mouseX - 0.5) * speed;
        const y = (mouseY - 0.5) * speed;
        
        orb.style.transform = `translate(${x}px, ${y}px)`;
    });
});

// ==========================================================================
// Scroll Progress Indicator (Optional Enhancement)
// ==========================================================================

const progressBar = document.createElement('div');
progressBar.style.cssText = `
    position: fixed;
    top: 0;
    left: 0;
    height: 3px;
    background: linear-gradient(90deg, #6366f1, #8b5cf6, #ec4899);
    z-index: 10001;
    transition: width 0.2s ease;
`;
document.body.appendChild(progressBar);

window.addEventListener('scroll', () => {
    const windowHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const scrolled = (window.scrollY / windowHeight) * 100;
    progressBar.style.width = scrolled + '%';
});

// ==========================================================================
// Page Load Animation
// ==========================================================================

window.addEventListener('load', () => {
    document.body.style.opacity = '0';
    setTimeout(() => {
        document.body.style.transition = 'opacity 0.5s ease';
        document.body.style.opacity = '1';
    }, 100);
});

// ==========================================================================
// Console Easter Egg
// ==========================================================================

console.log('%c🚀 Control Beater Project', 'font-size: 24px; font-weight: bold; background: linear-gradient(135deg, #6366f1, #8b5cf6, #ec4899); -webkit-background-clip: text; color: transparent;');
console.log('%cBeat the Control or Die Trying', 'font-size: 14px; color: #6366f1; font-weight: 600;');
console.log('%c$2M Investment • 26 Sprints • 50+ Controls • 310% ROI', 'font-size: 12px; color: #888;');
console.log('%cInterested in the source code? Check out the GitHub repo!', 'font-size: 11px; color: #10b981;');