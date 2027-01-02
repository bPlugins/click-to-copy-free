<?php
/**
 * REST routes of the "ShortCodes" post type (wp/v2/ctc).
 *
 * @package click-to-copy
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

/**
 * The block editor needs the REST routes of the post type; nobody else does. Without this class WordPress
 * gives every published ShortCode post to logged-out visitors. The [ctc] shortcode does not use REST.
 */
class CTCB_REST_Controller extends WP_REST_Posts_Controller {

	/**
	 * Only users who can edit ShortCode posts may list them.
	 *
	 * @param WP_REST_Request $request Request.
	 * @return true|WP_Error
	 */
	public function get_items_permissions_check( $request ) {
		$allowed = $this->ctcb_can_read();

		return true === $allowed ? parent::get_items_permissions_check( $request ) : $allowed;
	}

	/**
	 * Only users who can edit ShortCode posts may read one.
	 *
	 * @param WP_REST_Request $request Request.
	 * @return true|WP_Error
	 */
	public function get_item_permissions_check( $request ) {
		$allowed = $this->ctcb_can_read();

		return true === $allowed ? parent::get_item_permissions_check( $request ) : $allowed;
	}

	/**
	 * Whether the current user can edit posts of this type.
	 *
	 * @return true|WP_Error
	 */
	private function ctcb_can_read() {
		if ( current_user_can( get_post_type_object( $this->post_type )->cap->edit_posts ) ) {
			return true;
		}

		return new WP_Error(
			'rest_forbidden',
			__( 'You do not have permission to perform this action.', 'click-to-copy' ),
			[ 'status' => rest_authorization_required_code() ]
		);
	}
}
