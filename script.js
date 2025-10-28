// ===========================
// The Silent Gallery - Script
// ===========================

// DOM Content Loaded
document.addEventListener('DOMContentLoaded', function() {
    initPageLoader();
    initSmoothScroll();
    initScrollAnimations();
    initParallax();
    initStatsCounter();
    initNavigation();
    initLightbox();
    initBackToTop();
    initAmbientElements();
});

// ===========================
// Page Loader
// ===========================
function initPageLoader() {
    const loader = document.querySelector('.page-loader');
    
    window.addEventListener('load', function() {
        setTimeout(function() {
            loader.classList.add('hidden');
            document.body.classList.add('loaded');
        }, 1500);
    });
}

// ===========================
// Smooth Scroll Navigation
// ===========================
function initSmoothScroll() {
    const navLinks = document.querySelectorAll('.nav-link');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                const headerOffset = 80;
                const elementPosition = targetSection.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
                
                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// ===========================
// Scroll Animations
// ===========================
function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('aos-animate');
                
                // Trigger counter animation if it's a stat item
                if (entry.target.classList.contains('stat-item')) {
                    const numberElement = entry.target.querySelector('.stat-number');
                    if (numberElement && !numberElement.classList.contains('counted')) {
                        animateCounter(numberElement);
                    }
                }
            }
        });
    }, observerOptions);
    
    // Observe artwork frames
    const artworkFrames = document.querySelectorAll('.artwork-frame');
    artworkFrames.forEach(frame => observer.observe(frame));
    
    // Observe stat items
    const statItems = document.querySelectorAll('.stat-item');
    statItems.forEach(item => observer.observe(item));
}

// ===========================
// Parallax Scroll Effect
// ===========================
function initParallax() {
    let ticking = false;
    
    window.addEventListener('scroll', function() {
        if (!ticking) {
            window.requestAnimationFrame(function() {
                applyParallax();
                ticking = false;
            });
            ticking = true;
        }
    });
}

function applyParallax() {
    const scrolled = window.pageYOffset;
    const parallaxElements = document.querySelectorAll('.artwork-image img');
    
    parallaxElements.forEach((element, index) => {
        const frame = element.closest('.artwork-frame');
        const rect = frame.getBoundingClientRect();
        const isVisible = rect.top < window.innerHeight && rect.bottom > 0;
        
        if (isVisible) {
            const speed = 0.1;
            const yPos = (rect.top - window.innerHeight / 2) * speed;
            element.style.transform = `translateY(${yPos}px) scale(1)`;
        }
    });
}

// ===========================
// Stats Counter Animation
// ===========================
function initStatsCounter() {
    // Counter will be triggered by scroll observer
}

function animateCounter(element) {
    const target = parseInt(element.getAttribute('data-target'));
    const duration = 2000;
    const increment = target / (duration / 16);
    let current = 0;
    
    element.classList.add('counted');
    
    const timer = setInterval(function() {
        current += increment;
        if (current >= target) {
            element.textContent = target;
            clearInterval(timer);
        } else {
            element.textContent = Math.floor(current);
        }
    }, 16);
}

// ===========================
// Navigation Enhancement
// ===========================
function initNavigation() {
    const nav = document.querySelector('.nav');
    let lastScroll = 0;
    
    window.addEventListener('scroll', function() {
        const currentScroll = window.pageYOffset;
        
        // Add shadow on scroll
        if (currentScroll > 100) {
            nav.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.08)';
        } else {
            nav.style.boxShadow = 'none';
        }
        
        lastScroll = currentScroll;
    });
    
    // Active link highlighting
    const sections = document.querySelectorAll('section[id]');
    
    window.addEventListener('scroll', function() {
        let current = '';
        const scrollPosition = window.pageYOffset + 150;
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            
            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                current = section.getAttribute('id');
            }
        });
        
        document.querySelectorAll('.nav-link').forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === '#' + current) {
                link.classList.add('active');
            }
        });
    });
}

// ===========================
// Artwork Hover Enhancement
// ===========================
document.addEventListener('DOMContentLoaded', function() {
    const artworkFrames = document.querySelectorAll('.artwork-frame');
    
    artworkFrames.forEach(frame => {
        const border = frame.querySelector('.frame-border');
        
        frame.addEventListener('mouseenter', function() {
            // Add subtle glow effect
            border.style.transition = 'all 0.6s cubic-bezier(0.4, 0, 0.2, 1)';
        });
        
        frame.addEventListener('mouseleave', function() {
            border.style.transition = 'all 0.6s cubic-bezier(0.4, 0, 0.2, 1)';
        });
    });
});

// ===========================
// Smooth Page Load
// ===========================
window.addEventListener('load', function() {
    document.body.style.opacity = '1';
    
    // Trigger initial parallax calculation
    applyParallax();
});

// ===========================
// Cursor Effect (Desktop Only)
// ===========================
if (window.matchMedia('(min-width: 1024px)').matches) {
    const cursor = document.createElement('div');
    cursor.className = 'custom-cursor';
    cursor.style.cssText = `
        position: fixed;
        width: 8px;
        height: 8px;
        border-radius: 50%;
        background-color: rgba(201, 169, 97, 0.6);
        pointer-events: none;
        z-index: 9999;
        transition: transform 0.2s ease, opacity 0.3s ease;
        opacity: 0;
    `;
    document.body.appendChild(cursor);
    
    let mouseX = 0;
    let mouseY = 0;
    let cursorX = 0;
    let cursorY = 0;
    
    document.addEventListener('mousemove', function(e) {
        mouseX = e.clientX;
        mouseY = e.clientY;
        cursor.style.opacity = '1';
    });
    
    document.addEventListener('mouseleave', function() {
        cursor.style.opacity = '0';
    });
    
    function animateCursor() {
        const delay = 0.1;
        cursorX += (mouseX - cursorX) * delay;
        cursorY += (mouseY - cursorY) * delay;
        
        cursor.style.left = cursorX + 'px';
        cursor.style.top = cursorY + 'px';
        
        requestAnimationFrame(animateCursor);
    }
    
    animateCursor();
    
    // Expand cursor on interactive elements
    const interactiveElements = document.querySelectorAll('a, button, .artwork-frame');
    
    interactiveElements.forEach(el => {
        el.addEventListener('mouseenter', function() {
            cursor.style.transform = 'scale(3)';
            cursor.style.backgroundColor = 'rgba(201, 169, 97, 0.3)';
        });
        
        el.addEventListener('mouseleave', function() {
            cursor.style.transform = 'scale(1)';
            cursor.style.backgroundColor = 'rgba(201, 169, 97, 0.6)';
        });
    });
}

// ===========================
// Performance Optimization
// ===========================
// Debounce function for resize events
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

// Handle resize events
window.addEventListener('resize', debounce(function() {
    applyParallax();
}, 250));

// ===========================
// Accessibility Enhancements
// ===========================
document.addEventListener('keydown', function(e) {
    // Skip to main content with keyboard
    if (e.key === 'Tab' && e.shiftKey === false) {
        const focusedElement = document.activeElement;
        
        if (focusedElement && focusedElement.classList.contains('nav-link')) {
            focusedElement.style.outline = '2px solid #c9a961';
        }
    }
});

// Remove outline on mouse click
document.addEventListener('mousedown', function() {
    document.querySelectorAll('.nav-link').forEach(link => {
        link.style.outline = 'none';
    });
});

// ===========================
// Image Lazy Loading Enhancement
// ===========================
if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver(function(entries, observer) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.classList.add('loaded');
                observer.unobserve(img);
            }
        });
    });
    
    const images = document.querySelectorAll('.artwork-image img');
    images.forEach(img => imageObserver.observe(img));
}

// ===========================
// Lightbox Modal
// ===========================
function initLightbox() {
    const lightboxModal = document.getElementById('lightboxModal');
    const lightboxImage = lightboxModal.querySelector('.lightbox-image');
    const lightboxTitle = lightboxModal.querySelector('.lightbox-title');
    const lightboxDescription = lightboxModal.querySelector('.lightbox-description');
    const closeBtn = lightboxModal.querySelector('.lightbox-close');
    const prevBtn = lightboxModal.querySelector('.lightbox-prev');
    const nextBtn = lightboxModal.querySelector('.lightbox-next');
    
    const artworkImages = document.querySelectorAll('[data-lightbox="artwork"]');
    let currentIndex = 0;
    let artworksData = [];
    
    // Collect artwork data
    artworkImages.forEach((artwork, index) => {
        const img = artwork.querySelector('img');
        const overlay = artwork.querySelector('.artwork-overlay');
        const title = overlay.querySelector('.artwork-title').textContent;
        const description = overlay.querySelector('.artwork-description').textContent;
        const fullSrc = img.getAttribute('data-full') || img.src;
        
        artworksData.push({
            src: fullSrc,
            title: title,
            description: description
        });
        
        // Click to open lightbox
        artwork.addEventListener('click', function() {
            currentIndex = index;
            openLightbox(currentIndex);
        });
    });
    
    function openLightbox(index) {
        const artwork = artworksData[index];
        lightboxImage.src = artwork.src;
        lightboxImage.alt = artwork.title;
        lightboxTitle.textContent = artwork.title;
        lightboxDescription.textContent = artwork.description;
        
        lightboxModal.classList.add('active');
        document.body.style.overflow = 'hidden';
    }
    
    function closeLightbox() {
        lightboxModal.classList.remove('active');
        document.body.style.overflow = '';
    }
    
    function showNext() {
        currentIndex = (currentIndex + 1) % artworksData.length;
        openLightbox(currentIndex);
    }
    
    function showPrev() {
        currentIndex = (currentIndex - 1 + artworksData.length) % artworksData.length;
        openLightbox(currentIndex);
    }
    
    // Event listeners
    closeBtn.addEventListener('click', closeLightbox);
    nextBtn.addEventListener('click', showNext);
    prevBtn.addEventListener('click', showPrev);
    
    // Close on overlay click
    lightboxModal.querySelector('.lightbox-overlay').addEventListener('click', closeLightbox);
    
    // Keyboard navigation
    document.addEventListener('keydown', function(e) {
        if (!lightboxModal.classList.contains('active')) return;
        
        if (e.key === 'Escape') closeLightbox();
        if (e.key === 'ArrowRight') showNext();
        if (e.key === 'ArrowLeft') showPrev();
    });
}

// ===========================
// Back to Top Button
// ===========================
function initBackToTop() {
    const backToTopBtn = document.getElementById('backToTop');
    
    window.addEventListener('scroll', function() {
        if (window.pageYOffset > 500) {
            backToTopBtn.classList.add('visible');
        } else {
            backToTopBtn.classList.remove('visible');
        }
    });
    
    backToTopBtn.addEventListener('click', function() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

// ===========================
// Ambient Elements Animation
// ===========================
function initAmbientElements() {
    const ambientCircles = document.querySelectorAll('.ambient-circle');
    let mouseX = 0;
    let mouseY = 0;
    
    document.addEventListener('mousemove', function(e) {
        mouseX = e.clientX / window.innerWidth;
        mouseY = e.clientY / window.innerHeight;
    });
    
    function animateAmbient() {
        ambientCircles.forEach((circle, index) => {
            const speed = (index + 1) * 0.5;
            const x = mouseX * 20 * speed;
            const y = mouseY * 20 * speed;
            
            circle.style.transform = `translate(${x}px, ${y}px)`;
        });
        
        requestAnimationFrame(animateAmbient);
    }
    
    animateAmbient();
}

// ===========================
// Enhanced Text Animations
// ===========================
function initTextAnimations() {
    const observerOptions = {
        threshold: 0.5,
        rootMargin: '0px'
    };
    
    const textObserver = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('text-reveal');
            }
        });
    }, observerOptions);
    
    const textElements = document.querySelectorAll('.about-intro, .about-body');
    textElements.forEach(el => textObserver.observe(el));
}

// Initialize text animations
document.addEventListener('DOMContentLoaded', initTextAnimations);

// ===========================
// Console Message
// ===========================
console.log('%cThe Silent Gallery', 'font-family: Cormorant Garamond; font-size: 24px; color: #c9a961;');
console.log('%cCurated by Justin John', 'font-family: Poppins; font-size: 12px; color: #666;');
console.log('%c✨ Enhanced Edition', 'font-family: Poppins; font-size: 10px; color: #999;');
