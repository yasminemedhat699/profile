// ==================== Profile Image Handler ==================== //
document.addEventListener('DOMContentLoaded', () => {
    const profileImg = document.getElementById('profileImg');
    const placeholder = document.getElementById('placeholder');

    if (profileImg && placeholder) {
        profileImg.addEventListener('load', () => {
            profileImg.classList.add('loaded');
            placeholder.style.display = 'none';
        });

        profileImg.addEventListener('error', () => {
            placeholder.style.display = 'flex';
            profileImg.style.display = 'none';
        });

        // إذا تم تحميل الصورة من الكاش
        if (profileImg.complete) {
            if (profileImg.naturalHeight === 0) {
                placeholder.style.display = 'flex';
                profileImg.style.display = 'none';
            } else {
                profileImg.classList.add('loaded');
                placeholder.style.display = 'none';
            }
        }
    }
});

// ==================== Mobile Navigation ==================== //
const navToggle = document.querySelector('.nav-toggle');
const navMenu = document.querySelector('.nav-menu');
const navLinks = document.querySelectorAll('.nav-link');

if (navToggle) {
    navToggle.addEventListener('click', () => {
        navMenu.style.display = navMenu.style.display === 'flex' ? 'none' : 'flex';
        navToggle.classList.toggle('active');
    });

    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navMenu.style.display = 'none';
            navToggle.classList.remove('active');
        });
    });
}

// ==================== Smooth Scroll Navigation ==================== //
navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const targetId = link.getAttribute('href');
        const targetSection = document.querySelector(targetId);

        if (targetSection) {
            navLinks.forEach(l => l.classList.remove('active'));
            link.classList.add('active');

            targetSection.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// ==================== Scroll to Top Button ==================== //
const scrollToTopBtn = document.getElementById('scrollToTop');

window.addEventListener('scroll', () => {
    if (window.pageYOffset > 300) {
        scrollToTopBtn.classList.add('show');
    } else {
        scrollToTopBtn.classList.remove('show');
    }
});

scrollToTopBtn.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

// ==================== Update Active Navigation Link ==================== //
function updateActiveNavLink() {
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-link');

    window.addEventListener('scroll', () => {
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (pageYOffset >= sectionTop - 200) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    });
}

updateActiveNavLink();

// ==================== Contact Form Handling ==================== //
const contactForm = document.getElementById('contactForm');

if (contactForm) {
    contactForm.addEventListener('submit', async(e) => {
        e.preventDefault();

        const formData = new FormData(contactForm);
        const name = contactForm.querySelector('input[type="text"]').value;
        const email = contactForm.querySelector('input[type="email"]').value;
        const subject = contactForm.querySelectorAll('input[type="text"]')[1] ? .value || '';
        const message = contactForm.querySelector('textarea').value;

        // Validate form
        if (!name || !email || !subject || !message) {
            alert('يرجى ملء جميع الحقول');
            return;
        }

        // Show success message (in real app, would send to backend)
        alert(`شكراً ${name}! تم استقبال رسالتك بنجاح. سيتم الرد عليك قريباً.`);
        contactForm.reset();
    });
}

// ==================== Intersection Observer for Animations ==================== //
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.animation = 'fadeInUp 0.6s ease-out forwards';
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observe all elements with fade-in animation
document.querySelectorAll('.project-card, .skill-category, .timeline-item, .testimonial-card').forEach(el => {
    el.style.opacity = '0';
    observer.observe(el);
});

// ==================== Animate Progress Bars ==================== //
function animateProgressBars() {
    const progressBars = document.querySelectorAll('.progress');

    const progressObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.animation = 'widthAnimation 1.5s ease-out forwards';
                progressObserver.unobserve(entry.target);
            }
        });
    });

    progressBars.forEach(bar => {
        progressObserver.observe(bar);
    });
}

// Call when skills section is visible
const skillsSection = document.querySelector('.skills');
if (skillsSection) {
    const skillsObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateProgressBars();
                skillsObserver.unobserve(entry.target);
            }
        });
    });
    skillsObserver.observe(skillsSection);
}

// ==================== Counter Animation ==================== //
function animateCounter(element, target, duration = 2000) {
    const start = 0;
    const increment = target / (duration / 16);
    let current = start;

    const updateCounter = () => {
        current += increment;
        if (current < target) {
            element.textContent = Math.ceil(current) + '+';
            requestAnimationFrame(updateCounter);
        } else {
            element.textContent = target + '+';
        }
    };

    updateCounter();
}

// Animate stat cards
const statsSection = document.querySelector('.stats');
if (statsSection) {
    const statsObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const statCards = document.querySelectorAll('.stat-card h3');
                statCards.forEach(card => {
                    const target = parseInt(card.textContent);
                    animateCounter(card, target);
                });
                statsObserver.unobserve(entry.target);
            }
        });
    });
    statsObserver.observe(statsSection);
}

// ==================== Scroll Animation for Numbers ==================== //
window.addEventListener('scroll', () => {
    const aboutStats = document.querySelectorAll('.about-stats .stat h4');
    aboutStats.forEach(stat => {
        const rect = stat.getBoundingClientRect();
        if (rect.top < window.innerHeight && rect.top > 0) {
            if (!stat.dataset.animated) {
                const target = parseInt(stat.textContent);
                animateCounter(stat, target, 1500);
                stat.dataset.animated = 'true';
            }
        }
    });
});

// ==================== Parallax Effect ==================== //
window.addEventListener('scroll', () => {
    const hero = document.querySelector('.hero');
    if (hero) {
        const scrollPosition = window.pageYOffset;
        hero.style.backgroundPosition = `center ${scrollPosition * 0.5}px`;
    }
});

// ==================== Keyboard Navigation ==================== //
document.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowDown') {
        const nextSection = document.querySelector('section:target') || document.querySelector('section');
        if (nextSection && nextSection.nextElementSibling) {
            nextSection.nextElementSibling.scrollIntoView({ behavior: 'smooth' });
        }
    }

    if (e.key === 'ArrowUp') {
        const currentSection = document.querySelector('section:target') || document.querySelector('section');
        if (currentSection && currentSection.previousElementSibling) {
            currentSection.previousElementSibling.scrollIntoView({ behavior: 'smooth' });
        }
    }
});

// ==================== Accessibility Improvements ==================== //
// Add focus states for keyboard navigation
document.querySelectorAll('a, button, input, textarea').forEach(element => {
    element.addEventListener('focus', () => {
        element.style.outlineOffset = '2px';
    });

    element.addEventListener('blur', () => {
        element.style.outlineOffset = 'auto';
    });
});

// ==================== Dark Mode Support ==================== //
function setDarkMode() {
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    if (prefersDark) {
        document.documentElement.style.setProperty('--light', '#1a1a1a');
        document.documentElement.style.setProperty('--dark', '#f0f0f0');
    }
}

// Check system preference
if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').media !== 'not all') {
    window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', setDarkMode);
}

// ==================== Performance: Lazy Loading ==================== //
if ('IntersectionObserver' in window) {
    const lazyImages = document.querySelectorAll('img[data-src]');
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.classList.add('loaded');
                observer.unobserve(img);
            }
        });
    });

    lazyImages.forEach(img => imageObserver.observe(img));
}

// ==================== Social Links ==================== //
const socialLinks = document.querySelectorAll('.social-icon, .social-icons a');
socialLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        // Add ripple effect
        const ripple = document.createElement('span');
        ripple.style.position = 'absolute';
        ripple.style.background = 'rgba(255, 255, 255, 0.6)';
        ripple.style.borderRadius = '50%';
        ripple.style.transform = 'scale(0)';
        ripple.style.animation = 'ripple 0.6s ease-out';
        link.style.position = 'relative';
        link.style.overflow = 'hidden';
        link.appendChild(ripple);

        setTimeout(() => ripple.remove(), 600);
    });
});

// ==================== Add CSS for Ripple Animation ==================== //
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

// ==================== Tooltip Functionality ==================== //
document.querySelectorAll('[title]').forEach(element => {
    element.addEventListener('mouseenter', (e) => {
        const tooltip = document.createElement('div');
        tooltip.textContent = element.title;
        tooltip.style.cssText = `
            position: absolute;
            background: var(--dark);
            color: white;
            padding: 0.5rem 1rem;
            border-radius: 5px;
            font-size: 0.85rem;
            z-index: 1000;
            white-space: nowrap;
            bottom: calc(100% + 10px);
            left: 50%;
            transform: translateX(-50%);
            pointer-events: none;
        `;
        element.style.position = 'relative';
        element.appendChild(tooltip);
    });

    element.addEventListener('mouseleave', (e) => {
        const tooltip = element.querySelector('div');
        if (tooltip) tooltip.remove();
    });
});

// ==================== Print Optimization ==================== //
window.addEventListener('beforeprint', () => {
    document.querySelector('.navbar').style.display = 'none';
    document.querySelector('.scroll-to-top').style.display = 'none';
});

window.addEventListener('afterprint', () => {
    document.querySelector('.navbar').style.display = 'block';
    if (scrollToTopBtn.classList.contains('show')) {
        scrollToTopBtn.style.display = 'flex';
    }
});

// ==================== Initialize on Load ==================== //
document.addEventListener('DOMContentLoaded', () => {
    console.log('🚀 موقع البروفايل تم تحميله بنجاح!');

    // Add loading animation
    document.body.style.opacity = '0';
    document.body.style.transition = 'opacity 0.5s ease-in';

    setTimeout(() => {
        document.body.style.opacity = '1';
    }, 100);
});

// ==================== Service Worker Registration (PWA) ==================== //
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        // In production, register service worker
        // navigator.serviceWorker.register('sw.js');
    });
}

// ==================== Keyboard Shortcuts ==================== //
document.addEventListener('keydown', (e) => {
    // Ctrl/Cmd + / to show shortcuts
    if ((e.ctrlKey || e.metaKey) && e.key === '/') {
        e.preventDefault();
        alert(`
⌨️ اختصارات لوحة المفاتيح:
━━━━━━━━━━━━━━━━━━
↑ / ↓ - التنقل بين الأقسام
Home - الذهاب للأعلى
End - الذهاب للأسفل
Tab - التنقل بين العناصر
Enter - تفعيل الزر
Escape - إغلاق القائمة
        `);
    }

    // Escape to close mobile menu
    if (e.key === 'Escape') {
        if (navMenu && navMenu.style.display === 'flex') {
            navMenu.style.display = 'none';
            navToggle.classList.remove('active');
        }
    }
});

// ==================== Email Validation ==================== //
const emailInput = document.querySelector('input[type="email"]');
if (emailInput) {
    emailInput.addEventListener('blur', () => {
        const email = emailInput.value;
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (email && !emailRegex.test(email)) {
            emailInput.style.borderColor = '#ec4899';
            const error = document.createElement('small');
            error.textContent = 'البريد الإلكتروني غير صحيح';
            error.style.color = '#ec4899';
            if (!emailInput.nextElementSibling || emailInput.nextElementSibling.tagName !== 'SMALL') {
                emailInput.parentNode.insertBefore(error, emailInput.nextSibling);
            }
        } else {
            emailInput.style.borderColor = '';
            const error = emailInput.nextElementSibling;
            if (error && error.tagName === 'SMALL') {
                error.remove();
            }
        }
    });
}

// ==================== Analytics Tracking ==================== //
function trackEvent(eventName, eventData) {
    // Log to console (in production, send to analytics service)
    console.log(`📊 Event: ${eventName}`, eventData);
}

// Track section views
document.querySelectorAll('section').forEach(section => {
    const sectionObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                trackEvent('section_viewed', {
                    section: entry.target.id,
                    timestamp: new Date().toISOString()
                });
            }
        });
    });
    sectionObserver.observe(section);
});

// Track button clicks
document.querySelectorAll('button, a.link-btn').forEach(button => {
    button.addEventListener('click', (e) => {
        trackEvent('click', {
            element: e.target.textContent,
            timestamp: new Date().toISOString()
        });
    });
});

// ==================== Memory Optimization ==================== //
// Clean up event listeners when section leaves view
const sectionCleanup = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (!entry.isIntersecting) {
            // Optional: remove event listeners or pause animations
        }
    });
});

document.querySelectorAll('section').forEach(section => {
    sectionCleanup.observe(section);
});

console.log('✨ جميع الميزات تم تحميلها بنجاح!');