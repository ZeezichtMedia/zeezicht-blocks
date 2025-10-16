<?php
/**
 * Abstract Block Class
 *
 * @package Zeezicht\Blocks\Blocks
 */

namespace Zeezicht\Blocks\Blocks;

use Zeezicht\Blocks\Assets\AssetManager;

/**
 * Base class for all blocks
 *
 * @since 1.0.0
 */
abstract class AbstractBlock implements BlockInterface {

	/**
	 * Block name (without namespace)
	 *
	 * @var string
	 */
	protected $name;

	/**
	 * Asset manager instance
	 *
	 * @var AssetManager
	 */
	protected $asset_manager;

	/**
	 * Constructor
	 *
	 * @param AssetManager $asset_manager Asset manager instance.
	 */
	public function __construct( AssetManager $asset_manager ) {
		$this->asset_manager = $asset_manager;
		$this->name          = $this->get_block_name();
	}

	/**
	 * Register the block
	 *
	 * @return void
	 */
	public function register(): void {
		$path = $this->get_path();
		error_log( "Attempting to register block: {$this->name} from path: {$path}" );
		
		if ( ! file_exists( $path . '/block.json' ) ) {
			error_log( "ERROR: block.json not found at: {$path}/block.json" );
			return;
		}
		
		$result = register_block_type( $path );
		
		if ( $result ) {
			error_log( "SUCCESS: Registered block {$this->name}" );
		} else {
			error_log( "FAILED: Could not register block {$this->name}" );
		}
	}

	/**
	 * Get block name with namespace
	 *
	 * @return string
	 */
	public function get_name(): string {
		return 'zeezicht/' . $this->name;
	}

	/**
	 * Get block build path
	 *
	 * @return string
	 */
	public function get_path(): string {
		return ZEEZICHT_BLOCKS_PATH . 'build/' . $this->name;
	}

	/**
	 * Get block source path
	 *
	 * @return string
	 */
	protected function get_source_path(): string {
		return ZEEZICHT_BLOCKS_PATH . 'src/' . $this->name;
	}
}
