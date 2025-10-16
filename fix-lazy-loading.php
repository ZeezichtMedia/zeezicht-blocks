<?php
/**
 * One-time script to fix lazy loading in gallery blocks
 * 
 * Run this once via: http://localhost/wordpress/wp-content/plugins/zeezicht-blocks/fix-lazy-loading.php
 */

// Load WordPress
require_once dirname(dirname(dirname(dirname(__FILE__)))) . '/wp-load.php';

// Check if user is admin
if (!current_user_can('manage_options')) {
    die('Access denied');
}

global $wpdb;

// Get all posts with gallery blocks
$posts = $wpdb->get_results(
    "SELECT ID, post_content FROM {$wpdb->posts} 
    WHERE post_content LIKE '%wp:zeezicht/gallery%' 
    AND post_status = 'publish'"
);

$updated = 0;

foreach ($posts as $post) {
    $content = $post->post_content;
    
    // Replace loading="lazy" with loading="eager" in gallery slides only
    $new_content = preg_replace(
        '/(<div[^>]*class="[^"]*zeezicht-gallery__slide[^"]*"[^>]*>.*?<img[^>]*)\s+loading="lazy"([^>]*>)/s',
        '$1 loading="eager"$2',
        $content
    );

    if ($content !== $new_content) {
        $wpdb->update(
            $wpdb->posts,
            array('post_content' => $new_content),
            array('ID' => $post->ID)
        );
        $updated++;
        
        echo "Fixed post ID: {$post->ID}<br>";
    }
}

echo "<br><strong>Done! Fixed {$updated} posts.</strong><br>";
echo "<a href='/wordpress/wp-admin/'>Go to Dashboard</a>";
