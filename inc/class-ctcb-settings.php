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
		add_action( 'wp_ajax_ctcb_save_google_fonts', [ $this, 'save_google_fonts' ] );
	}

	/**
	 * All settings, merged with the defaults.
	 *
	 * @return array
	 */
	public static function get_options() {
		$defaults = [
			// Whether a Google font chosen in a block's Typography loads from Google. Off until an
			// administrator turns it on, also on a site updated from an earlier version.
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
	 * Whether Google Fonts may load (fonts.googleapis.com). Off unless an administrator turned it on;
	 * a site without a saved choice is off. A choice that is already saved is kept.
	 *
	 * @return bool
	 */
	public static function google_fonts() {
		return (bool) self::get_options()['google_fonts'];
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
