<?php
/**
 * Lazy Load Filter
 * 
 * Fixes lazy loading attributes in gallery blocks to prevent black images
 *
 * @package Zeezicht\Blocks\Filters
 */

namespace Zeezicht\Blocks\Filters;

/**
 * Filter to fix lazy loading in gallery blocks
 */
class LazyLoadFilter {

	/**
	 * Initialize the filter
	 *
	 * @return void
	 */
	public function init(): void {
		add_filter( 'render_block', array( $this, 'fix_gallery_lazy_loading' ), 10, 2 );
	}

	/**
	 * Fix lazy loading in gallery blocks
	 *
	 * @param string $block_content Block HTML content.
	 * @param array  $block Block data.
	 * @return string Modified block content.
	 */
	public function fix_gallery_lazy_loading( string $block_content, array $block ): string {
		// Only process our gallery block.
		if ( 'zeezicht/gallery' !== $block['blockName'] ) {
			return $block_content;
		}

		// Replace all loading="lazy" with loading="eager" in gallery slides.
		$block_content = preg_replace(
			'/(<div[^>]*class="[^"]*zeezicht-gallery__slide[^"]*"[^>]*>.*?<img[^>]*)\s+loading="lazy"([^>]*>)/s',
			'$1 loading="eager"$2',
			$block_content
		);

		return $block_content;
	}
}
