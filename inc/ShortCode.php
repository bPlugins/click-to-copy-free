<?php
/**
 * "ShortCodes" post type (ctc) and the [ctc id=N] shortcode.
 *
 * The post type and shortcode names are stored in users' content and shared with Click to Copy Pro,
 * so they keep their original "ctc" names.
 *
 * @package click-to-copy
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

/**
 * Post type, shortcode and the shortcode column of the ShortCodes list.
 */
class CTCB_Shortcode {

	/**
	 * Post type name (stored data, kept).
	 *
	 * @var string
	 */
	private $post_type = 'ctc';

	/**
	 * Hooks.
	 */
	public function __construct() {
		add_shortcode( 'ctc', [ $this, 'on_add_shortcode' ] );
		add_action( 'admin_enqueue_scripts', [ $this, 'admin_enqueue_scripts' ] );
		add_action( 'init', [ $this, 'on_init' ] );
		add_filter( 'manage_ctc_posts_columns', [ $this, 'manage_posts_columns' ], 10 );
		add_action( 'manage_ctc_posts_custom_column', [ $this, 'manage_posts_custom_columns' ], 10, 2 );
		add_filter( 'use_block_editor_for_post', [ $this, 'use_block_editor_for_post' ], 999, 2 );
	}

	/**
	 * Registers the post type.
	 *
	 * @return void
	 */
	public function on_init() {
		register_post_type(
			'ctc',
			[
				'labels'              => [
					'name'          => __( 'ShortCodes', 'click-to-copy' ),
					'singular_name' => __( 'ShortCode', 'click-to-copy' ),
					'add_new'       => __( 'Add New', 'click-to-copy' ),
					'add_new_item'  => __( 'Add New ShortCode', 'click-to-copy' ),
					'edit_item'     => __( 'Edit ShortCode', 'click-to-copy' ),
					'new_item'      => __( 'New ShortCode', 'click-to-copy' ),
					'view_item'     => __( 'View ShortCode', 'click-to-copy' ),
					'search_items'  => __( 'Search ShortCodes', 'click-to-copy' ),
					'not_found'     => __( 'Sorry, we couldn\'t find the ShortCode you are looking for.', 'click-to-copy' ),
				],
				'public'              => false,
				'show_ui'             => true,
				'show_in_rest'        => true,
				'rest_controller_class' => 'CTCB_REST_Controller',
				'publicly_queryable'  => false,
				'show_in_menu'        => 'click-to-copy-dashboard',
				'exclude_from_search' => true,
				'menu_position'       => 14,
				'has_archive'         => false,
				'hierarchical'        => false,
				'capability_type'     => 'page',
				'rewrite'             => false,
				'supports'            => [ 'title', 'editor' ],
				'template'            => [ [ 'ctcb/click-to-copy' ] ],
				'template_lock'       => 'all',
			]
		);
	}

	/**
	 * [ctc id=N]: renders the Click to Copy block of ShortCode post N.
	 *
	 * @param array|string $atts Shortcode attributes.
	 * @return string
	 */
	public function on_add_shortcode( $atts ) {
		$atts    = shortcode_atts( [ 'id' => 0 ], $atts, 'ctc' );
		$post_id = absint( $atts['id'] );

		if ( ! $post_id ) {
			return '';
		}

		$post = get_post( $post_id );

		if ( ! $post || $this->post_type !== $post->post_type ) {
			return '';
		}

		if ( post_password_required( $post ) ) {
			return get_the_password_form( $post );
		}

		switch ( $post->post_status ) {
			case 'publish':
				return $this->display_content( $post );

			case 'private':
				if ( current_user_can( 'read_private_posts' ) ) {
					return $this->display_content( $post );
				}
				return '';

			case 'draft':
			case 'pending':
			case 'future':
				if ( current_user_can( 'edit_post', $post_id ) ) {
					return $this->display_content( $post );
				}
				return '';

			default:
				return '';
		}
	}

	/**
	 * Renders the first Click to Copy block of a ShortCode post.
	 *
	 * @param WP_Post $post ShortCode post.
	 * @return string
	 */
	private function display_content( $post ) {
		foreach ( parse_blocks( $post->post_content ) as $block ) {
			if ( 'ctcb/click-to-copy' === ( $block['blockName'] ?? '' ) ) {
				return render_block( $block );
			}
		}

		return '';
	}

	/**
	 * Adds the ShortCode column.
	 *
	 * @param array $defaults Columns.
	 * @return array
	 */
	public function manage_posts_columns( $defaults ) {
		unset( $defaults['date'] );
		$defaults['shortcode'] = esc_html__( 'ShortCode', 'click-to-copy' );
		$defaults['date']      = esc_html__( 'Date', 'click-to-copy' );
		return $defaults;
	}

	/**
	 * Prints the ShortCode column.
	 *
	 * @param string $column_name Column.
	 * @param int    $post_id     Post ID.
	 * @return void
	 */
	public function manage_posts_custom_columns( $column_name, $post_id ) {
		if ( 'shortcode' === $column_name ) {
			$post_id = absint( $post_id );
			echo '<div class="ctcbAdminShortcode" id="ctcbAdminShortcode-' . esc_attr( $post_id ) . '">
				<input value="[ctc id=' . esc_attr( $post_id ) . ']" onclick="ctcbCopyShortcode(\'' . esc_attr( $post_id ) . '\')">
				<span class="ctcbTooltip">' . esc_html__( 'Copy To Clipboard', 'click-to-copy' ) . '</span>
			</div>';
		}
	}

	/**
	 * ShortCode posts always use the block editor.
	 *
	 * @param bool    $use  Whether to use the block editor.
	 * @param WP_Post $post Post.
	 * @return bool
	 */
	public function use_block_editor_for_post( $use, $post ) {
		if ( is_object( $post ) && isset( $post->post_type ) && $this->post_type === $post->post_type ) {
			return true;
		}
		return $use;
	}

	/**
	 * Shortcode column script and styles, only on ShortCode screens.
	 *
	 * @param string $hook Current admin page.
	 * @return void
	 */
	public function admin_enqueue_scripts( $hook ) {
		if ( 'edit.php' !== $hook && 'post.php' !== $hook && 'post-new.php' !== $hook ) {
			return;
		}

		$screen = function_exists( 'get_current_screen' ) ? get_current_screen() : null;

		if ( ! $screen || $this->post_type !== $screen->post_type ) {
			return;
		}

		$asset_file = CTCB_DIR_PATH . 'build/admin-post.asset.php';
		$asset      = file_exists( $asset_file ) ? require $asset_file : [ 'dependencies' => [ 'wp-i18n' ], 'version' => CTCB_VERSION ];

		wp_enqueue_style( 'ctcb-admin-post', CTCB_DIR_URL . 'build/admin-post.css', [], $asset['version'] );
		wp_enqueue_script( 'ctcb-admin-post', CTCB_DIR_URL . 'build/admin-post.js', $asset['dependencies'], $asset['version'], true );
		wp_set_script_translations( 'ctcb-admin-post', 'click-to-copy', CTCB_DIR_PATH . 'languages' );
	}
}

new CTCB_Shortcode();
