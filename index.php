<?php
/**
 * Fallback index template.
 *
 * Used as a safety net when block templates cannot be rendered.
 *
 * @package LightSpeed_FSE
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

// Fallback for environments that do not fully support block themes.
// Most rendering is handled by block templates in /templates.
get_header();

if ( have_posts() ) {
	while ( have_posts() ) {
		the_post();
		the_content();
	}
}

get_footer();
