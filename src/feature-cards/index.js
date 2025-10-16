import { registerBlockType } from '@wordpress/blocks';
import { useBlockProps, MediaUpload, RichText, InspectorControls } from '@wordpress/block-editor';
import { Button, PanelBody, RangeControl, ToggleControl, TextControl } from '@wordpress/components';
import { __ } from '@wordpress/i18n';
import './editor.css';
import './style.css';

registerBlockType('zeezicht/feature-cards', {
    edit: ({ attributes, setAttributes }) => {
        const { cards, columns, showButton } = attributes;
        const blockProps = useBlockProps();

        const addCard = () => {
            setAttributes({
                cards: [...cards, {
                    id: Date.now(),
                    image: '',
                    title: '',
                    subtitle: '',
                    description: '',
                    buttonText: 'Meer info',
                    buttonUrl: ''
                }]
            });
        };

        const updateCard = (index, field, value) => {
            const newCards = [...cards];
            newCards[index][field] = value;
            setAttributes({ cards: newCards });
        };

        const removeCard = (index) => {
            const newCards = [...cards];
            newCards.splice(index, 1);
            setAttributes({ cards: newCards });
        };

        return (
            <>
                <InspectorControls>
                    <PanelBody title={__('Instellingen', 'zeezicht-blocks')}>
                        <RangeControl
                            label={__('Kolommen', 'zeezicht-blocks')}
                            value={columns}
                            onChange={(value) => setAttributes({ columns: value })}
                            min={1}
                            max={4}
                        />
                        <ToggleControl
                            label={__('Toon Button', 'zeezicht-blocks')}
                            checked={showButton}
                            onChange={(value) => setAttributes({ showButton: value })}
                        />
                    </PanelBody>
                </InspectorControls>

                <div {...blockProps}>
                    <div className="feature-cards-editor">
                        <div className="feature-cards-grid" style={{ gridTemplateColumns: `repeat(${columns}, 1fr)` }}>
                            {cards.map((card, index) => (
                                <div key={card.id} className="feature-card-editor">
                                    <MediaUpload
                                        onSelect={(media) => updateCard(index, 'image', media.url)}
                                        allowedTypes={['image']}
                                        value={card.image}
                                        render={({ open }) => (
                                            <div className="feature-card-image" onClick={open}>
                                                {card.image ? (
                                                    <img src={card.image} alt="" />
                                                ) : (
                                                    <div className="feature-card-placeholder">
                                                        {__('Klik om afbeelding te selecteren', 'zeezicht-blocks')}
                                                    </div>
                                                )}
                                            </div>
                                        )}
                                    />
                                    <div className="feature-card-content">
                                        <RichText
                                            tagName="h3"
                                            value={card.title}
                                            onChange={(value) => updateCard(index, 'title', value)}
                                            placeholder={__('Titel...', 'zeezicht-blocks')}
                                        />
                                        <RichText
                                            tagName="p"
                                            className="feature-card-subtitle"
                                            value={card.subtitle}
                                            onChange={(value) => updateCard(index, 'subtitle', value)}
                                            placeholder={__('Ondertitel...', 'zeezicht-blocks')}
                                        />
                                        <RichText
                                            tagName="p"
                                            className="feature-card-description"
                                            value={card.description}
                                            onChange={(value) => updateCard(index, 'description', value)}
                                            placeholder={__('Beschrijving...', 'zeezicht-blocks')}
                                        />
                                        {showButton && (
                                            <div className="feature-card-button-fields">
                                                <input
                                                    type="text"
                                                    value={card.buttonText || ''}
                                                    onChange={(e) => updateCard(index, 'buttonText', e.target.value)}
                                                    placeholder={__('Button tekst...', 'zeezicht-blocks')}
                                                    className="feature-card-input"
                                                />
                                                <input
                                                    type="url"
                                                    value={card.buttonUrl || ''}
                                                    onChange={(e) => updateCard(index, 'buttonUrl', e.target.value)}
                                                    placeholder={__('Button URL...', 'zeezicht-blocks')}
                                                    className="feature-card-input"
                                                />
                                            </div>
                                        )}
                                    </div>
                                    <Button
                                        onClick={() => removeCard(index)}
                                        isDestructive
                                        isSmall
                                        className="feature-card-remove"
                                    >
                                        ×
                                    </Button>
                                </div>
                            ))}
                        </div>
                        <Button onClick={addCard} variant="primary">
                            {__('Kaart Toevoegen', 'zeezicht-blocks')}
                        </Button>
                    </div>
                </div>
            </>
        );
    },

    save: ({ attributes }) => {
        const { cards, columns, showButton } = attributes;
        const blockProps = useBlockProps.save({ className: 'feature-cards' });

        if (cards.length === 0) return null;

        return (
            <div {...blockProps}>
                <div className="feature-cards-grid" style={{ gridTemplateColumns: `repeat(${columns}, 1fr)` }}>
                    {cards.map((card) => (
                        <div key={card.id} className="feature-card">
                            <div className="feature-card-image">
                                <img src={card.image} alt={card.title} />
                            </div>
                            <div className="feature-card-overlay">
                                <div className="feature-card-content">
                                    <RichText.Content tagName="h3" value={card.title || ''} />
                                    {card.subtitle && <RichText.Content tagName="p" className="feature-card-subtitle" value={card.subtitle} />}
                                    {card.description && <RichText.Content tagName="p" className="feature-card-description" value={card.description} />}
                                    {showButton && card.buttonText && card.buttonUrl && (
                                        <a href={card.buttonUrl} className="feature-card-button">
                                            {card.buttonText}
                                        </a>
                                    )}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        );
    },
});
