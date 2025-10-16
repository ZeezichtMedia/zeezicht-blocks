import { registerBlockType } from '@wordpress/blocks';
import { useBlockProps, MediaUpload, MediaUploadCheck } from '@wordpress/block-editor';
import { Button } from '@wordpress/components';
import { __ } from '@wordpress/i18n';
import './editor.css';
import './style.css';

registerBlockType('zeezicht/slider', {
    edit: ({ attributes, setAttributes }) => {
        const { images } = attributes;
        const blockProps = useBlockProps();

        const onSelectImages = (media) => {
            setAttributes({
                images: media.map(img => ({
                    id: img.id,
                    url: img.url,
                    alt: img.alt || ''
                }))
            });
        };

        const removeImage = (index) => {
            const newImages = [...images];
            newImages.splice(index, 1);
            setAttributes({ images: newImages });
        };

        return (
            <div {...blockProps}>
                <MediaUploadCheck>
                    <MediaUpload
                        onSelect={onSelectImages}
                        allowedTypes={['image']}
                        multiple
                        gallery
                        value={images.map(img => img.id)}
                        render={({ open }) => (
                            <div className="slider-editor">
                                {images.length === 0 ? (
                                    <Button onClick={open} variant="primary">
                                        {__('Selecteer Afbeeldingen', 'zeezicht-blocks')}
                                    </Button>
                                ) : (
                                    <>
                                        <div className="slider-preview">
                                            {images.map((image, index) => (
                                                <div key={image.id} className="slider-preview-item">
                                                    <img src={image.url} alt={image.alt} />
                                                    <Button
                                                        onClick={() => removeImage(index)}
                                                        isDestructive
                                                        isSmall
                                                    >
                                                        ×
                                                    </Button>
                                                </div>
                                            ))}
                                        </div>
                                        <Button onClick={open} variant="secondary">
                                            {__('Meer toevoegen', 'zeezicht-blocks')}
                                        </Button>
                                    </>
                                )}
                            </div>
                        )}
                    />
                </MediaUploadCheck>
            </div>
        );
    },

    save: ({ attributes }) => {
        const { images } = attributes;
        const blockProps = useBlockProps.save({ className: 'simple-slider' });

        if (images.length === 0) return null;

        return (
            <div {...blockProps}>
                <div className="slider-container">
                    {images.map((image, index) => (
                        <div 
                            key={image.id} 
                            className={`slider-slide${index === 0 ? ' active' : ''}`}
                        >
                            <img src={image.url} alt={image.alt} />
                        </div>
                    ))}
                </div>
                {images.length > 1 && (
                    <>
                        <button className="slider-prev" aria-label="Previous">‹</button>
                        <button className="slider-next" aria-label="Next">›</button>
                        <div className="slider-counter">
                            <span className="slider-counter-current">1</span>
                            <span className="slider-counter-separator"> / </span>
                            <span className="slider-counter-total">{images.length}</span>
                        </div>
                        <div className="slider-thumbnails">
                            {images.map((image, index) => (
                                <button
                                    key={image.id}
                                    className={`slider-thumbnail${index === 0 ? ' active' : ''}`}
                                    data-index={index}
                                    aria-label={`Go to slide ${index + 1}`}
                                >
                                    <img src={image.url} alt={image.alt} />
                                </button>
                            ))}
                        </div>
                    </>
                )}
            </div>
        );
    },
});
