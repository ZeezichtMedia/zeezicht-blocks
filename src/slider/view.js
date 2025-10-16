/**
 * Simple Slider - Frontend JavaScript
 * Clean, simple, and it just works!
 */

class SimpleSlider {
    constructor(element) {
        this.slider = element;
        this.slides = element.querySelectorAll('.slider-slide');
        this.prevBtn = element.querySelector('.slider-prev');
        this.nextBtn = element.querySelector('.slider-next');
        this.thumbnails = element.querySelectorAll('.slider-thumbnail');
        this.counter = element.querySelector('.slider-counter-current');
        this.currentIndex = 0;
        
        this.init();
    }
    
    init() {
        if (this.slides.length === 0) return;
        
        // Button clicks
        if (this.prevBtn) {
            this.prevBtn.addEventListener('click', () => this.prev());
        }
        if (this.nextBtn) {
            this.nextBtn.addEventListener('click', () => this.next());
        }
        
        // Thumbnail clicks
        this.thumbnails.forEach((thumb, index) => {
            thumb.addEventListener('click', () => this.goTo(index));
        });
        
        // Keyboard
        document.addEventListener('keydown', (e) => {
            if (e.key === 'ArrowLeft') this.prev();
            if (e.key === 'ArrowRight') this.next();
        });
        
        // Touch swipe
        let startX = 0;
        this.slider.addEventListener('touchstart', (e) => {
            startX = e.touches[0].clientX;
        });
        this.slider.addEventListener('touchend', (e) => {
            const endX = e.changedTouches[0].clientX;
            const diff = startX - endX;
            if (Math.abs(diff) > 50) {
                diff > 0 ? this.next() : this.prev();
            }
        });
    }
    
    goTo(index) {
        // Remove active from current
        this.slides[this.currentIndex].classList.remove('active');
        if (this.thumbnails[this.currentIndex]) {
            this.thumbnails[this.currentIndex].classList.remove('active');
        }
        
        // Add active to new
        this.currentIndex = index;
        this.slides[this.currentIndex].classList.add('active');
        if (this.thumbnails[this.currentIndex]) {
            this.thumbnails[this.currentIndex].classList.add('active');
        }
        
        // Update counter
        if (this.counter) {
            this.counter.textContent = index + 1;
        }
    }
    
    next() {
        const nextIndex = (this.currentIndex + 1) % this.slides.length;
        this.goTo(nextIndex);
    }
    
    prev() {
        const prevIndex = (this.currentIndex - 1 + this.slides.length) % this.slides.length;
        this.goTo(prevIndex);
    }
}

// Initialize all sliders
document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('.simple-slider').forEach(slider => {
        new SimpleSlider(slider);
    });
});
