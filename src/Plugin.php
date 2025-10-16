<?php
/**
 * Main Plugin Class
 *
 * @package Zeezicht\Blocks
 */

namespace Zeezicht\Blocks;

use Zeezicht\Blocks\Assets\AssetManager;
use Zeezicht\Blocks\Blocks\BlockRegistry;
use Zeezicht\Blocks\Filters\LazyLoadFilter;
use Zeezicht\Blocks\Migrations\FixLazyLoading;

/**
 * Main plugin class that bootstraps the plugin
 *
 * @since 1.0.0
 */
final class Plugin {

	/**
	 * Plugin version
	 *
	 * @var string
	 */
	const VERSION = '1.0.3';

	/**
	 * Singleton instance
	 *
	 * @var Plugin|null
	 */
	private static $instance = null;

	/**
	 * Asset manager instance
	 *
	 * @var AssetManager
	 */
	private $asset_manager;

	/**
	 * Block registry instance
	 *
	 * @var BlockRegistry
	 */
	private $block_registry;

	/**
	 * Lazy load filter instance
	 *
	 * @var LazyLoadFilter
	 */
	private $lazy_load_filter;

	/**
	 * Get singleton instance
	 *
	 * @return Plugin
	 */
	public static function instance(): Plugin {
		if ( null === self::$instance ) {
			self::$instance = new self();
		}

		return self::$instance;
	}

	/**
	 * Private constructor to enforce singleton
	 */
	private function __construct() {
		$this->init();
	}

	/**
	 * Initialize the plugin
	 *
	 * @return void
	 */
	private function init(): void {
		$this->define_constants();
		$this->init_components();
		$this->register_hooks();
	}

	/**
	 * Define plugin constants
	 *
	 * @return void
	 */
	private function define_constants(): void {
		if ( ! defined( 'ZEEZICHT_BLOCKS_VERSION' ) ) {
			define( 'ZEEZICHT_BLOCKS_VERSION', self::VERSION );
		}

		if ( ! defined( 'ZEEZICHT_BLOCKS_PATH' ) ) {
			define( 'ZEEZICHT_BLOCKS_PATH', plugin_dir_path( dirname( __FILE__ ) ) );
		}

		if ( ! defined( 'ZEEZICHT_BLOCKS_URL' ) ) {
			define( 'ZEEZICHT_BLOCKS_URL', plugin_dir_url( dirname( __FILE__ ) ) );
		}

		if ( ! defined( 'ZEEZICHT_BLOCKS_FILE' ) ) {
			define( 'ZEEZICHT_BLOCKS_FILE', dirname( dirname( __FILE__ ) ) . '/zeezicht-blocks.php' );
		}
	}

	/**
	 * Initialize plugin components
	 *
	 * @return void
	 */
	private function init_components(): void {
		$this->asset_manager     = new AssetManager();
		$this->block_registry    = new BlockRegistry( $this->asset_manager );
		$this->lazy_load_filter  = new LazyLoadFilter();
		$this->lazy_load_filter->init();
	}

	/**
	 * Register WordPress hooks
	 *
	 * @return void
	 */
	private function register_hooks(): void {
		add_action( 'init', array( $this->block_registry, 'register_blocks' ) );
		add_action( 'wp_enqueue_scripts', array( $this->asset_manager, 'enqueue_frontend_assets' ) );
		add_action( 'enqueue_block_editor_assets', array( $this->asset_manager, 'enqueue_editor_assets' ) );
		add_filter( 'block_categories_all', array( $this->block_registry, 'register_block_category' ), 10, 2 );
	}

	/**
	 * Get asset manager instance
	 *
	 * @return AssetManager
	 */
	public function get_asset_manager(): AssetManager {
		return $this->asset_manager;
	}

	/**
	 * Get block registry instance
	 *
	 * @return BlockRegistry
	 */
	public function get_block_registry(): BlockRegistry {
		return $this->block_registry;
	}

	/**
	 * Prevent cloning
	 */
	private function __clone() {}

	/**
	 * Prevent unserializing
	 */
	public function __wakeup() {
		throw new \Exception( 'Cannot unserialize singleton' );
	}
}
