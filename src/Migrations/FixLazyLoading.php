<?php
/**
 * Fix Lazy Loading Migration
 * 
 * Fixes all existing gallery blocks in the database
 *
 * @package Zeezicht\Blocks\Migrations
 */

namespace Zeezicht\Blocks\Migrations;

/**
 * Migration to fix lazy loading in all gallery blocks
 */
class FixLazyLoading {

	/**
	 * Run the migration
	 *
	 * @return void
	 */
	public static function run(): void {
		global $wpdb;

		// Get all posts with gallery blocks.
		$posts = $wpdb->get_results(
			"SELECT ID, post_content FROM {$wpdb->posts} 
			WHERE post_content LIKE '%wp:zeezicht/gallery%' 
			AND post_status = 'publish'"
		);

		$updated = 0;

		foreach ( $posts as $post ) {
			$content = $post->post_content;
			
			// Replace loading="lazy" with loading="eager" in gallery slides only.
			$new_content = preg_replace(
				'/(<div[^>]*class="[^"]*zeezicht-gallery__slide[^"]*"[^>]*>.*?<img[^>]*)\s+loading="lazy"([^>]*>)/s',
				'$1 loading="eager"$2',
				$content
			);

			if ( $content !== $new_content ) {
				$wpdb->update(
					$wpdb->posts,
					array( 'post_content' => $new_content ),
					array( 'ID' => $post->ID )
				);
				$updated++;
			}
		}

		// Log result.
		error_log( sprintf( 'Zeezicht Blocks: Fixed lazy loading in %d posts', $updated ) );
	}
}
