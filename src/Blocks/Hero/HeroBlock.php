<?php
/**
 * Hero Block
 *
 * @package Zeezicht\Blocks\Blocks\Hero
 */

namespace Zeezicht\Blocks\Blocks\Hero;

use Zeezicht\Blocks\Blocks\AbstractBlock;

/**
 * Hero Block Class
 */
class HeroBlock extends AbstractBlock {
	/**
	 * Get block name
	 *
	 * @return string
	 */
	protected function get_block_name(): string {
		return 'hero';
	}

	/**
	 * Get block config
	 *
	 * @return array
	 */
	protected function get_block_config(): array {
		return array(
			'title'       => __( 'Hero', 'zeezicht-blocks' ),
			'description' => __( 'Een grote hero sectie met titel, ondertitel en call-to-action knop', 'zeezicht-blocks' ),
			'category'    => 'zeezicht',
			'icon'        => 'cover-image',
			'keywords'    => array( 'hero', 'banner', 'header', 'zeezicht' ),
			'supports'    => array(
				'align'  => array( 'wide', 'full' ),
				'anchor' => true,
			),
			'attributes'  => array(
				'title'           => array(
					'type'    => 'string',
					'default' => '',
				),
				'subtitle'        => array(
					'type'    => 'string',
					'default' => '',
				),
				'buttonText'      => array(
					'type'    => 'string',
					'default' => '',
				),
				'buttonUrl'       => array(
					'type'    => 'string',
					'default' => '',
				),
				'backgroundColor' => array(
					'type'    => 'string',
					'default' => '#667eea',
				),
				'textColor'       => array(
					'type'    => 'string',
					'default' => '#ffffff',
				),
				'alignment'       => array(
					'type'    => 'string',
					'default' => 'center',
				),
			),
		);
	}
}
