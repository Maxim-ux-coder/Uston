// ============================================
// 🎄 USTON - Premium Landing Page JavaScript
// ============================================

'use strict';

// === CONFIGURATION ===
const CONFIG = {
    themeKey: 'uston-theme',
    animationDelay: 100,
    scrollThreshold: 100,
    counterSpeed: 2000,
    typingSpeed: 100,
};

// === THEME MANAGEMENT ===
class ThemeManager {
    constructor() {
        this.theme = localStorage.getItem(CONFIG.themeKey) || 'light';
        this.init();
    }

    init() {
        this.applyTheme();
        this.attachListeners();
    }

    applyTheme() {
        document.documentElement.setAttribute('data-theme', this.theme);
        this.updateToggleButton();
    }

    toggleTheme() {
        this.theme = this.theme === 'light' ? 'dark' : 'light';
        localStorage.setItem(CONFIG.themeKey, this.theme);
        this.applyTheme();
        this.animateThemeChange();
    }

    updateToggleButton() {
        const toggle = document.getElementById('themeToggle');
        if (toggle) {
            toggle.setAttribute('aria-label', `Переключить на ${this.theme === 'light' ? 'тёмную' : 'светлую'} тему`);
        }
    }

    animateThemeChange() {
        document.body.style.transition = 'none';
        setTimeout(() => {
            document.body.style.transition = '';
        }, 50);
    }

    attachListeners() {
        const toggle = document.getElementById('themeToggle');
        if (toggle) {
            toggle.addEventListener('click', () => this.toggleTheme());
        }
    }
}

// === NAVBAR MANAGEMENT ===
class NavbarManager {
    constructor() {
        this.navbar = document.querySelector('.navbar');
        this.mobileToggle = document.getElementById('mobileMenuToggle');
        this.lastScroll = 0;
        this.init();
    }

    init() {
        this.attachScrollListener();
        this.attachMobileToggle();
        this.attachNavLinks();
    }

    attachScrollListener() {
        let ticking = false;

        window.addEventListener('scroll', () => {
            if (!ticking) {
                window.requestAnimationFrame(() => {
                    this.handleScroll();
                    ticking = false;
                });
                ticking = true;
            }
        });
    }

    handleScroll() {
        const currentScroll = window.pageYOffset;

        // Add shadow on scroll
        if (currentScroll > CONFIG.scrollThreshold) {
            this.navbar.classList.add('scrolled');
        } else {
            this.navbar.classList.remove('scrolled');
        }

        // Hide/show navbar on scroll (optional)
        // if (currentScroll > this.lastScroll && currentScroll > 500) {
        //     this.navbar.style.transform = 'translateY(-100%)';
        // } else {
        //     this.navbar.style.transform = 'translateY(0)';
        // }

        this.lastScroll = currentScroll;
    }

    attachMobileToggle() {
        if (this.mobileToggle) {
            this.mobileToggle.addEventListener('click', () => {
                this.toggleMobileMenu();
            });
        }
    }

    toggleMobileMenu() {
        // Mobile menu implementation
        const navLinks = document.querySelector('.nav-links');
        if (navLinks) {
            navLinks.classList.toggle('active');
            this.mobileToggle.classList.toggle('active');
        }
    }

    attachNavLinks() {
        const links = document.querySelectorAll('.nav-link');
        links.forEach(link => {
            link.addEventListener('click', (e) => {
                if (link.getAttribute('href').startsWith('#')) {
                    e.preventDefault();
                    const targetId = link.getAttribute('href');
                    this.smoothScrollTo(targetId);
                }
            });
        });
    }

    smoothScrollTo(targetId) {
        const target = document.querySelector(targetId);
        if (target) {
            const offsetTop = target.offsetTop - 80;
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    }
}

// === COUNTER ANIMATION ===
class CounterAnimator {
    constructor() {
        this.counters = document.querySelectorAll('[data-target]');
        this.animated = new Set();
        this.init();
    }

    init() {
        if (this.counters.length === 0) return;
        this.observeCounters();
    }

    observeCounters() {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting && !this.animated.has(entry.target)) {
                    this.animateCounter(entry.target);
                    this.animated.add(entry.target);
                }
            });
        }, { threshold: 0.5 });

        this.counters.forEach(counter => observer.observe(counter));
    }

    animateCounter(element) {
        const target = parseInt(element.getAttribute('data-target'));
        const duration = CONFIG.counterSpeed;
        const increment = target / (duration / 16);
        let current = 0;

        const updateCounter = () => {
            current += increment;
            if (current < target) {
                element.textContent = Math.ceil(current);
                requestAnimationFrame(updateCounter);
            } else {
                element.textContent = target;
            }
        };

        updateCounter();
    }
}

// === FAQ ACCORDION ===
class FAQAccordion {
    constructor() {
        this.items = document.querySelectorAll('.faq-item');
        this.init();
    }

    init() {
        this.items.forEach(item => {
            const question = item.querySelector('.faq-question');
            question.addEventListener('click', () => {
                this.toggleItem(item);
            });
        });
    }

    toggleItem(item) {
        const isActive = item.classList.contains('active');

        // Close all items
        this.items.forEach(i => {
            i.classList.remove('active');
        });

        // Open clicked item if it wasn't active
        if (!isActive) {
            item.classList.add('active');
        }
    }
}

// === BACK TO TOP BUTTON ===
class BackToTop {
    constructor() {
        this.button = document.getElementById('backToTop');
        this.init();
    }

    init() {
        if (!this.button) return;
        
        this.attachScrollListener();
        this.attachClickListener();
    }

    attachScrollListener() {
        window.addEventListener('scroll', () => {
            if (window.pageYOffset > 500) {
                this.button.classList.add('visible');
            } else {
                this.button.classList.remove('visible');
            }
        });
    }

    attachClickListener() {
        this.button.addEventListener('click', () => {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }
}

// === SCROLL ANIMATIONS (Simple AOS alternative) ===
class ScrollAnimations {
    constructor() {
        this.elements = document.querySelectorAll('[data-aos]');
        this.init();
    }

    init() {
        if (this.elements.length === 0) return;
        this.observeElements();
    }

    observeElements() {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const delay = entry.target.getAttribute('data-aos-delay') || 0;
                    setTimeout(() => {
                        entry.target.classList.add('aos-animate');
                    }, parseInt(delay));
                }
            });
        }, { threshold: 0.1 });

        this.elements.forEach(element => observer.observe(element));
    }
}

// === TYPING EFFECT ===
class TypingEffect {
    constructor(element, texts, speed = CONFIG.typingSpeed) {
        this.element = element;
        this.texts = texts;
        this.speed = speed;
        this.textIndex = 0;
        this.charIndex = 0;
        this.isDeleting = false;
        this.init();
    }

    init() {
        if (!this.element) return;
        this.type();
    }

    type() {
        const currentText = this.texts[this.textIndex];
        
        if (this.isDeleting) {
            this.element.textContent = currentText.substring(0, this.charIndex - 1);
            this.charIndex--;
        } else {
            this.element.textContent = currentText.substring(0, this.charIndex + 1);
            this.charIndex++;
        }

        let typeSpeed = this.speed;

        if (this.isDeleting) {
            typeSpeed /= 2;
        }

        if (!this.isDeleting && this.charIndex === currentText.length) {
            typeSpeed = 2000;
            this.isDeleting = true;
        } else if (this.isDeleting && this.charIndex === 0) {
            this.isDeleting = false;
            this.textIndex = (this.textIndex + 1) % this.texts.length;
            typeSpeed = 500;
        }

        setTimeout(() => this.type(), typeSpeed);
    }
}

// === SMOOTH SCROLL FOR ALL LINKS ===
class SmoothScroll {
    constructor() {
        this.init();
    }

    init() {
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', (e) => {
                const href = anchor.getAttribute('href');
                if (href === '#' || href === '#!') return;

                e.preventDefault();
                const target = document.querySelector(href);
                if (target) {
                    const offsetTop = target.offsetTop - 80;
                    window.scrollTo({
                        top: offsetTop,
                        behavior: 'smooth'
                    });
                }
            });
        });
    }
}

// === LAZY LOADING IMAGES ===
class LazyLoader {
    constructor() {
        this.images = document.querySelectorAll('img[data-src]');
        this.init();
    }

    init() {
        if (this.images.length === 0) return;
        this.observeImages();
    }

    observeImages() {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.src = img.getAttribute('data-src');
                    img.removeAttribute('data-src');
                    observer.unobserve(img);
                }
            });
        });

        this.images.forEach(img => observer.observe(img));
    }
}

// === PARTICLE BACKGROUND (Optional) ===
class ParticleBackground {
    constructor(canvasId) {
        this.canvas = document.getElementById(canvasId);
        if (!this.canvas) return;
        
        this.ctx = this.canvas.getContext('2d');
        this.particles = [];
        this.particleCount = 50;
        this.init();
    }

    init() {
        this.resize();
        this.createParticles();
        this.animate();
        
        window.addEventListener('resize', () => this.resize());
    }

    resize() {
        this.canvas.width = window.innerWidth;
        this.canvas.height = window.innerHeight;
    }

    createParticles() {
        for (let i = 0; i < this.particleCount; i++) {
            this.particles.push({
                x: Math.random() * this.canvas.width,
                y: Math.random() * this.canvas.height,
                vx: (Math.random() - 0.5) * 0.5,
                vy: (Math.random() - 0.5) * 0.5,
                radius: Math.random() * 2 + 1
            });
        }
    }

    animate() {
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
        
        this.particles.forEach(particle => {
            particle.x += particle.vx;
            particle.y += particle.vy;

            if (particle.x < 0 || particle.x > this.canvas.width) particle.vx *= -1;
            if (particle.y < 0 || particle.y > this.canvas.height) particle.vy *= -1;

            this.ctx.beginPath();
            this.ctx.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2);
            this.ctx.fillStyle = 'rgba(102, 126, 234, 0.5)';
            this.ctx.fill();
        });

        requestAnimationFrame(() => this.animate());
    }
}

// === FORM VALIDATION ===
class FormValidator {
    constructor(formId) {
        this.form = document.getElementById(formId);
        if (!this.form) return;
        this.init();
    }

    init() {
        this.form.addEventListener('submit', (e) => {
            e.preventDefault();
            this.validate();
        });
    }

    validate() {
        const inputs = this.form.querySelectorAll('input[required], textarea[required]');
        let isValid = true;

        inputs.forEach(input => {
            if (!input.value.trim()) {
                this.showError(input, 'Это поле обязательно');
                isValid = false;
            } else {
                this.removeError(input);
            }
        });

        if (isValid) {
            this.handleSubmit();
        }
    }

    showError(input, message) {
        const parent = input.parentElement;
        let error = parent.querySelector('.error-message');
        
        if (!error) {
            error = document.createElement('span');
            error.className = 'error-message';
            parent.appendChild(error);
        }
        
        error.textContent = message;
        input.classList.add('error');
    }

    removeError(input) {
        const parent = input.parentElement;
        const error = parent.querySelector('.error-message');
        
        if (error) {
            error.remove();
        }
        
        input.classList.remove('error');
    }

    handleSubmit() {
        console.log('Form submitted successfully');
        // Add your form submission logic here
    }
}

// === TOAST NOTIFICATIONS ===
class ToastNotification {
    constructor() {
        this.container = this.createContainer();
    }

    createContainer() {
        let container = document.getElementById('toast-container');
        
        if (!container) {
            container = document.createElement('div');
            container.id = 'toast-container';
            container.style.cssText = `
                position: fixed;
                top: 20px;
                right: 20px;
                z-index: 10000;
                display: flex;
                flex-direction: column;
                gap: 10px;
            `;
            document.body.appendChild(container);
        }
        
        return container;
    }

    show(message, type = 'info', duration = 3000) {
        const toast = document.createElement('div');
        toast.className = `toast toast-${type}`;
        toast.style.cssText = `
            padding: 16px 24px;
            background: var(--bg-primary);
            border: 1px solid var(--border-color);
            border-radius: 12px;
            box-shadow: var(--shadow-lg);
            display: flex;
            align-items: center;
            gap: 12px;
            animation: slideInRight 0.3s ease;
            max-width: 350px;
        `;

        const icon = this.getIcon(type);
        toast.innerHTML = `
            <span style="font-size: 1.5rem;">${icon}</span>
            <span style="flex: 1;">${message}</span>
        `;

        this.container.appendChild(toast);

        setTimeout(() => {
            toast.style.animation = 'slideOutRight 0.3s ease';
            setTimeout(() => {
                toast.remove();
            }, 300);
        }, duration);
    }

    getIcon(type) {
        const icons = {
            success: '✅',
            error: '❌',
            warning: '⚠️',
            info: 'ℹ️'
        };
        return icons[type] || icons.info;
    }
}

// === MODAL MANAGER ===
class ModalManager {
    constructor() {
        this.modals = document.querySelectorAll('[data-modal]');
        this.init();
    }

    init() {
        document.querySelectorAll('[data-modal-open]').forEach(trigger => {
            trigger.addEventListener('click', (e) => {
                e.preventDefault();
                const modalId = trigger.getAttribute('data-modal-open');
                this.open(modalId);
            });
        });

        document.querySelectorAll('[data-modal-close]').forEach(closeBtn => {
            closeBtn.addEventListener('click', () => {
                this.closeAll();
            });
        });
    }

    open(modalId) {
        const modal = document.querySelector(`[data-modal="${modalId}"]`);
        if (modal) {
            modal.style.display = 'flex';
            document.body.style.overflow = 'hidden';
            setTimeout(() => {
                modal.classList.add('active');
            }, 10);
        }
    }

    close(modalId) {
        const modal = document.querySelector(`[data-modal="${modalId}"]`);
        if (modal) {
            modal.classList.remove('active');
            setTimeout(() => {
                modal.style.display = 'none';
                document.body.style.overflow = '';
            }, 300);
        }
    }

    closeAll() {
        this.modals.forEach(modal => {
            modal.classList.remove('active');
            setTimeout(() => {
                modal.style.display = 'none';
                document.body.style.overflow = '';
            }, 300);
        });
    }
}

// === COPY TO CLIPBOARD ===
class ClipboardManager {
    constructor() {
        this.toast = new ToastNotification();
        this.init();
    }

    init() {
        document.querySelectorAll('[data-copy]').forEach(element => {
            element.addEventListener('click', () => {
                const text = element.getAttribute('data-copy');
                this.copy(text);
            });
        });
    }

    async copy(text) {
        try {
            await navigator.clipboard.writeText(text);
            this.toast.show('Скопировано в буфер обмена!', 'success');
        } catch (err) {
            this.toast.show('Ошибка копирования', 'error');
        }
    }
}

// === STATS UPDATER (Real-time) ===
class StatsUpdater {
    constructor() {
        this.stats = {
            users: 1247,
            tasks: 3521,
            tokens: 12847,
            rating: 98
        };
        this.init();
    }

    init() {
        // Simulate real-time updates
        setInterval(() => {
            this.updateStats();
        }, 5000);
    }

    updateStats() {
        // Randomly increase stats
        this.stats.users += Math.floor(Math.random() * 3);
        this.stats.tasks += Math.floor(Math.random() * 10);
        this.stats.tokens += Math.floor(Math.random() * 50);

        this.updateDOM();
    }

    updateDOM() {
        const elements = document.querySelectorAll('[data-stat]');
        elements.forEach(el => {
            const statType = el.getAttribute('data-stat');
            if (this.stats[statType]) {
                el.textContent = this.stats[statType];
            }
        });
    }
}

// === PERFORMANCE MONITOR ===
class PerformanceMonitor {
    constructor() {
        this.init();
    }

    init() {
        if ('PerformanceObserver' in window) {
            this.observeLCP();
            this.observeFID();
            this.observeCLS();
        }
    }

    observeLCP() {
        const observer = new PerformanceObserver((list) => {
            const entries = list.getEntries();
            const lastEntry = entries[entries.length - 1];
            console.log('LCP:', lastEntry.renderTime || lastEntry.loadTime);
        });
        observer.observe({ entryTypes: ['largest-contentful-paint'] });
    }

    observeFID() {
        const observer = new PerformanceObserver((list) => {
            const entries = list.getEntries();
            entries.forEach(entry => {
                console.log('FID:', entry.processingStart - entry.startTime);
            });
        });
        observer.observe({ entryTypes: ['first-input'] });
    }

    observeCLS() {
        let clsScore = 0;
        const observer = new PerformanceObserver((list) => {
            for (const entry of list.getEntries()) {
                if (!entry.hadRecentInput) {
                    clsScore += entry.value;
                    console.log('CLS:', clsScore);
                }
            }
        });
        observer.observe({ entryTypes: ['layout-shift'] });
    }
}

// === ANALYTICS TRACKER ===
class AnalyticsTracker {
    constructor() {
        this.init();
    }

    init() {
        this.trackPageView();
        this.trackClicks();
        this.trackFormSubmissions();
        this.trackScrollDepth();
    }

    trackPageView() {
        console.log('Page view tracked:', window.location.pathname);
        // Add your analytics code here (Google Analytics, etc.)
    }

    trackClicks() {
        document.addEventListener('click', (e) => {
            const target = e.target.closest('[data-track]');
            if (target) {
                const action = target.getAttribute('data-track');
                console.log('Click tracked:', action);
                // Send to analytics
            }
        });
    }

    trackFormSubmissions() {
        document.querySelectorAll('form').forEach(form => {
            form.addEventListener('submit', (e) => {
                const formName = form.getAttribute('name') || 'unknown';
                console.log('Form submission tracked:', formName);
                // Send to analytics
            });
        });
    }

    trackScrollDepth() {
        let maxScroll = 0;
        const checkpoints = [25, 50, 75, 100];
        const tracked = new Set();

        window.addEventListener('scroll', () => {
            const scrollPercent = (window.scrollY / (document.documentElement.scrollHeight - window.innerHeight)) * 100;
            
            if (scrollPercent > maxScroll) {
                maxScroll = scrollPercent;
            }

            checkpoints.forEach(checkpoint => {
                if (maxScroll >= checkpoint && !tracked.has(checkpoint)) {
                    tracked.add(checkpoint);
                    console.log(`Scroll depth tracked: ${checkpoint}%`);
                    // Send to analytics
                }
            });
        });
    }
}

// === CURSOR EFFECTS (Optional fancy effect) ===
class CursorEffects {
    constructor() {
        this.cursor = null;
        this.cursorFollower = null;
        this.init();
    }

    init() {
        this.createCursor();
        this.attachListeners();
    }

    createCursor() {
        this.cursor = document.createElement('div');
        this.cursor.className = 'custom-cursor';
        this.cursor.style.cssText = `
            position: fixed;
            width: 10px;
            height: 10px;
            background: var(--accent-purple);
            border-radius: 50%;
            pointer-events: none;
            z-index: 10001;
            transition: transform 0.1s ease;
        `;

        this.cursorFollower = document.createElement('div');
        this.cursorFollower.className = 'custom-cursor-follower';
        this.cursorFollower.style.cssText = `
            position: fixed;
            width: 40px;
            height: 40px;
            border: 2px solid var(--accent-purple);
            border-radius: 50%;
            pointer-events: none;
            z-index: 10000;
            transition: transform 0.3s ease, opacity 0.3s ease;
            opacity: 0.5;
        `;

        document.body.appendChild(this.cursor);
        document.body.appendChild(this.cursorFollower);
    }

    attachListeners() {
        document.addEventListener('mousemove', (e) => {
            this.cursor.style.left = e.clientX + 'px';
            this.cursor.style.top = e.clientY + 'px';

            setTimeout(() => {
                this.cursorFollower.style.left = (e.clientX - 20) + 'px';
                this.cursorFollower.style.top = (e.clientY - 20) + 'px';
            }, 100);
        });

        document.addEventListener('mousedown', () => {
            this.cursor.style.transform = 'scale(0.8)';
            this.cursorFollower.style.transform = 'scale(1.5)';
        });

        document.addEventListener('mouseup', () => {
            this.cursor.style.transform = 'scale(1)';
            this.cursorFollower.style.transform = 'scale(1)';
        });

        // Hover effects on links and buttons
        document.querySelectorAll('a, button').forEach(el => {
            el.addEventListener('mouseenter', () => {
                this.cursor.style.transform = 'scale(1.5)';
                this.cursorFollower.style.transform = 'scale(1.8)';
            });

            el.addEventListener('mouseleave', () => {
                this.cursor.style.transform = 'scale(1)';
                this.cursorFollower.style.transform = 'scale(1)';
            });
        });
    }
}

// === INITIALIZE EVERYTHING ===
class App {
    constructor() {
        this.init();
    }

    init() {
        // Wait for DOM to be ready
        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', () => this.initializeComponents());
        } else {
            this.initializeComponents();
        }
    }

    initializeComponents() {
        console.log('🚀 Initializing USTON Landing Page...');

        // Core components
        new ThemeManager();
        new NavbarManager();
        new CounterAnimator();
        new FAQAccordion();
        new BackToTop();
        new ScrollAnimations();
        new SmoothScroll();
        new LazyLoader();
        
        // Utility components
        new ToastNotification();
        new ModalManager();
        new ClipboardManager();
        
        // Optional components (comment out if not needed)
        // new CursorEffects();
        // new ParticleBackground('particle-canvas');
        // new PerformanceMonitor();
        // new AnalyticsTracker();
        // new StatsUpdater();

        // Typing effect example (if you want dynamic text)
        // const heroSubtitle = document.querySelector('.hero-subtitle-dynamic');
        // if (heroSubtitle) {
        //     new TypingEffect(heroSubtitle, [
        //         'Зарабатывайте токены',
        //         'Используйте AI для уроков',
        //         'Получайте сертификаты',
        //         'Участвуйте в конкурсах'
        //     ]);
        // }

        console.log('✅ All components initialized successfully!');
        
        // Show welcome message
        this.showWelcomeMessage();
    }

    showWelcomeMessage() {
        // Easter egg: console art
        console.log('%c🎄 USTON Landing Page', 'font-size: 24px; font-weight: bold; color: #667eea;');
        console.log('%cСделано с ❤️ для преподавателей', 'font-size: 14px; color: #6c757d;');
        console.log('%c\nБот в Telegram: @YOUR_BOT_USERNAME', 'font-size: 12px; color: #667eea;');
    }
}

// === START APPLICATION ===
new App();

// === EXPORT FOR MODULES (if needed) ===
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        ThemeManager,
        NavbarManager,
        CounterAnimator,
        ToastNotification,
        ModalManager
    };
}
