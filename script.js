// script.js

// Translation dictionary
const translations = {
    de: {
        nav_commercial: "Gewerbe & Industrie",
        nav_balcony: "Balkonkraftwerk",
        nav_about: "Über uns",
        nav_contact: "Kontakt",
        hero_title: "do not touch my laptop",
        hero_subtitle: "Izat is working.",
        cta_start: "Jetzt starten",
        cta_more: "Mehr erfahren",
        feature1_title: "Gewerbespeicher",
        feature1_desc: "Effiziente Energiespeicherlösungen für Ihr Unternehmen mit maximaler Leistung und Zuverlässigkeit.",
        feature2_title: "Industriespeicher",
        feature2_desc: "Hochleistungsspeicher für industrielle Anwendungen mit modernster Technologie.",
        feature3_title: "Balkonkraftwerk",
        feature3_desc: "Einfache Solarenergie für Zuhause. Nachhaltig, wirtschaftlich und einfach zu installieren."
    },
    en: {
        nav_commercial: "Commercial & Industry",
        nav_balcony: "Balcony Power Plant",
        nav_about: "About Us",
        nav_contact: "Contact",
        hero_title: "Energy for the Future",
        hero_subtitle: "Sustainable energy solutions for commerce, industry and households. Smart, efficient and environmentally friendly.",
        cta_start: "Get Started",
        cta_more: "Learn More",
        feature1_title: "Commercial Storage",
        feature1_desc: "Efficient energy storage solutions for your business with maximum performance and reliability.",
        feature2_title: "Industrial Storage",
        feature2_desc: "High-performance storage for industrial applications with cutting-edge technology.",
        feature3_title: "Balcony Power Plant",
        feature3_desc: "Simple solar energy for home. Sustainable, economical and easy to install."
    },
    tr: {
        nav_commercial: "Ticari & Endüstri",
        nav_balcony: "Balkon Santrali",
        nav_about: "Hakkımızda",
        nav_contact: "İletişim",
        hero_title: "Gelecek için Enerji",
        hero_subtitle: "Ticaret, endüstri ve haneler için sürdürülebilir enerji çözümleri. Akıllı, verimli ve çevre dostu.",
        cta_start: "Hemen Başla",
        cta_more: "Daha Fazla Bilgi",
        feature1_title: "Ticari Depolama",
        feature1_desc: "Maksimum performans ve güvenilirlikle işiniz için verimli enerji depolama çözümleri.",
        feature2_title: "Endüstriyel Depolama",
        feature2_desc: "En son teknoloji ile endüstriyel uygulamalar için yüksek performanslı depolama.",
        feature3_title: "Balkon Santrali",
        feature3_desc: "Ev için basit güneş enerjisi. Sürdürülebilir, ekonomik ve kurulumu kolay."
    }
};

// Configuration class
class AppConfig {
    constructor() {
        this.theme = localStorage.getItem('theme') || 'dark';
        this.language = localStorage.getItem('language') || 'de';
    }

    saveTheme(theme) {
        this.theme = theme;
        localStorage.setItem('theme', theme);
    }

    saveLanguage(language) {
        this.language = language;
        localStorage.setItem('language', language);
    }
}

// Main application class
class FSPEnergyApp {
    constructor() {
        this.config = new AppConfig();
        this.init();
    }

    init() {
        this.applySavedSettings();
        this.setupEventListeners();
        this.applySmoothAnimations();
    }

    applySavedSettings() {
        // Apply saved theme
        if (this.config.theme === 'light') {
            this.enableLightMode();
        } else {
            this.enableDarkMode();
        }

        // Apply saved language
        this.setLanguage(this.config.language);
        document.getElementById('language-selector').value = this.config.language;
    }

    setupEventListeners() {
        // Theme toggle
        const themeToggle = document.getElementById('theme-toggle');
        themeToggle.addEventListener('click', () => this.toggleTheme());

        // Language selector
        const languageSelector = document.getElementById('language-selector');
        languageSelector.addEventListener('change', (e) => {
            this.setLanguage(e.target.value);
        });

        // Smooth scrolling for navigation links
        this.setupSmoothScrolling();

        // Add hover effects to feature cards
        this.setupFeatureCards();

        // Add intersection observer for animations
        this.setupScrollAnimations();
    }

    toggleTheme() {
        if (document.body.classList.contains('light-mode')) {
            this.enableDarkMode();
        } else {
            this.enableLightMode();
        }
    }

    enableLightMode() {
        document.body.classList.add('light-mode');
        this.config.saveTheme('light');
        this.updateThemeIcon('☀️');
    }

    enableDarkMode() {
        document.body.classList.remove('light-mode');
        this.config.saveTheme('dark');
        this.updateThemeIcon('🌙');
    }

    updateThemeIcon(icon) {
        const themeIcon = document.querySelector('.theme-icon');
        themeIcon.textContent = icon;
    }

    setLanguage(lang) {
        this.config.saveLanguage(lang);
        
        // Update all translatable elements
        const translatableElements = document.querySelectorAll('[data-translate]');
        translatableElements.forEach(element => {
            const key = element.getAttribute('data-translate');
            if (translations[lang] && translations[lang][key]) {
                element.textContent = translations[lang][key];
            }
        });

        // Update HTML lang attribute
        document.documentElement.lang = lang;
    }

    setupSmoothScrolling() {
        const links = document.querySelectorAll('a[href^="#"]');
        links.forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const targetId = link.getAttribute('href');
                if (targetId === '#') return;
                
                const targetElement = document.querySelector(targetId);
                if (targetElement) {
                    targetElement.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            });
        });
    }

    setupFeatureCards() {
        const cards = document.querySelectorAll('.feature-card');
        cards.forEach(card => {
            card.addEventListener('mouseenter', () => {
                card.style.transform = 'translateY(-8px) scale(1.02)';
            });

            card.addEventListener('mouseleave', () => {
                card.style.transform = 'translateY(0) scale(1)';
            });

            // Add click effect
            card.addEventListener('click', () => {
                card.style.transform = 'translateY(-4px) scale(0.98)';
                setTimeout(() => {
                    card.style.transform = 'translateY(-8px) scale(1.02)';
                }, 150);
            });
        });
    }

    setupScrollAnimations() {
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

        // Observe feature cards and other elements
        const animatedElements = document.querySelectorAll('.feature-card, .hero-content');
        animatedElements.forEach(el => {
            el.style.opacity = '0';
            el.style.transform = 'translateY(30px)';
            el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
            observer.observe(el);
        });
    }

    applySmoothAnimations() {
        // Add subtle animation to particles
        this.animateParticles();
        
        // Add loading animation
        this.showLoadingAnimation();
    }

    animateParticles() {
        const particles = document.querySelectorAll('.particle');
        particles.forEach((particle, index) => {
            const randomDelay = Math.random() * 5;
            const randomDuration = 15 + Math.random() * 10;
            
            particle.style.animationDelay = `${randomDelay}s`;
            particle.style.animationDuration = `${randomDuration}s`;
        });
    }

    showLoadingAnimation() {
        // Simple loading state
        document.body.style.opacity = '0';
        document.body.style.transition = 'opacity 0.7s ease';

        setTimeout(() => {
            document.body.style.opacity = '1';
        }, 100);
    }
}

// Enhanced glass morphism effects
function enhanceGlassMorphism() {
    const glassElements = document.querySelectorAll('.topbar, .feature-card, .cta-secondary');
    
    glassElements.forEach(element => {
        element.addEventListener('mousemove', (e) => {
            const rect = element.getBoundingClientRect();
        
            
            element.style.transform = `perspective(1000px) rotateX(${angleX}deg) rotateY(${angleY}deg)`;
        });
        
        element.addEventListener('mouseleave', () => {
            element.style.transform = 'perspective(1000px) rotateX(0) rotateY(0)';
        });
    });
}

// Initialize the application when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    const app = new FSPEnergyApp();
    enhanceGlassMorphism();
    
    // Add keyboard shortcuts
    document.addEventListener('keydown', (e) => {
        // Ctrl/Cmd + L to toggle light/dark mode
        if ((e.ctrlKey || e.metaKey) && e.key === 'l') {
            e.preventDefault();
            app.toggleTheme();
        }
        
       
    });
});


