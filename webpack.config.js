const defaultConfig = require('@wordpress/scripts/config/webpack.config');
const path = require('path');

module.exports = {
    ...defaultConfig,
    entry: {
        // Gallery Block
        'gallery/index': path.resolve(__dirname, 'src/gallery/index.js'),
        'gallery/view': path.resolve(__dirname, 'src/gallery/view.js'),
        
        // Hero Block
        'hero/index': path.resolve(__dirname, 'src/hero/index.js'),
        
        // Simple Slider Block
        'slider/index': path.resolve(__dirname, 'src/slider/index.js'),
        'slider/view': path.resolve(__dirname, 'src/slider/view.js'),
        
        // Feature Cards Block
        'feature-cards/index': path.resolve(__dirname, 'src/feature-cards/index.js'),
    },
    output: {
        path: path.resolve(__dirname, 'build'),
        filename: '[name].js',
    },
};
