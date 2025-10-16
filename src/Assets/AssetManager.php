<?php
/**
 * Asset Manager
 *
 * @package Zeezicht\Blocks\Assets
 */

namespace Zeezicht\Blocks\Assets;

/**
 * Manages plugin assets (CSS, JS)
 *
 * @since 1.0.0
 */
class AssetManager {

	/**
	 * Registered assets
	 *
	 * @var array
	 */
	private $assets = array();

	/**
	 * Constructor
	 */
	public function __construct() {
		$this->register_assets();
	}

	/**
	 * Register all plugin assets
	 *
	 * @return void
	 */
	private function register_assets(): void {
		$this->assets = array(
			'gallery-view' => array(
				'handle'       => 'zeezicht-gallery-view',
				'src'          => ZEEZICHT_BLOCKS_URL . 'build/gallery/view.js',
				'dependencies' => array(),
				'version'      => ZEEZICHT_BLOCKS_VERSION,
				'in_footer'    => true,
				'type'         => 'script',
				'condition'    => 'has_block:zeezicht/gallery',
			),
			'editor-styles' => array(
				'handle'       => 'zeezicht-blocks-editor',
				'src'          => ZEEZICHT_BLOCKS_URL . 'assets/css/editor.css',
				'dependencies' => array(),
				'version'      => ZEEZICHT_BLOCKS_VERSION,
				'type'         => 'style',
				'condition'    => 'editor',
			),
		);
	}

	/**
	 * Enqueue frontend assets
	 *
	 * @return void
	 */
	public function enqueue_frontend_assets(): void {
		// Debug: Always enqueue gallery assets if block exists
		if ( has_block( 'zeezicht/gallery' ) ) {
			// Enqueue frontend CSS
			wp_enqueue_style(
				'zeezicht-gallery-style',
				ZEEZICHT_BLOCKS_URL . 'build/gallery/style-index.css',
				array(),
				ZEEZICHT_BLOCKS_VERSION
			);
			
			// Enqueue frontend JavaScript
			wp_enqueue_script(
				'zeezicht-gallery-view',
				ZEEZICHT_BLOCKS_URL . 'build/gallery/view.js',
				array(),
				ZEEZICHT_BLOCKS_VERSION,
				true
			);
		}

		foreach ( $this->assets as $asset ) {
			if ( ! $this->should_enqueue_asset( $asset, 'frontend' ) ) {
				continue;
			}

			$this->enqueue_asset( $asset );
		}
	}

	/**
	 * Enqueue editor assets
	 *
	 * @return void
	 */
	public function enqueue_editor_assets(): void {
		foreach ( $this->assets as $asset ) {
			if ( ! $this->should_enqueue_asset( $asset, 'editor' ) ) {
				continue;
			}

			$this->enqueue_asset( $asset );
		}
	}

	/**
	 * Check if asset should be enqueued
	 *
	 * @param array  $asset   Asset configuration.
	 * @param string $context Context (frontend or editor).
	 * @return bool
	 */
	private function should_enqueue_asset( array $asset, string $context ): bool {
		if ( ! isset( $asset['condition'] ) ) {
			return true;
		}

		$condition = $asset['condition'];

		// Editor-only assets.
		if ( 'editor' === $condition && 'editor' !== $context ) {
			return false;
		}

		// Block-specific assets.
		if ( 0 === strpos( $condition, 'has_block:' ) ) {
			$block_name = str_replace( 'has_block:', '', $condition );
			return has_block( $block_name );
		}

		return true;
	}

	/**
	 * Enqueue a single asset
	 *
	 * @param array $asset Asset configuration.
	 * @return void
	 */
	private function enqueue_asset( array $asset ): void {
		if ( 'script' === $asset['type'] ) {
			wp_enqueue_script(
				$asset['handle'],
				$asset['src'],
				$asset['dependencies'],
				$asset['version'],
				$asset['in_footer']
			);
		} elseif ( 'style' === $asset['type'] ) {
			wp_enqueue_style(
				$asset['handle'],
				$asset['src'],
				$asset['dependencies'],
				$asset['version']
			);
		}
	}

	/**
	 * Register a new asset
	 *
	 * @param string $key   Asset key.
	 * @param array  $asset Asset configuration.
	 * @return void
	 */
	public function register_asset( string $key, array $asset ): void {
		$this->assets[ $key ] = $asset;
	}

	/**
	 * Get all registered assets
	 *
	 * @return array
	 */
	public function get_assets(): array {
		return $this->assets;
	}
}
