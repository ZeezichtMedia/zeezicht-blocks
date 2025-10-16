<?php
/**
 * Block Interface
 *
 * @package Zeezicht\Blocks\Blocks
 */

namespace Zeezicht\Blocks\Blocks;

/**
 * Interface that all blocks must implement
 *
 * @since 1.0.0
 */
interface BlockInterface {

	/**
	 * Register the block
	 *
	 * @return void
	 */
	public function register(): void;

	/**
	 * Get block name
	 *
	 * @return string
	 */
	public function get_name(): string;

	/**
	 * Get block path
	 *
	 * @return string
	 */
	public function get_path(): string;
}
