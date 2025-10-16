import { registerBlockType } from '@wordpress/blocks';
import { useBlockProps, InspectorControls, MediaUpload, MediaUploadCheck } from '@wordpress/block-editor';
import { PanelBody, ToggleControl, RangeControl, SelectControl, Button } from '@wordpress/components';
import { __ } from '@wordpress/i18n';
import './editor.css';
import './style.css';

registerBlockType('zeezicht/gallery', {
    edit: ({ attributes, setAttributes }) => {
        const { 
            images, 
            showThumbnails, 
            showArrows, 
            showCounter, 
            enableLightbox,
            thumbnailsPerRow,
            imageSize 
        } = attributes;

        const blockProps = useBlockProps({
            className: 'zeezicht-gallery-editor'
        });

        const onSelectImages = (media) => {
            const selectedImages = media.map(img => ({
                id: img.id,
                url: img.url,
                alt: img.alt || '',
                caption: img.caption || '',
                sizes: img.sizes || {}
            }));
            setAttributes({ images: selectedImages });
        };

        const removeImage = (index) => {
            const newImages = [...images];
            newImages.splice(index, 1);
            setAttributes({ images: newImages });
        };

        return (
            <>
                <InspectorControls>
                    <PanelBody title={__('Gallery Instellingen', 'zeezicht-blocks')}>
                        <ToggleControl
                            label={__('Toon thumbnails', 'zeezicht-blocks')}
                            checked={showThumbnails}
                            onChange={(value) => setAttributes({ showThumbnails: value })}
                        />
                        <ToggleControl
                            label={__('Toon navigatie-pijlen', 'zeezicht-blocks')}
                            checked={showArrows}
                            onChange={(value) => setAttributes({ showArrows: value })}
                        />
                        <ToggleControl
                            label={__('Toon teller (1/6)', 'zeezicht-blocks')}
                            checked={showCounter}
                            onChange={(value) => setAttributes({ showCounter: value })}
                        />
                        <ToggleControl
                            label={__('Lightbox inschakelen', 'zeezicht-blocks')}
                            checked={enableLightbox}
                            onChange={(value) => setAttributes({ enableLightbox: value })}
                        />
                        {showThumbnails && (
                            <RangeControl
                                label={__('Thumbnails per rij', 'zeezicht-blocks')}
                                value={thumbnailsPerRow}
                                onChange={(value) => setAttributes({ thumbnailsPerRow: value })}
                                min={3}
                                max={8}
                            />
                        )}
                        <SelectControl
                            label={__('Afbeelding grootte', 'zeezicht-blocks')}
                            value={imageSize}
                            options={[
                                { label: 'Medium', value: 'medium' },
                                { label: 'Large', value: 'large' },
                                { label: 'Full', value: 'full' }
                            ]}
                            onChange={(value) => setAttributes({ imageSize: value })}
                        />
                    </PanelBody>
                </InspectorControls>

                <div {...blockProps}>
                    <MediaUploadCheck>
                        <MediaUpload
                            onSelect={onSelectImages}
                            allowedTypes={['image']}
                            multiple
                            gallery
                            value={images.map(img => img.id)}
                            render={({ open }) => (
                                <div className="zeezicht-gallery-upload">
                                    {images.length === 0 ? (
                                        <Button
                                            onClick={open}
                                            variant="primary"
                                            className="zeezicht-gallery-upload-button"
                                        >
                                            {__('Selecteer Afbeeldingen', 'zeezicht-blocks')}
                                        </Button>
                                    ) : (
                                        <>
                                            <div className="zeezicht-gallery-preview">
                                                {images.map((image, index) => (
                                                    <div key={image.id} className="zeezicht-gallery-preview-item">
                                                        <img src={image.url} alt={image.alt} />
                                                        <Button
                                                            onClick={() => removeImage(index)}
                                                            isDestructive
                                                            isSmall
                                                            className="zeezicht-gallery-remove"
                                                        >
                                                            ×
                                                        </Button>
                                                    </div>
                                                ))}
                                            </div>
                                            <Button
                                                onClick={open}
                                                variant="secondary"
                                                className="zeezicht-gallery-add-more"
                                            >
                                                {__('Meer afbeeldingen toevoegen', 'zeezicht-blocks')}
                                            </Button>
                                        </>
                                    )}
                                </div>
                            )}
                        />
                    </MediaUploadCheck>
                    {images.length > 0 && (
                        <div className="zeezicht-gallery-info">
                            <p>{images.length} {__('afbeeldingen geselecteerd', 'zeezicht-blocks')}</p>
                        </div>
                    )}
                </div>
            </>
        );
    },

    save: ({ attributes }) => {
        const { 
            images, 
            showThumbnails, 
            showArrows, 
            showCounter, 
            enableLightbox,
            thumbnailsPerRow 
        } = attributes;

        const blockProps = useBlockProps.save({
            className: 'zeezicht-gallery',
            'data-show-thumbnails': showThumbnails,
            'data-show-arrows': showArrows,
            'data-show-counter': showCounter,
            'data-enable-lightbox': enableLightbox,
            'data-thumbnails-per-row': thumbnailsPerRow
        });

        if (images.length === 0) {
            return null;
        }

        return (
            <div {...blockProps}>
                <div className="zeezicht-gallery__main">
                    <div className="zeezicht-gallery__viewport">
                        <div className="zeezicht-gallery__track">
                            {images.map((image, index) => (
                                <div 
                                    key={image.id} 
                                    className={`zeezicht-gallery__slide ${index === 0 ? 'is-active' : ''}`}
                                    data-index={index}
                                >
                                    <figure>
                                        <img 
                                            src={image.url} 
                                            alt={image.alt}
                                            loading="eager"
                                        />
                                        {image.caption && (
                                            <figcaption>{image.caption}</figcaption>
                                        )}
                                    </figure>
                                </div>
                            ))}
                        </div>
                    </div>
                    
                    {showArrows && images.length > 1 && (
                        <div className="zeezicht-gallery__nav">
                            <button 
                                className="zeezicht-gallery__nav-btn zeezicht-gallery__nav-btn--prev"
                                aria-label={__('Vorige afbeelding', 'zeezicht-blocks')}
                            >
                                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                                    <path d="M10 12L6 8L10 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                                </svg>
                            </button>
                            <button 
                                className="zeezicht-gallery__nav-btn zeezicht-gallery__nav-btn--next"
                                aria-label={__('Volgende afbeelding', 'zeezicht-blocks')}
                            >
                                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                                    <path d="M6 4L10 8L6 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                                </svg>
                            </button>
                        </div>
                    )}

                    {showCounter && images.length > 1 && (
                        <div className="zeezicht-gallery__counter">
                            <span className="zeezicht-gallery__counter-current">1</span>
                            <span className="zeezicht-gallery__counter-separator">/</span>
                            <span className="zeezicht-gallery__counter-total">{images.length}</span>
                        </div>
                    )}
                </div>

                {showThumbnails && images.length > 1 && (
                    <div className="zeezicht-gallery__thumbnails">
                        {images.map((image, index) => (
                            <button
                                key={image.id}
                                className={`zeezicht-gallery__thumbnail ${index === 0 ? 'is-active' : ''}`}
                                data-index={index}
                                aria-label={`${__('Ga naar afbeelding', 'zeezicht-blocks')} ${index + 1}`}
                            >
                                <img 
                                    src={image.url} 
                                    alt={image.alt}
                                    loading="lazy"
                                />
                            </button>
                        ))}
                    </div>
                )}

                {enableLightbox && (
                    <div className="zeezicht-gallery__lightbox" aria-hidden="true">
                        <button className="zeezicht-gallery__lightbox-close" aria-label={__('Sluiten', 'zeezicht-blocks')}>
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                                <path d="M18 6L6 18M6 6L18 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                            </svg>
                        </button>
                        <div className="zeezicht-gallery__lightbox-content">
                            <img src="" alt="" />
                        </div>
                    </div>
                )}
            </div>
        );
    },
});
