<?php
/**
 * Theme setup functions.
 *
 * Registers theme supports, menus, and core configuration.
 *
 * @package LightSpeed_FSE
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

/**
 * Set up theme supports and register theme features.
 *
 * @return void
 */
function lightspeed_fse_theme_setup() {
	add_theme_support( 'title-tag' );
	add_theme_support( 'post-thumbnails' );
	add_theme_support( 'responsive-embeds' );
	add_theme_support( 'wp-block-styles' );
	add_theme_support( 'editor-styles' );
	add_theme_support( 'align-wide' );
	add_theme_support(
		'html5',
		array(
			'search-form',
			'comment-form',
			'comment-list',
			'gallery',
			'caption',
			'style',
			'script',
		)
	);

	register_nav_menus(
		array(
			'primary' => __( 'Primary Menu', 'lightspeed-fse' ),
		)
	);
}

add_action( 'after_setup_theme', 'lightspeed_fse_theme_setup' );
