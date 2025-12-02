<?php
/**
 * Theme asset loading.
 *
 * Handles enqueuing styles and scripts for the front end.
 *
 * @package LightSpeed_FSE
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

/**
 * Enqueue theme styles and scripts.
 *
 * @return void
 */
function lightspeed_fse_enqueue_assets() {
	$theme       = wp_get_theme();
	$theme_ver   = $theme->get( 'Version' );
	$theme_build = get_template_directory_uri() . '/build';

	wp_enqueue_style(
		'lightspeed-fse-app',
		$theme_build . '/app.css',
		array(),
		$theme_ver
	);

	wp_enqueue_script(
		'lightspeed-fse-app',
		$theme_build . '/app.js',
		array(),
		$theme_ver,
		true
	);
}

add_action( 'wp_enqueue_scripts', 'lightspeed_fse_enqueue_assets' );
