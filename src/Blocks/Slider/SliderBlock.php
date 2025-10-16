<?php
/**
 * Simple Slider Block
 *
 * @package Zeezicht\Blocks\Blocks\Slider
 */

namespace Zeezicht\Blocks\Blocks\Slider;

use Zeezicht\Blocks\Blocks\AbstractBlock;

/**
 * Simple Slider Block Class
 */
class SliderBlock extends AbstractBlock {
	/**
	 * Get block name
	 *
	 * @return string
	 */
	protected function get_block_name(): string {
		return 'slider';
	}

	/**
	 * Get block config
	 *
	 * @return array
	 */
	protected function get_block_config(): array {
		// Config is loaded from block.json in build folder
		// This method is kept for backward compatibility
		return array();
	}
}
