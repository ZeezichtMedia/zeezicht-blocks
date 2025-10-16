<?php
/**
 * Block Registry
 *
 * @package Zeezicht\Blocks\Blocks
 */

namespace Zeezicht\Blocks\Blocks;

use Zeezicht\Blocks\Assets\AssetManager;
use Zeezicht\Blocks\Blocks\Gallery\GalleryBlock;
use Zeezicht\Blocks\Blocks\Hero\HeroBlock;
use Zeezicht\Blocks\Blocks\Slider\SliderBlock;
use Zeezicht\Blocks\Blocks\FeatureCards\FeatureCardsBlock;

/**
 * Manages block registration
 *
 * @since 1.0.0
 */
class BlockRegistry {

	/**
	 * Asset manager instance
	 *
	 * @var AssetManager
	 */
	private $asset_manager;

	/**
	 * Registered blocks
	 *
	 * @var BlockInterface[]
	 */
	private $blocks = array();

	/**
	 * Constructor
	 *
	 * @param AssetManager $asset_manager Asset manager instance.
	 */
	public function __construct( AssetManager $asset_manager ) {
		$this->asset_manager = $asset_manager;
		$this->init_blocks();
	}

	/**
	 * Initialize blocks
	 *
	 * @return void
	 */
	private function init_blocks(): void {
		$this->blocks = array(
			new GalleryBlock( $this->asset_manager ),
			new HeroBlock( $this->asset_manager ),
			new SliderBlock( $this->asset_manager ),
			new FeatureCardsBlock( $this->asset_manager ),
		);
	}

	/**
	 * Register all blocks
	 *
	 * @return void
	 */
	public function register_blocks(): void {
		error_log( 'BlockRegistry::register_blocks() called with ' . count( $this->blocks ) . ' blocks' );
		
		foreach ( $this->blocks as $block ) {
			error_log( 'Registering block: ' . get_class( $block ) );
			$block->register();
		}
	}

	/**
	 * Register block category
	 *
	 * @param array $categories Existing categories.
	 * @return array Modified categories.
	 */
	public function register_block_category( array $categories ): array {
		return array_merge(
			$categories,
			array(
				array(
					'slug'  => 'zeezicht',
					'title' => __( 'Zeezicht Blocks', 'zeezicht-blocks' ),
					'icon'  => 'star-filled',
				),
			)
		);
	}

	/**
	 * Get all registered blocks
	 *
	 * @return BlockInterface[]
	 */
	public function get_blocks(): array {
		return $this->blocks;
	}
}
