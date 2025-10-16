<?php
/**
 * Debug: Force enqueue gallery assets
 * 
 * Temporary file to test if CSS/JS loading works
 */

// Force enqueue CSS in header
add_action('wp_head', function() {
    if (has_block('zeezicht/gallery')) {
        ?>
        <style id="zeezicht-gallery-critical-css">
        /* Zeezicht Gallery - Critical CSS - SIMPLIFIED */
        .zeezicht-gallery__viewport {
            position: relative !important;
            max-height: 600px !important;
            overflow: hidden !important;
        }
        .zeezicht-gallery__slide {
            position: absolute !important;
            top: 0 !important;
            left: 0 !important;
            width: 100% !important;
            opacity: 0 !important;
            pointer-events: none !important;
            z-index: 0 !important;
            transition: opacity 0.3s ease !important;
        }
        .zeezicht-gallery__slide.is-active {
            position: relative !important;
            opacity: 1 !important;
            pointer-events: auto !important;
            z-index: 1 !important;
        }
        .zeezicht-gallery__slide figure {
            margin: 0 !important;
        }
        .zeezicht-gallery__slide img {
            display: block !important;
            width: 100% !important;
            max-height: 600px !important;
            height: auto !important;
            object-fit: contain !important;
        }
        .zeezicht-gallery__main {
            background: #f0f0f0;
            border-radius: 8px;
            overflow: hidden;
            position: relative;
        }
        .zeezicht-gallery__viewport {
            position: relative;
            width: 100%;
            overflow: hidden;
        }
        .zeezicht-gallery__track {
            display: flex;
        }
        .zeezicht-gallery__slide {
            flex: 0 0 100%;
            width: 100%;
        }
        .zeezicht-gallery__slide figure {
            margin: 0;
            aspect-ratio: 16 / 9;
        }
        .zeezicht-gallery__slide img {
            width: 100%;
            height: 100%;
            object-fit: cover;
            display: block;
        }
        .zeezicht-gallery__thumbnails {
            display: grid;
            grid-template-columns: repeat(6, 1fr);
            gap: 8px;
            margin-top: 16px;
        }
        .zeezicht-gallery__thumbnail {
            border: 2px solid transparent;
            border-radius: 4px;
            overflow: hidden;
            cursor: pointer;
            background: none;
            padding: 0;
        }
        .zeezicht-gallery__thumbnail.is-active {
            border-color: #fff;
        }
        .zeezicht-gallery__thumbnail img {
            width: 100%;
            height: auto;
            display: block;
        }
        .zeezicht-gallery__nav {
            position: absolute;
            top: 50%;
            left: 0;
            right: 0;
            transform: translateY(-50%);
            display: flex;
            justify-content: space-between;
            padding: 0 1rem;
            pointer-events: none;
            z-index: 10;
        }
        .zeezicht-gallery__nav-btn {
            pointer-events: all;
            width: 48px;
            height: 48px;
            border-radius: 50%;
            background: rgba(255, 255, 255, 0.9);
            border: none;
            cursor: pointer;
            display: flex;
            align-items: center;
            justify-content: center;
        }
        .zeezicht-gallery__counter {
            position: absolute;
            bottom: 1rem;
            right: 1rem;
            background: rgba(0,0,0,0.7);
            color: #fff;
            padding: 0.5rem 1rem;
            border-radius: 4px;
            font-size: 0.875rem;
            z-index: 10;
        }
        .zeezicht-gallery__lightbox {
            display: none;
            position: fixed;
            top: 0;
            left: 0;
            right: 0;
            bottom: 0;
            background: rgba(0,0,0,0.95);
            z-index: 999999;
            align-items: center;
            justify-content: center;
        }
        .zeezicht-gallery__lightbox[aria-hidden="false"] {
            display: flex;
        }
        .zeezicht-gallery__lightbox-close {
            position: absolute;
            top: 1rem;
            right: 1rem;
            background: rgba(255,255,255,0.9);
            border: none;
            width: 48px;
            height: 48px;
            border-radius: 50%;
            cursor: pointer;
            display: flex;
            align-items: center;
            justify-content: center;
        }
        .zeezicht-gallery__lightbox img {
            max-width: 90vw;
            max-height: 90vh;
            object-fit: contain;
        }
        
        /* Editor Styles */
        .zeezicht-gallery-preview {
            display: grid;
            grid-template-columns: repeat(auto-fill, minmax(120px, 1fr));
            gap: 1rem;
            margin-bottom: 1rem;
        }
        .zeezicht-gallery-preview-item {
            position: relative;
            aspect-ratio: 4 / 3;
            border-radius: 4px;
            overflow: hidden;
            background: #fff;
            border: 2px solid #ddd;
        }
        .zeezicht-gallery-preview-item img {
            width: 100%;
            height: 100%;
            object-fit: cover;
            display: block;
        }
        </style>
        <link rel="stylesheet" href="<?php echo plugins_url('build/gallery/style-index.css', __FILE__); ?>?v=<?php echo time(); ?>" />
        <!-- DEBUG: Gallery CSS force loaded -->
        <?php
    }
}, 999);

// Force enqueue JS in footer
add_action('wp_footer', function() {
    ?>
    <script>
        console.log('DEBUG: Checking if gallery exists...');
        const galleries = document.querySelectorAll('.zeezicht-gallery');
        console.log('Found galleries:', galleries.length);
        
        if (galleries.length > 0) {
            console.log('Gallery HTML:', galleries[0].outerHTML.substring(0, 200));
            
            // Check all images
            const images = galleries[0].querySelectorAll('img');
            images.forEach((img, i) => {
                console.log(`Image ${i + 1}:`, {
                    src: img.src,
                    naturalWidth: img.naturalWidth,
                    naturalHeight: img.naturalHeight,
                    complete: img.complete,
                    loading: img.loading
                });
                
                // Force reload if broken
                if (img.complete && img.naturalWidth === 0) {
                    console.warn(`Image ${i + 1} failed to load, attempting reload...`);
                    const newSrc = img.src;
                    img.src = '';
                    setTimeout(() => img.src = newSrc, 100);
                }
            });
        }
    </script>
    <script src="<?php echo plugins_url('build/gallery/view.js', __FILE__); ?>?v=<?php echo time(); ?>"></script>
    <?php
}, 999);
