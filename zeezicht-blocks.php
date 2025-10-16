<?php
/**
 * Plugin Name:       Zeezicht Blocks
 * Plugin URI:        https://zeezicht.nl
 * Description:       Enterprise-level WordPress blocks for Zeezicht websites
 * Version:           1.0.3
 * Requires at least: 6.0
 * Requires PHP:      7.4
 * Author:            Zeezicht Media
 * Author URI:        https://zeezicht.nl
 * License:           GPL v2 or later
 * License URI:       https://www.gnu.org/licenses/gpl-2.0.html
 * Text Domain:       zeezicht-blocks
 *
 * @package Zeezicht\Blocks
 */

namespace Zeezicht\Blocks;

// Exit if accessed directly.
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

// Require Composer autoloader or fallback.
if ( file_exists( __DIR__ . '/vendor/autoload.php' ) ) {
	require_once __DIR__ . '/vendor/autoload.php';
} else {
	require_once __DIR__ . '/autoload.php';
}

// DEBUG: Force load script
require_once __DIR__ . '/debug-enqueue.php';
require_once __DIR__ . '/debug-blocks.php';

/**
 * Initialize the plugin
 *
 * @return void
 */
function init_plugin(): void {
	Plugin::instance();
}

add_action( 'plugins_loaded', __NAMESPACE__ . '\init_plugin' );
