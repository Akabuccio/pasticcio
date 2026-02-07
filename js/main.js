/**
 * Pasticcio Ferrarese - Main JavaScript
 * Scroll animations, timeline, parallax effects
 */

document.addEventListener('DOMContentLoaded', () => {
    initScrollAnimations();
    initTimeline();
    initParallax();
    initCTAVisibility();
});

/**
 * Scroll-triggered fade-in animations using Intersection Observer
 */
function initScrollAnimations() {
    const fadeElements = document.querySelectorAll('.fade-in');
    
    const observerOptions = {
        root: null,
        rootMargin: '0px 0px -10% 0px',
        threshold: 0.1
    };
    
    const fadeObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, observerOptions);
    
    fadeElements.forEach(el => fadeObserver.observe(el));
}

/**
 * Timeline navigation and progress indicator
 */
function initTimeline() {
    const markers = document.querySelectorAll('.timeline-marker');
    const sections = document.querySelectorAll('.section');
    const progressBar = document.querySelector('.timeline-progress');
    
    // Click navigation
    markers.forEach(marker => {
        marker.addEventListener('click', () => {
            const targetId = marker.dataset.section;
            const targetSection = document.getElementById(targetId);
            if (targetSection) {
                targetSection.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });
    
    // Scroll tracking
    const observerOptions = {
        root: null,
        rootMargin: '-40% 0px -40% 0px',
        threshold: 0
    };
    
    const sectionObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const sectionId = entry.target.id;
                updateActiveMarker(sectionId, markers);
                updateProgress(entry.target, sections, progressBar);
            }
        });
    }, observerOptions);
    
    sections.forEach(section => sectionObserver.observe(section));
}

/**
 * Update active timeline marker
 */
function updateActiveMarker(sectionId, markers) {
    markers.forEach(marker => {
        const isActive = marker.dataset.section === sectionId;
        marker.classList.toggle('active', isActive);
    });
}

/**
 * Update timeline progress bar
 */
function updateProgress(currentSection, sections, progressBar) {
    const sectionsArray = Array.from(sections);
    const currentIndex = sectionsArray.indexOf(currentSection);
    const progress = ((currentIndex + 1) / sectionsArray.length) * 100;
    
    if (progressBar) {
        progressBar.style.height = `${progress}%`;
    }
}

/**
 * Parallax effect on scroll
 */
function initParallax() {
    const parallaxLayers = document.querySelectorAll('.parallax-layer--bg');
    
    // Check for reduced motion preference
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        return;
    }
    
    let ticking = false;
    
    window.addEventListener('scroll', () => {
        if (!ticking) {
            window.requestAnimationFrame(() => {
                updateParallax(parallaxLayers);
                ticking = false;
            });
            ticking = true;
        }
    });
}

/**
 * Update parallax positions
 */
function updateParallax(layers) {
    const scrolled = window.pageYOffset;
    
    layers.forEach(layer => {
        const section = layer.closest('.section');
        if (!section) return;
        
        const sectionTop = section.offsetTop;
        const sectionHeight = section.offsetHeight;
        const viewportHeight = window.innerHeight;
        
        // Only animate when section is in view
        if (scrolled + viewportHeight > sectionTop && scrolled < sectionTop + sectionHeight) {
            const relativeScroll = scrolled - sectionTop;
            const parallaxSpeed = 0.3;
            const yPos = relativeScroll * parallaxSpeed;
            
            layer.style.transform = `translateY(${yPos}px)`;
        }
    });
}

/**
 * CTA button visibility after 3 epochs
 */
function initCTAVisibility() {
    const ctaButton = document.getElementById('buyButton');
    const actSections = document.querySelectorAll('.section--act[data-epoch]');
    let visitedEpochs = new Set();
    
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.5
    };
    
    const epochObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const epoch = entry.target.dataset.epoch;
                visitedEpochs.add(epoch);
                
                // Show CTA after visiting 3 epochs
                if (visitedEpochs.size >= 3 && ctaButton) {
                    ctaButton.classList.add('visible');
                }
            }
        });
    }, observerOptions);
    
    actSections.forEach(section => epochObserver.observe(section));
}

/**
 * Smooth scroll polyfill for older browsers
 */
if (!('scrollBehavior' in document.documentElement.style)) {
    const smoothScroll = (target) => {
        const targetPosition = target.getBoundingClientRect().top + window.pageYOffset;
        const startPosition = window.pageYOffset;
        const distance = targetPosition - startPosition;
        const duration = 800;
        let start = null;
        
        const animation = (currentTime) => {
            if (start === null) start = currentTime;
            const timeElapsed = currentTime - start;
            const progress = Math.min(timeElapsed / duration, 1);
            const ease = progress < 0.5 
                ? 4 * progress * progress * progress 
                : 1 - Math.pow(-2 * progress + 2, 3) / 2;
            
            window.scrollTo(0, startPosition + distance * ease);
            
            if (timeElapsed < duration) {
                requestAnimationFrame(animation);
            }
        };
        
        requestAnimationFrame(animation);
    };
    
    // Override scrollIntoView for timeline markers
    document.querySelectorAll('.timeline-marker').forEach(marker => {
        marker.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = marker.dataset.section;
            const targetSection = document.getElementById(targetId);
            if (targetSection) {
                smoothScroll(targetSection);
            }
        });
    });
}
