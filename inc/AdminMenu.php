<?php
/**
 * "Click To Copy" admin menu and the Help And Demo dashboard.
 *
 * @package click-to-copy
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

/**
 * Admin menu and dashboard page.
 */
class CTCB_Admin_Menu {

	/**
	 * Hooks.
	 */
	public function __construct() {
		add_action( 'admin_menu', [ $this, 'admin_menu' ] );
		add_action( 'admin_enqueue_scripts', [ $this, 'admin_enqueue_scripts' ] );
	}

	/**
	 * Adds the menu and its "Help And Demo" page.
	 *
	 * @return void
	 */
	public function admin_menu() {
		$icon = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
				<path d="M20.2 8v11c0 .7-.6 1.2-1.2 1.2H6v1.5h13c1.5 0 2.7-1.2 2.7-2.8V8zM18 16.4V4.6c0-.9-.7-1.6-1.6-1.6H4.6C3.7 3 3 3.7 3 4.6v11.8c0 .9.7 1.6 1.6 1.6h11.8c.9 0 1.6-.7 1.6-1.6zm-13.5 0V4.6c0-.1.1-.1.1-.1h11.8c.1 0 .1.1.1.1v11.8c0 .1-.1.1-.1.1H4.6l-.1-.1z" fill="none"></path>
				</svg>';

		add_menu_page(
			esc_html__( 'Click To Copy - bPlugins', 'click-to-copy' ),
			esc_html__( 'Click To Copy', 'click-to-copy' ),
			'manage_options',
			'click-to-copy-dashboard',
			'',
			'data:image/svg+xml;base64,' . base64_encode( $icon ) // phpcs:ignore WordPress.PHP.DiscouragedPHPFunctions.obfuscation_base64_encode -- Menu icon as a data URI.
		);

		add_submenu_page(
			'click-to-copy-dashboard',
			esc_html__( 'Help And Demo - bPlugins', 'click-to-copy' ),
			esc_html__( 'Help And Demo', 'click-to-copy' ),
			'manage_options',
			'click-to-copy-dashboard',
			[ $this, 'render_dashboard_page' ],
			1
		);
	}

	/**
	 * Dashboard container; the React app reads its data-info.
	 *
	 * @return void
	 */
	public function render_dashboard_page() {
		$info = [
			'version'          => CTCB_VERSION,
			'nonce'            => wp_create_nonce( 'ctcCreatePage' ),
			'adminUrl'         => admin_url(),
			'pricingUrl'       => admin_url( 'admin.php?page=click-to-copy-dashboard#/pricing' ),
			'googleFonts'      => CTCB_Settings::google_fonts(),
			'googleFontsNonce' => wp_create_nonce( 'ctcb_google_fonts' ),
		];
		?>
		<div id="CTCBClickToCopy" data-info="<?php echo esc_attr( wp_json_encode( $info ) ); ?>"></div>
		<?php
	}

	/**
	 * Dashboard scripts, only on the dashboard page.
	 *
	 * @param string $hook Current admin page.
	 * @return void
	 */
	public function admin_enqueue_scripts( $hook ) {
		if ( false === strpos( $hook, 'click-to-copy-dashboard' ) ) {
			return;
		}

		$asset_file = CTCB_DIR_PATH . 'build/admin-dashboard.asset.php';
		$asset      = file_exists( $asset_file ) ? require $asset_file : [ 'dependencies' => [], 'version' => CTCB_VERSION ];

		// wp-util provides wp.ajax (used by useWPAjax). It is a runtime global, not an import, so
		// wp-scripts does not add it to the asset dependencies.
		$dependencies = array_unique( array_merge( $asset['dependencies'], [ 'wp-util' ] ) );

		wp_enqueue_style( 'ctcb-admin-dashboard', CTCB_DIR_URL . 'build/admin-dashboard.css', [], $asset['version'] );
		wp_enqueue_script( 'ctcb-admin-dashboard', CTCB_DIR_URL . 'build/admin-dashboard.js', $dependencies, $asset['version'], true );
		wp_set_script_translations( 'ctcb-admin-dashboard', 'click-to-copy', CTCB_DIR_PATH . 'languages' );
	}
}

new CTCB_Admin_Menu();
