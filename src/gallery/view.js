/**
 * Zeezicht Gallery Block - Frontend JavaScript
 * Lightweight, performance-optimized gallery with keyboard support
 */

window.ZeezichtGallery = class ZeezichtGallery {
    constructor(element) {
        console.log('[ZeezichtGallery] Constructor called', element);
        this.gallery = element;
        this.track = this.gallery.querySelector('.zeezicht-gallery__track');
        this.slides = Array.from(this.gallery.querySelectorAll('.zeezicht-gallery__slide'));
        this.thumbnails = Array.from(this.gallery.querySelectorAll('.zeezicht-gallery__thumbnail'));
        this.prevBtn = this.gallery.querySelector('.zeezicht-gallery__nav-btn--prev');
        this.nextBtn = this.gallery.querySelector('.zeezicht-gallery__nav-btn--next');
        this.counter = this.gallery.querySelector('.zeezicht-gallery__counter-current');
        this.lightbox = this.gallery.querySelector('.zeezicht-gallery__lightbox');
        this.lightboxImg = this.lightbox?.querySelector('img');
        this.lightboxClose = this.lightbox?.querySelector('.zeezicht-gallery__lightbox-close');
        
        this.currentIndex = 0;
        this.totalSlides = this.slides.length;
        this.isAnimating = false;
        this.touchStartX = 0;
        this.touchEndX = 0;
        
        console.log('[ZeezichtGallery] Found slides:', this.totalSlides);
        console.log('[ZeezichtGallery] Found thumbnails:', this.thumbnails.length);
        
        // Ensure body overflow is reset (in case lightbox was stuck open)
        document.body.style.overflow = '';
        
        this.init();
        console.log('[ZeezichtGallery] Init complete');
    }

    init() {
        if (this.totalSlides === 0) return;

        // Force all images to load eagerly (fix for lazy loading with display:none)
        this.slides.forEach(slide => {
            const img = slide.querySelector('img');
            if (img) {
                img.loading = 'eager';
            }
        });

        // Navigation buttons
        if (this.prevBtn && this.nextBtn) {
            this.prevBtn.addEventListener('click', () => this.prev());
            this.nextBtn.addEventListener('click', () => this.next());
            this.updateNavButtons();
        }

        // Thumbnails
        this.thumbnails.forEach((thumb, index) => {
            thumb.addEventListener('click', () => this.goToSlide(index));
        });

        // Keyboard navigation
        document.addEventListener('keydown', (e) => this.handleKeyboard(e));

        // Touch/swipe support
        this.track.addEventListener('touchstart', (e) => this.handleTouchStart(e), { passive: true });
        this.track.addEventListener('touchend', (e) => this.handleTouchEnd(e), { passive: true });

        // Lightbox
        if (this.lightbox) {
            this.slides.forEach((slide, index) => {
                const img = slide.querySelector('img');
                if (img) {
                    img.style.cursor = 'pointer';
                    img.addEventListener('click', () => this.openLightbox(index));
                }
            });

            this.lightboxClose?.addEventListener('click', () => this.closeLightbox());
            this.lightbox.addEventListener('click', (e) => {
                if (e.target === this.lightbox) {
                    this.closeLightbox();
                }
            });
        }

        // Preload next image
        this.preloadNextImage();
    }

    goToSlide(index) {
        if (this.isAnimating || index === this.currentIndex || index < 0 || index >= this.totalSlides) {
            return;
        }

        this.isAnimating = true;

        // Update slides
        this.slides[this.currentIndex].classList.remove('is-active');
        this.slides[index].classList.add('is-active');
        
        // Force load image if lazy
        const img = this.slides[index].querySelector('img');
        if (img && img.loading === 'lazy') {
            img.loading = 'eager';
            // Force browser to load the image
            if (img.dataset.src) {
                img.src = img.dataset.src;
            }
        }

        // Update thumbnails
        if (this.thumbnails.length > 0) {
            this.thumbnails[this.currentIndex].classList.remove('is-active');
            this.thumbnails[index].classList.add('is-active');
        }

        // Update counter
        if (this.counter) {
            this.counter.textContent = index + 1;
        }

        // Transform track
        this.track.style.transform = `translateX(-${index * 100}%)`;

        this.currentIndex = index;

        // Update navigation buttons
        this.updateNavButtons();

        // Preload next image
        this.preloadNextImage();

        setTimeout(() => {
            this.isAnimating = false;
        }, 400);
    }

    next() {
        const nextIndex = this.currentIndex + 1;
        if (nextIndex < this.totalSlides) {
            this.goToSlide(nextIndex);
        }
    }

    prev() {
        const prevIndex = this.currentIndex - 1;
        if (prevIndex >= 0) {
            this.goToSlide(prevIndex);
        }
    }

    updateNavButtons() {
        if (!this.prevBtn || !this.nextBtn) return;

        this.prevBtn.disabled = this.currentIndex === 0;
        this.nextBtn.disabled = this.currentIndex === this.totalSlides - 1;
    }

    handleKeyboard(e) {
        // Only handle if gallery is in viewport
        const rect = this.gallery.getBoundingClientRect();
        const inViewport = rect.top < window.innerHeight && rect.bottom > 0;
        
        if (!inViewport) return;

        if (e.key === 'ArrowLeft') {
            e.preventDefault();
            this.prev();
        } else if (e.key === 'ArrowRight') {
            e.preventDefault();
            this.next();
        } else if (e.key === 'Escape' && this.lightbox) {
            this.closeLightbox();
        }
    }

    handleTouchStart(e) {
        this.touchStartX = e.changedTouches[0].screenX;
    }

    handleTouchEnd(e) {
        this.touchEndX = e.changedTouches[0].screenX;
        this.handleSwipe();
    }

    handleSwipe() {
        const swipeThreshold = 50;
        const diff = this.touchStartX - this.touchEndX;

        if (Math.abs(diff) > swipeThreshold) {
            if (diff > 0) {
                // Swipe left - next
                this.next();
            } else {
                // Swipe right - prev
                this.prev();
            }
        }
    }

    openLightbox(index) {
        if (!this.lightbox || !this.lightboxImg) return;

        const img = this.slides[index].querySelector('img');
        if (!img) return;

        this.lightboxImg.src = img.src;
        this.lightboxImg.alt = img.alt;
        this.lightbox.setAttribute('aria-hidden', 'false');
        document.body.style.overflow = 'hidden';

        // Focus trap
        this.lightboxClose?.focus();
    }

    closeLightbox() {
        if (!this.lightbox) return;

        this.lightbox.setAttribute('aria-hidden', 'true');
        document.body.style.overflow = '';
    }

    preloadNextImage() {
        const nextIndex = this.currentIndex + 1;
        if (nextIndex < this.totalSlides) {
            const nextSlide = this.slides[nextIndex];
            const img = nextSlide.querySelector('img');
            if (img && img.loading === 'lazy') {
                // Force load next image
                const tempImg = new Image();
                tempImg.src = img.src;
            }
        }
    }
}

// Initialize function
function initGalleries() {
    console.log('[Zeezicht Gallery] Init called');
    const galleries = document.querySelectorAll('.zeezicht-gallery');
    console.log('[Zeezicht Gallery] Found galleries:', galleries.length);
    
    galleries.forEach((gallery, index) => {
        console.log(`[Zeezicht Gallery] Processing gallery ${index + 1}`);
        
        if (!gallery.classList.contains('zeezicht-gallery--initialized')) {
            console.log(`[Zeezicht Gallery] Initializing gallery ${index + 1}`);
            try {
                new window.ZeezichtGallery(gallery);
                gallery.classList.add('zeezicht-gallery--initialized');
                console.log(`[Zeezicht Gallery] Gallery ${index + 1} initialized successfully`);
            } catch (error) {
                console.error(`[Zeezicht Gallery] Error initializing gallery ${index + 1}:`, error);
            }
        } else {
            console.log(`[Zeezicht Gallery] Gallery ${index + 1} already initialized`);
        }
    });
}

// Initialize immediately if DOM is ready, otherwise wait
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initGalleries);
} else {
    // DOM is already ready (script loaded with defer)
    initGalleries();
}

// Support for dynamic content (e.g., AJAX loaded blocks)
window.zeezichtInitGalleries = initGalleries;
