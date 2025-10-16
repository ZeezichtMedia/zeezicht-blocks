import { registerBlockType } from '@wordpress/blocks';
import { useBlockProps, RichText, InspectorControls, URLInput } from '@wordpress/block-editor';
import { PanelBody, TextControl, ColorPicker, SelectControl } from '@wordpress/components';
import { __ } from '@wordpress/i18n';
import './editor.css';
import './style.css';

registerBlockType('zeezicht/hero', {
    edit: ({ attributes, setAttributes }) => {
        const { title, subtitle, buttonText, buttonUrl, backgroundColor, textColor, alignment } = attributes;
        const blockProps = useBlockProps({
            className: `zeezicht-hero zeezicht-hero--${alignment}`,
            style: {
                backgroundColor: backgroundColor,
                color: textColor,
            }
        });

        return (
            <>
                <InspectorControls>
                    <PanelBody title={__('Instellingen', 'zeezicht-blocks')}>
                        <SelectControl
                            label={__('Uitlijning', 'zeezicht-blocks')}
                            value={alignment}
                            options={[
                                { label: 'Links', value: 'left' },
                                { label: 'Midden', value: 'center' },
                                { label: 'Rechts', value: 'right' },
                            ]}
                            onChange={(value) => setAttributes({ alignment: value })}
                        />
                        <p><strong>{__('Achtergrondkleur', 'zeezicht-blocks')}</strong></p>
                        <ColorPicker
                            color={backgroundColor}
                            onChangeComplete={(value) => setAttributes({ backgroundColor: value.hex })}
                        />
                        <p><strong>{__('Tekstkleur', 'zeezicht-blocks')}</strong></p>
                        <ColorPicker
                            color={textColor}
                            onChangeComplete={(value) => setAttributes({ textColor: value.hex })}
                        />
                        <TextControl
                            label={__('Knop URL', 'zeezicht-blocks')}
                            value={buttonUrl}
                            onChange={(value) => setAttributes({ buttonUrl: value })}
                        />
                    </PanelBody>
                </InspectorControls>

                <div {...blockProps}>
                    <div className="zeezicht-hero__container">
                        <RichText
                            tagName="h1"
                            className="zeezicht-hero__title"
                            value={title}
                            onChange={(value) => setAttributes({ title: value })}
                            placeholder={__('Voer een titel in...', 'zeezicht-blocks')}
                        />
                        <RichText
                            tagName="p"
                            className="zeezicht-hero__subtitle"
                            value={subtitle}
                            onChange={(value) => setAttributes({ subtitle: value })}
                            placeholder={__('Voer een ondertitel in...', 'zeezicht-blocks')}
                        />
                        <div className="zeezicht-hero__button-wrapper">
                            <RichText
                                tagName="span"
                                className="zeezicht-hero__button"
                                value={buttonText}
                                onChange={(value) => setAttributes({ buttonText: value })}
                                placeholder={__('Knoptekst...', 'zeezicht-blocks')}
                            />
                        </div>
                    </div>
                </div>
            </>
        );
    },

    save: ({ attributes }) => {
        const { title, subtitle, buttonText, buttonUrl, backgroundColor, textColor, alignment } = attributes;
        const blockProps = useBlockProps.save({
            className: `zeezicht-hero zeezicht-hero--${alignment}`,
            style: {
                backgroundColor: backgroundColor,
                color: textColor,
            }
        });

        return (
            <div {...blockProps}>
                <div className="zeezicht-hero__container">
                    <RichText.Content
                        tagName="h1"
                        className="zeezicht-hero__title"
                        value={title}
                    />
                    <RichText.Content
                        tagName="p"
                        className="zeezicht-hero__subtitle"
                        value={subtitle}
                    />
                    {buttonText && (
                        <div className="zeezicht-hero__button-wrapper">
                            <a href={buttonUrl} className="zeezicht-hero__button">
                                {buttonText}
                            </a>
                        </div>
                    )}
                </div>
            </div>
        );
    },
});
