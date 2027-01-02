<?php
/**
 * Plugin Name:       Click to Copy
 * Plugin URI:        https://wordpress.org/plugins/click-to-copy/
 * Description:       The Click To Copy Block plugin offers a seamless Gutenberg block for one-click content copying.
 * Version:           2.0.8
 * Requires at least: 6.5
 * Requires PHP:      7.4
 * Author:            bPlugins
 * Author URI:        https://bplugins.com
 * License:           GPLv3 or later
 * License URI:       https://www.gnu.org/licenses/gpl-3.0.txt
 * Text Domain:       click-to-copy
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

/*
 * Whether Click to Copy Pro is active on this site (single site or network-wide).
 * Pro replaces this free plugin and registers the same block, post type and shortcode, so while it is
 * active the free code does not load at all. Pro loads first (its folder name sorts first) and defines
 * ctc_fs() and CTC_PLUGIN_VERSION; the folder check also covers a network-active free plugin, which
 * loads before a site-active Pro. A closure, so no global function is declared just for this check.
 */
$ctcb_pro_active = ( static function () {
	if ( function_exists( 'ctc_fs' ) || defined( 'CTC_PLUGIN_VERSION' ) ) {
		return true;
	}

	$active = (array) get_option( 'active_plugins', [] );

	if ( is_multisite() ) {
		$active = array_merge( $active, array_keys( (array) get_site_option( 'active_sitewide_plugins', [] ) ) );
	}

	foreach ( $active as $plugin ) {
		if ( is_string( $plugin ) && 0 === strpos( $plugin, 'click-to-copy-pro/' ) ) {
			return true;
		}
	}

	return false;
} )();

if ( ! $ctcb_pro_active && ! defined( 'CTCB_VERSION' ) ) {
	define( 'CTCB_VERSION', '2.0.8' );
	define( 'CTCB_FILE', __FILE__ );
	define( 'CTCB_DIR_URL', plugin_dir_url( __FILE__ ) );
	define( 'CTCB_DIR_PATH', plugin_dir_path( __FILE__ ) );

	require_once CTCB_DIR_PATH . 'inc/class-ctcb-settings.php';
	require_once CTCB_DIR_PATH . 'inc/AdminMenu.php';
	require_once CTCB_DIR_PATH . 'inc/class-ctcb-rest-controller.php';
	require_once CTCB_DIR_PATH . 'inc/ShortCode.php';

	/**
	 * Registers the block and its translations, and handles the dashboard's "Start Now" link.
	 */
	class CTCB_Plugin {

		/**
		 * Hooks.
		 */
		public function __construct() {
			add_action( 'init', [ $this, 'on_init' ] );
			add_filter( 'default_title', [ $this, 'default_title' ], 10, 2 );
			add_filter( 'default_content', [ $this, 'default_content' ], 10, 2 );
		}

		/**
		 * Registers the block and passes the settings its scripts need.
		 *
		 * @return void
		 */
		public function on_init() {
			// Bundled translations (languages/), used before WordPress.org language packs exist for a locale.
			load_plugin_textdomain( 'click-to-copy', false, dirname( plugin_basename( __FILE__ ) ) . '/languages' ); // phpcs:ignore PluginCheck.CodeAnalysis.DiscouragedFunctions.load_plugin_textdomainFound

			register_block_type( __DIR__ . '/build' );

			wp_set_script_translations( 'ctcb-click-to-copy-editor-script', 'click-to-copy', CTCB_DIR_PATH . 'languages' );
			wp_set_script_translations( 'ctcb-click-to-copy-view-script', 'click-to-copy', CTCB_DIR_PATH . 'languages' );

			$can_manage   = current_user_can( 'manage_options' );
			$google_fonts = CTCB_Settings::google_fonts();

			// "Load Google Fonts" setting, read by src/utils/googleFonts.js before any block CSS is printed.
			wp_add_inline_script(
				'ctcb-click-to-copy-view-script',
				'window.ctcbGoogleFonts = ' . wp_json_encode( [ 'enabled' => $google_fonts ] ) . ';',
				'before'
			);

			wp_add_inline_script(
				'ctcb-click-to-copy-editor-script',
				'window.ctcbGoogleFonts = ' . wp_json_encode(
					[
						'enabled'     => $google_fonts,
						'settingsUrl' => $can_manage ? admin_url( 'admin.php?page=click-to-copy-dashboard#/settings' ) : '',
					]
				) . ';' .
				'window.ctcbEditor = ' . wp_json_encode(
					[
						'pricingUrl' => $can_manage ? admin_url( 'admin.php?page=click-to-copy-dashboard#/pricing' ) : 'https://bplugins.com/products/click-to-copy/pricing/',
					]
				) . ';',
				'before'
			);
		}

		/**
		 * Whether the current request is the dashboard's "Start Now" link (new page with the block).
		 *
		 * @return bool
		 */
		private function is_start_now_request() {
			if ( ! isset( $_GET['ctcb_start'], $_GET['nonce'] ) ) {
				return false;
			}

			if ( ! wp_verify_nonce( sanitize_text_field( wp_unslash( $_GET['nonce'] ) ), 'ctcCreatePage' ) ) {
				return false;
			}

			return current_user_can( 'edit_pages' );
		}

		/**
		 * Title of the page created by "Start Now".
		 *
		 * @param string  $title Default title.
		 * @param WP_Post $post  New post.
		 * @return string
		 */
		public function default_title( $title, $post ) {
			if ( isset( $post->post_type ) && 'page' === $post->post_type && $this->is_start_now_request() ) {
				return __( 'Click To Copy', 'click-to-copy' );
			}

			return $title;
		}

		/**
		 * Content of the page created by "Start Now": one Click to Copy block.
		 *
		 * @param string  $content Default content.
		 * @param WP_Post $post    New post.
		 * @return string
		 */
		public function default_content( $content, $post ) {
			if ( isset( $post->post_type ) && 'page' === $post->post_type && $this->is_start_now_request() ) {
				return '<!-- wp:ctcb/click-to-copy /-->';
			}

			return $content;
		}
	}

	new CTCB_Plugin();

	/**
	 * Adds the "Upgrade to Pro" link to this plugin's row on the Plugins screen.
	 *
	 * @param array  $links Action links.
	 * @param string $file  Plugin basename of the row.
	 * @return array
	 */
	function ctcb_plugin_action_links( $links, $file ) {
		if ( plugin_basename( __FILE__ ) === $file ) {
			$links['help-and-demos'] = sprintf(
				'<a href="%s" target="_blank" rel="noopener noreferrer" style="%s">%s</a>',
				esc_url( 'https://bplugins.com/products/click-to-copy/pricing/?utm_source=admin&utm_medium=plugins' ),
				esc_attr( 'color:#d63638;font-weight:bold;' ),
				esc_html__( 'Upgrade to Pro', 'click-to-copy' )
			);
		}

		return $links;
	}

	add_filter( 'plugin_action_links_' . plugin_basename( __FILE__ ), 'ctcb_plugin_action_links', 10, 2 );
}
