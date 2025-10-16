<?php
/**
 * Gallery Block
 *
 * @package Zeezicht\Blocks\Blocks\Gallery
 */

namespace Zeezicht\Blocks\Blocks\Gallery;

use Zeezicht\Blocks\Blocks\AbstractBlock;

/**
 * Gallery block implementation
 *
 * @since 1.0.0
 */
class GalleryBlock extends AbstractBlock {

	/**
	 * Get block name
	 *
	 * @return string
	 */
	protected function get_block_name(): string {
		return 'gallery';
	}

	/**
	 * Get block config
	 *
	 * @return array
	 */
	protected function get_block_config(): array {
		// Config is loaded from block.json in build folder
		return array();
	}

	/**
	 * Register the block
	 *
	 * @return void
	 */
	public function register(): void {
		parent::register();
		$this->register_assets();
	}

	/**
	 * Register block-specific assets
	 *
	 * @return void
	 */
	private function register_assets(): void {
		// Frontend JavaScript is already registered in AssetManager
		// Additional block-specific assets can be registered here
	}
}
