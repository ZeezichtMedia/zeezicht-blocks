<?php
/**
 * Debug: Check which blocks are registered
 */

add_action('init', function() {
    error_log('=== ZEEZICHT BLOCKS DEBUG ===');
    
    $registry = WP_Block_Type_Registry::get_instance();
    $blocks = $registry->get_all_registered();
    
    foreach ($blocks as $name => $block) {
        if (strpos($name, 'zeezicht') !== false) {
            error_log("Registered: $name");
        }
    }
    
    // Check if build files exist
    $build_path = plugin_dir_path(__FILE__) . 'build/';
    $folders = ['gallery', 'hero', 'slider'];
    
    foreach ($folders as $folder) {
        $path = $build_path . $folder;
        $exists = is_dir($path) ? 'YES' : 'NO';
        $block_json = file_exists($path . '/block.json') ? 'YES' : 'NO';
        error_log("$folder: dir=$exists, block.json=$block_json");
    }
}, 999);
