<?php
/**
 * Feature Cards Block
 *
 * @package Zeezicht\Blocks\Blocks\FeatureCards
 */

namespace Zeezicht\Blocks\Blocks\FeatureCards;

use Zeezicht\Blocks\Blocks\AbstractBlock;

/**
 * Feature Cards Block Class
 */
class FeatureCardsBlock extends AbstractBlock {
	/**
	 * Get block name
	 *
	 * @return string
	 */
	protected function get_block_name(): string {
		return 'feature-cards';
	}

	/**
	 * Get block config
	 *
	 * @return array
	 */
	protected function get_block_config(): array {
		// Config is loaded from block.json
		return array();
	}
}
