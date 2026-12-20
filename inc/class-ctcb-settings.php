<?php
/**
 * Plugin settings: "Load Google Fonts".
 *
 * @package click-to-copy
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

/**
 * Stores the plugin settings (option ctcb_settings) and saves the dashboard toggle.
 */
class CTCB_Settings {

	const OPTION = 'ctcb_settings';

	/**
	 * Hooks.
	 */
	public function __construct() {
		add_action( 'init', [ $this, 'maybe_add_google_fonts_option' ], 5 );
		add_action( 'wp_ajax_ctcb_save_google_fonts', [ $this, 'save_google_fonts' ] );
	}

	/**
	 * All settings, merged with the defaults.
	 *
	 * @return array
	 */
	public static function get_options() {
		$defaults = [
			// Whether a Google font chosen in a block's Typography loads from Google. Off on a new site;
			// see maybe_add_google_fonts_option() for sites updated from an earlier version.
			'google_fonts' => false,
		];

		$options = get_option( self::OPTION, [] );

		return wp_parse_args( is_array( $options ) ? $options : [], $defaults );
	}

	/**
	 * Saves some settings.
	 *
	 * @param array $new_options Settings to change.
	 * @return bool
	 */
	public static function update_options( $new_options ) {
		return update_option( self::OPTION, array_merge( self::get_options(), $new_options ) );
	}

	/**
	 * Whether Google Fonts may load (fonts.googleapis.com). Off unless an administrator turned it on,
	 * or the site already showed a Google font before this setting existed.
	 *
	 * @return bool
	 */
	public static function google_fonts() {
		return (bool) self::get_options()['google_fonts'];
	}

	/**
	 * Gives the "Load Google Fonts" setting its first value, once per site (runs until the key exists).
	 *
	 * A new site starts with Google Fonts off. A site that used the plugin before the setting existed and
	 * already shows a Google font in a block starts with it on, so its pages look the same after the update.
	 *
	 * @return void
	 */
	public function maybe_add_google_fonts_option() {
		$stored = get_option( self::OPTION, [] );

		if ( is_array( $stored ) && array_key_exists( 'google_fonts', $stored ) ) {
			return;
		}

		self::update_options( [ 'google_fonts' => $this->site_shows_google_font() ] );
	}

	/**
	 * True when a saved Click to Copy block (post, page, shortcode post, pattern, template or block widget)
	 * loads a Google font.
	 *
	 * @return bool
	 */
	private function site_shows_google_font() {
		global $wpdb;

		// One-time scan when the setting is first added, so no cache.
		// phpcs:ignore WordPress.DB.DirectDatabaseQuery.DirectQuery, WordPress.DB.DirectDatabaseQuery.NoCaching
		$ids = $wpdb->get_col(
			$wpdb->prepare(
				"SELECT ID FROM {$wpdb->posts} WHERE post_content LIKE %s AND post_type <> 'revision' AND post_status NOT IN ( 'trash', 'auto-draft' )",
				'%' . $wpdb->esc_like( '<!-- wp:ctcb/click-to-copy' ) . '%'
			)
		);

		foreach ( $ids as $id ) {
			$post = get_post( $id );
			if ( $post && $this->blocks_show_google_font( parse_blocks( $post->post_content ) ) ) {
				return true;
			}
		}

		foreach ( (array) get_option( 'widget_block', [] ) as $widget ) {
			if ( is_array( $widget ) && ! empty( $widget['content'] ) && is_string( $widget['content'] ) && $this->blocks_show_google_font( parse_blocks( $widget['content'] ) ) ) {
				return true;
			}
		}

		return false;
	}

	/**
	 * Same test as the block styles (src/Components/Common/Style.js): a typography prints a Google Fonts
	 * import when its family is set (not Default), it is not the default "Arial, sans-serif" (which
	 * Google does not serve) and "Load Google Font" was not turned off. Typographies that were never
	 * changed use the block.json defaults, which have no Google font.
	 *
	 * @param array $blocks Parsed blocks.
	 * @return bool
	 */
	private function blocks_show_google_font( $blocks ) {
		foreach ( (array) $blocks as $block ) {
			if ( ! is_array( $block ) ) {
				continue;
			}

			if ( 'ctcb/click-to-copy' === ( $block['blockName'] ?? '' ) && ! empty( $block['attrs'] ) && is_array( $block['attrs'] ) ) {
				$attrs  = $block['attrs'];
				$typos  = [ $attrs['labelTypo'] ?? null, $attrs['inputTypo'] ?? null, $attrs['btnTypo'] ?? null ];
				$typos[] = isset( $attrs['hoverContent'] ) && is_array( $attrs['hoverContent'] ) ? ( $attrs['hoverContent']['typo'] ?? null ) : null;

				foreach ( $typos as $typo ) {
					if ( ! is_array( $typo ) ) {
						continue;
					}

					$family = array_key_exists( 'fontFamily', $typo ) ? $typo['fontFamily'] : 'Default';
					$upload = array_key_exists( 'isUploadFont', $typo ) ? $typo['isUploadFont'] : true;

					if ( $upload && is_string( $family ) && '' !== $family && ! in_array( $family, [ 'Default', 'Arial, sans-serif' ], true ) ) {
						return true;
					}
				}
			}

			if ( ! empty( $block['innerBlocks'] ) && $this->blocks_show_google_font( $block['innerBlocks'] ) ) {
				return true;
			}
		}

		return false;
	}

	/**
	 * Saves the dashboard "Load Google Fonts" toggle via AJAX: reads $_POST['nonce'] and $_POST['enabled'].
	 *
	 * @return void
	 */
	public function save_google_fonts() {
		check_ajax_referer( 'ctcb_google_fonts', 'nonce' );

		if ( ! current_user_can( 'manage_options' ) ) {
			wp_send_json_error( [ 'message' => __( 'You do not have permission to perform this action.', 'click-to-copy' ) ], 403 );
		}

		$enabled = isset( $_POST['enabled'] ) && 'true' === sanitize_text_field( wp_unslash( $_POST['enabled'] ) );

		self::update_options( [ 'google_fonts' => $enabled ] );

		wp_send_json_success(
			[
				'enabled' => $enabled,
				'message' => $enabled
					? __( 'Google Fonts are on. Fonts chosen in a block now load from Google.', 'click-to-copy' )
					: __( 'Google Fonts are off. Nothing is loaded from Google.', 'click-to-copy' ),
			]
		);
	}
}

new CTCB_Settings();
