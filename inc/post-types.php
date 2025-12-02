<?php
/**
 * Custom post type registration.
 *
 * Registers any custom post types used by the theme.
 *
 * @package LightSpeed_FSE
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

/**
 * Register theme custom post types.
 *
 * @return void
 */
function lightspeed_fse_register_post_types() {
	// Register custom post types here when you need them.
	// Example: lightspeed_fse_register_project_cpt().
}

add_action( 'init', 'lightspeed_fse_register_post_types' );
