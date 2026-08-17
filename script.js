/**
 * Astronomy Portfolio JavaScript
 * Handles theme toggling, mobile navigation, starry backgrounds,
 * lightbox, reveal animations, and the interactive lesson.
 */

document.addEventListener('DOMContentLoaded', () => {

    // --- Theme Management ---
    const themeBtn = document.getElementById('theme-btn');
    const htmlElement = document.documentElement;

    const savedTheme = localStorage.getItem('theme');
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;

    if (savedTheme) {
        htmlElement.setAttribute('data-theme', savedTheme);
        updateThemeIcon(savedTheme);
    } else if (prefersDark) {
        htmlElement.setAttribute('data-theme', 'dark');
        updateThemeIcon('dark');
    } else {
        updateThemeIcon('light');
    }

    function updateThemeIcon(theme) {
        if (themeBtn) {
            themeBtn.innerText = theme === 'dark' ? '🌙' : '☀️';
        }
    }

    if (themeBtn) {
        themeBtn.addEventListener('click', () => {
            const currentTheme = htmlElement.getAttribute('data-theme');
            const newTheme = currentTheme === 'dark' ? 'light' : 'dark';

            htmlElement.setAttribute('data-theme', newTheme);
            localStorage.setItem('theme', newTheme);
            updateThemeIcon(newTheme);
        });
    }

    // --- Mobile Navigation ---
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');
    const navItems = document.querySelectorAll('.nav-links a');

    if (hamburger && navLinks) {
        hamburger.addEventListener('click', () => {
            hamburger.classList.toggle('active');
            navLinks.classList.toggle('active');
        });
    }

    if (navItems.length > 0) {
        navItems.forEach(item => {
            item.addEventListener('click', () => {
                if (hamburger) hamburger.classList.remove('active');
                if (navLinks) navLinks.classList.remove('active');
            });
        });
    }

    // --- Interactive Lesson Logic ---
    const lessonTabs = document.querySelectorAll('.lesson-tab');
    const stageContents = document.querySelectorAll('.stage-content');
    const lessonImage = document.getElementById('lesson-image');

    const stageData = {
        birth: {
            image: 'https://images.unsplash.com/photo-1462331940025-496dfbfc7564?q=80&w=2070',
        },
        life: {
            image: 'https://images.unsplash.com/photo-1532386236377-f7405ed6606b?q=80&w=2070',
        },
        death: {
            image: 'https://images.unsplash.com/photo-1462332469586-93538513e93b?q=80&w=2070',
        }
    };

    if (lessonTabs.length > 0) {
        lessonTabs.forEach(tab => {
            tab.addEventListener('click', () => {
                const stage = tab.getAttribute('data-stage');

                // Update Active Tab
                lessonTabs.forEach(t => t.classList.remove('active'));
                tab.classList.add('active');

                // Update Content
                stageContents.forEach(content => {
                    content.classList.remove('active');
                });
                const targetContent = document.getElementById(stage);
                if (targetContent) targetContent.classList.add('active');

                // Update Image with fade effect
                if (lessonImage && stageData[stage]) {
                    lessonImage.style.opacity = '0';
                    setTimeout(() => {
                        lessonImage.src = stageData[stage].image;
                        lessonImage.style.opacity = '1';
                    }, 300);
                }
            });
        });
    }

    // --- Subtle Star Generation ---
    const starContainer = document.getElementById('stars-intro');
    if (starContainer) {
        const starCount = 60;
        for (let i = 0; i < starCount; i++) {
            const star = document.createElement('div');
            star.className = 'star';

            const x = Math.random() * 100;
            const y = Math.random() * 100;
            const size = Math.random() * 3;
            const duration = 2 + Math.random() * 3;

            star.style.left = `${x}%`;
            star.style.top = `${y}%`;
            star.style.width = `${size}px`;
            star.style.height = `${size}px`;
            star.style.setProperty('--duration', `${duration}s`);

            starContainer.appendChild(star);
        }
    }

    // --- Gallery Lightbox ---
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightbox-img');
    const lightboxCaption = document.getElementById('lightbox-caption');
    const closeLightbox = document.querySelector('.close-lightbox');
    const galleryItems = document.querySelectorAll('.gallery-item');

    if (galleryItems.length > 0) {
        galleryItems.forEach(item => {
            item.addEventListener('click', () => {
                const fullImg = item.getAttribute('data-full');
                const caption = item.getAttribute('data-caption');

                if (lightboxImg) lightboxImg.src = fullImg;
                if (lightboxCaption) lightboxCaption.innerText = caption;
                if (lightbox) {
                    lightbox.style.display = 'flex';
                    document.body.style.overflow = 'hidden';
                }
            });
        });
    }

    if (closeLightbox) {
        closeLightbox.addEventListener('click', () => {
            if (lightbox) {
                lightbox.style.display = 'none';
                document.body.style.overflow = 'auto';
            }
        });
    }

    if (lightbox) {
        lightbox.addEventListener('click', (e) => {
            if (e.target === lightbox) {
                lightbox.style.display = 'none';
                document.body.style.overflow = 'auto';
            }
        });
    }

    // --- Scroll Reveal Animation ---
    const revealElements = document.querySelectorAll('.section, .timeline-item, .topic-item, .sa-card, .home-teaser');

    revealElements.forEach(el => el.classList.add('reveal'));

    const revealOnScroll = () => {
        const triggerBottom = window.innerHeight / 5 * 4;

        revealElements.forEach(el => {
            const elTop = el.getBoundingClientRect().top;
            if (elTop < triggerBottom) {
                el.classList.add('active');
            }
        });
    };

    window.addEventListener('scroll', revealOnScroll);
    revealOnScroll();

    // --- Current Year ---
    const yearElement = document.getElementById('current-year');
    if (yearElement) {
        yearElement.innerText = new Date().getFullYear();
    }

    // --- Smooth Scrolling for Nav Links ---
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                window.scrollTo({
                    top: target.offsetTop - 60,
                    behavior: 'smooth'
                });
            }
        });
    });
});