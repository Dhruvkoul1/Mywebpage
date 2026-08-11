/**
 * Dhruv Koul's Personal Portfolio Website - SPA Script
 */

document.addEventListener('DOMContentLoaded', () => {
    // DOM Elements
    const loadingScreen = document.getElementById('loading-screen');
    const header = document.getElementById('header');
    const navMenu = document.getElementById('nav-menu');
    const mobileMenuToggle = document.getElementById('mobile-menu-toggle');
    const themeToggle = document.getElementById('theme-toggle');
    const themeIcon = document.getElementById('theme-icon');
    const navLinks = document.querySelectorAll('.nav-link');
    const heroBtns = document.querySelectorAll('.hero-btn[data-section]');
    const sections = document.querySelectorAll('.section');
    const heroSection = document.querySelector('.hero');
    const heroScrollIndicator = document.querySelector('.hero-scroll-indicator');
    const heroTitleLine = document.querySelector('.hero-title-line');

    // State Variables
    let currentSection = 'home';
    let isAnimating = false;
    let lastScrollY = window.scrollY;

    // 1. Loading Screen & Init
    setTimeout(() => {
        if (loadingScreen) {
            loadingScreen.classList.add('fade-out');
            setTimeout(() => {
                loadingScreen.style.display = 'none';
                initApp();
            }, 500);
        } else {
            initApp();
        }
    }, 1000);

    function initApp() {
        initTheme();
        handleRoute(window.location.hash || '#home', false);
        triggerEntranceAnimations();
        initTypingEffect();
        setTimeout(() => {
            if (heroScrollIndicator && currentSection === 'home') {
                heroScrollIndicator.style.opacity = '1';
            }
        }, 2000);
    }

    // 2 & 3. SPA Navigation / Routing
    function handleRoute(hash, animate = true) {
        if (isAnimating) return;
        
        let targetId = hash.replace('#', '');
        if (!targetId || targetId === '' || targetId === 'about') targetId = 'home';

        if (targetId === currentSection && animate) {
            if (targetId === 'home') window.scrollTo({ top: 0, behavior: 'smooth' });
            return;
        }

        isAnimating = true;
        updateNavState(targetId);
        closeMobileMenu();

        if (animate) {
            transitionSections(currentSection, targetId);
        } else {
            // Initial load without animation
            if (targetId === 'home') {
                if (heroSection) {
                    heroSection.style.display = 'flex';
                    heroSection.style.opacity = '1';
                    heroSection.style.transform = 'translateY(0)';
                }
                sections.forEach(sec => {
                    if (sec.id === 'about') {
                        sec.style.display = 'block';
                        sec.style.opacity = '1';
                        sec.style.transform = 'translateY(0)';
                    } else {
                        sec.style.display = 'none';
                    }
                });
                triggerSectionAnimations('about');
                window.scrollTo(0, 0);
            } else {
                if (heroSection) heroSection.style.display = 'none';
                sections.forEach(sec => {
                    if (sec.id === targetId) {
                        sec.style.display = 'block';
                        sec.style.opacity = '1';
                        sec.style.transform = 'translateY(0)';
                    } else {
                        sec.style.display = 'none';
                    }
                });
                triggerSectionAnimations(targetId);
                window.scrollTo(0, 0);
            }
            currentSection = targetId;
            isAnimating = false;
        }

        // Update URL
        if (window.location.hash !== hash) {
            window.history.pushState(null, '', hash === 'home' ? '#' : `#${targetId}`);
        }
    }

    function transitionSections(oldId, newId) {
        // Fade out old section(s)
        if (oldId === 'home') {
            if (heroSection) {
                heroSection.style.transition = 'opacity 0.3s ease, transform 0.3s ease';
                heroSection.style.opacity = '0';
                heroSection.style.transform = 'translateY(-30px)';
            }
            const aboutSec = document.getElementById('about');
            if (aboutSec) {
                aboutSec.style.transition = 'opacity 0.3s ease, transform 0.3s ease';
                aboutSec.style.opacity = '0';
                aboutSec.style.transform = 'translateY(-30px)';
            }
        } else {
            const oldEl = document.getElementById(oldId);
            if (oldEl) {
                oldEl.style.transition = 'opacity 0.3s ease, transform 0.3s ease';
                oldEl.style.opacity = '0';
                oldEl.style.transform = 'translateY(-30px)';
            }
        }

        setTimeout(() => {
            // Hide all
            if (heroSection) heroSection.style.display = 'none';
            sections.forEach(sec => sec.style.display = 'none');

            // Show new section(s)
            if (newId === 'home') {
                if (heroSection) {
                    heroSection.style.display = 'flex';
                    heroSection.style.opacity = '0';
                    heroSection.style.transform = 'translateY(30px)';
                }
                const aboutSec = document.getElementById('about');
                if (aboutSec) {
                    aboutSec.style.display = 'block';
                    aboutSec.style.opacity = '0';
                    aboutSec.style.transform = 'translateY(30px)';
                }

                void (heroSection ? heroSection.offsetWidth : document.body.offsetWidth);

                if (heroSection) {
                    heroSection.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
                    heroSection.style.opacity = '1';
                    heroSection.style.transform = 'translateY(0)';
                }
                if (aboutSec) {
                    aboutSec.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
                    aboutSec.style.opacity = '1';
                    aboutSec.style.transform = 'translateY(0)';
                }
                window.scrollTo(0, 0);
            } else {
                const newEl = document.getElementById(newId);
                if (newEl) {
                    newEl.style.display = 'block';
                    newEl.style.opacity = '0';
                    newEl.style.transform = 'translateY(30px)';

                    void newEl.offsetWidth;

                    newEl.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
                    newEl.style.opacity = '1';
                    newEl.style.transform = 'translateY(0)';
                }
                window.scrollTo(0, 0);
            }

            currentSection = newId;

            setTimeout(() => {
                isAnimating = false;
                if (newId === 'home') {
                    triggerSectionAnimations('about');
                } else {
                    triggerSectionAnimations(newId);
                }
            }, 500);
        }, 300);
    }

    window.addEventListener('popstate', () => {
        handleRoute(window.location.hash || '#home');
    });

    // Event listeners for routing
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const target = link.getAttribute('href');
            handleRoute(target);
            addRippleEffect(e, link);
        });
    });

    heroBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            const target = btn.getAttribute('data-section');
            handleRoute(`#${target}`);
            addRippleEffect(e, btn);
        });
    });

    // 4. Navigation State
    function updateNavState(activeId) {
        navLinks.forEach(link => {
            if (link.getAttribute('href') === `#${activeId}`) {
                link.classList.add('active');
            } else {
                link.classList.remove('active');
            }
        });
    }

    // 5. Mobile Menu
    function toggleMobileMenu() {
        if (!mobileMenuToggle || !navMenu) return;
        mobileMenuToggle.classList.toggle('active');
        navMenu.classList.toggle('active');
        document.body.style.overflow = navMenu.classList.contains('active') ? 'hidden' : '';
    }

    function closeMobileMenu() {
        if (!mobileMenuToggle || !navMenu) return;
        mobileMenuToggle.classList.remove('active');
        navMenu.classList.remove('active');
        document.body.style.overflow = '';
    }

    if (mobileMenuToggle) {
        mobileMenuToggle.addEventListener('click', toggleMobileMenu);
    }

    document.addEventListener('click', (e) => {
        if (navMenu && navMenu.classList.contains('active') && 
            !navMenu.contains(e.target) && 
            !mobileMenuToggle.contains(e.target)) {
            closeMobileMenu();
        }
    });

    // 6. Dark/Light Theme Toggle
    function initTheme() {
        const savedTheme = localStorage.getItem('portfolio-theme') || 'light';
        setTheme(savedTheme);
    }

    function setTheme(theme) {
        document.documentElement.setAttribute('data-theme', theme);
        localStorage.setItem('portfolio-theme', theme);
        
        if (themeIcon) {
            themeIcon.className = theme === 'dark' ? 'fas fa-sun' : 'fas fa-moon';
        }
        
        const metaThemeColor = document.querySelector('meta[name="theme-color"]');
        if (metaThemeColor) {
            metaThemeColor.setAttribute('content', theme === 'dark' ? '#121212' : '#ffffff');
        }
    }

    if (themeToggle) {
        themeToggle.addEventListener('click', () => {
            const currentTheme = document.documentElement.getAttribute('data-theme');
            setTheme(currentTheme === 'dark' ? 'light' : 'dark');
        });
    }

    // 7. Scroll Effects
    const handleScroll = throttle(() => {
        const currentScrollY = window.scrollY;
        
        if (header) {
            if (currentScrollY > 50) {
                header.classList.add('scrolled');
            } else {
                header.classList.remove('scrolled');
            }

            // Hide/Show header based on scroll direction
            if (currentScrollY > 200 && currentScrollY > lastScrollY && !navMenu.classList.contains('active')) {
                // Scrolling down
                header.style.transform = 'translateY(-100%)';
            } else {
                // Scrolling up
                header.style.transform = 'translateY(0)';
            }
        }
        
        // Hide scroll indicator on scroll
        if (currentScrollY > 100 && heroScrollIndicator) {
            heroScrollIndicator.style.opacity = '0';
        }

        lastScrollY = currentScrollY;
    }, 50);

    window.addEventListener('scroll', handleScroll);

    // 8. Entrance Animations
    function triggerEntranceAnimations() {
        if (currentSection !== 'home') return;
        
        const heroElements = [
            '.hero-image-container',
            '.hero-title',
            '.hero-subtitle',
            '.hero-description',
            '.hero-badges',
            '.hero-actions'
        ];
        
        let delay = 0;
        heroElements.forEach(selector => {
            const el = document.querySelector(selector);
            if (el) {
                el.style.opacity = '0';
                el.style.transform = 'translateY(30px)';
                el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
                
                setTimeout(() => {
                    el.style.opacity = '1';
                    el.style.transform = 'translateY(0)';
                }, delay);
                delay += 200;
            }
        });
    }

    // 9. Section-specific Animations
    function triggerSectionAnimations(sectionId) {
        const section = document.getElementById(sectionId);
        if (!section) return;

        // Animate cards
        const cards = section.querySelectorAll('.certification-card, .research-card, .sport-card, .achievement-card');
        cards.forEach((card, index) => {
            card.style.opacity = '0';
            card.style.transform = 'translateY(30px)';
            card.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
            
            setTimeout(() => {
                card.style.opacity = '1';
                card.style.transform = 'translateY(0)';
            }, 100 * index);
        });

        // Animate skill items
        const skills = section.querySelectorAll('.skill-item');
        skills.forEach((skill, index) => {
            skill.style.opacity = '0';
            skill.style.transform = 'translateX(-20px)';
            skill.style.transition = 'opacity 0.4s ease, transform 0.4s ease';
            
            setTimeout(() => {
                skill.style.opacity = '1';
                skill.style.transform = 'translateX(0)';
            }, 50 * index);
        });
    }

    // 10. Typing Effect
    function initTypingEffect() {
        if (!heroTitleLine) return;
        const textToType = heroTitleLine.textContent;
        heroTitleLine.textContent = '';
        heroTitleLine.style.borderRight = '2px solid var(--text-color, #333)';
        
        setTimeout(() => {
            let charIndex = 0;
            const typeInterval = setInterval(() => {
                if (charIndex < textToType.length) {
                    heroTitleLine.textContent += textToType.charAt(charIndex);
                    charIndex++;
                } else {
                    clearInterval(typeInterval);
                    setTimeout(() => {
                        heroTitleLine.style.borderRight = 'none';
                    }, 1000);
                }
            }, 100);
        }, 1500); // Start 1.5s after page load
    }

    // 11. Ripple Effect
    function addRippleEffect(event, element) {
        const circle = document.createElement('span');
        const diameter = Math.max(element.clientWidth, element.clientHeight);
        const radius = diameter / 2;

        const rect = element.getBoundingClientRect();
        circle.style.width = circle.style.height = `${diameter}px`;
        circle.style.left = `${event.clientX - rect.left - radius}px`;
        circle.style.top = `${event.clientY - rect.top - radius}px`;
        circle.classList.add('ripple');

        const existingRipple = element.querySelector('.ripple');
        if (existingRipple) {
            existingRipple.remove();
        }

        element.appendChild(circle);
        
        setTimeout(() => {
            circle.remove();
        }, 600);
    }

    // 12. Utility Functions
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

    function throttle(func, limit) {
        let inThrottle;
        return function(...args) {
            if (!inThrottle) {
                func.apply(this, args);
                inThrottle = true;
                setTimeout(() => inThrottle = false, limit);
            }
        };
    }

    // 13. Certificate Modal
    const certModal = document.getElementById('cert-modal');
    const certModalImage = document.getElementById('cert-modal-image');
    const certModalTitle = document.getElementById('cert-modal-title');
    const certModalInstitution = document.getElementById('cert-modal-institution');
    const certModalBadge = document.getElementById('cert-modal-badge');
    const certModalDesc = document.getElementById('cert-modal-desc');
    const certModalClose = document.querySelector('.cert-modal-close');
    const certModalOverlay = document.querySelector('.cert-modal-overlay');

    function openCertModal(card) {
        if (!certModal) return;
        const image = card.getAttribute('data-cert-image');
        const title = card.getAttribute('data-cert-title');
        const institution = card.getAttribute('data-cert-institution');
        const badge = card.getAttribute('data-cert-badge');
        const desc = card.getAttribute('data-cert-desc');

        if (certModalImage) { certModalImage.src = image || ''; certModalImage.alt = title || ''; }
        if (certModalTitle) certModalTitle.textContent = title || '';
        if (certModalInstitution) certModalInstitution.textContent = institution || '';
        if (certModalBadge) certModalBadge.textContent = badge || '';
        if (certModalDesc) certModalDesc.textContent = desc || '';

        certModal.classList.add('active');
        document.body.style.overflow = 'hidden';
    }

    function closeCertModal() {
        if (!certModal) return;
        certModal.classList.remove('active');
        document.body.style.overflow = '';
    }

    document.querySelectorAll('.certification-card').forEach(card => {
        card.addEventListener('click', () => openCertModal(card));
    });

    if (certModalClose) certModalClose.addEventListener('click', closeCertModal);
    if (certModalOverlay) certModalOverlay.addEventListener('click', closeCertModal);

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && certModal && certModal.classList.contains('active')) {
            closeCertModal();
        }
    });

    // 14. Cleanup
    window.addEventListener('beforeunload', () => {
        window.removeEventListener('scroll', handleScroll);
    });

    // 15. Global exports
    window.showSection = (sectionId) => handleRoute(`#${sectionId}`);
    window.toggleMobileMenu = toggleMobileMenu;
});