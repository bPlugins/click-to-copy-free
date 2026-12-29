<?php
if ( ! defined( 'ABSPATH' ) ) exit;

$id = wp_unique_id( 'ctcb_click_to_copy_block-' );

// Only what view.js reads is printed; the other saved attributes (Pro data, cId, align) stay in the post.
$ctcb_data = array_intersect_key(
	$attributes,
	array_flip( [ 'forms', 'input', 'elements', 'labelTypo', 'labelColor', 'inputTypo', 'inputColors', 'inputPadding', 'inputBorder', 'btnTypo', 'btnColors', 'btnBorder', 'btnPadding', 'btnIcon', 'hoverContent' ] )
);
if ( isset( $ctcb_data['input'] ) ) {
	$ctcb_data['input'] = array_intersect_key( (array) $ctcb_data['input'], array_flip( [ 'label', 'offerContent' ] ) );
}
if ( isset( $ctcb_data['elements'] ) ) {
	$ctcb_data['elements'] = array_intersect_key( (array) $ctcb_data['elements'], array_flip( [ 'label', 'icon', 'text' ] ) );
}
?>
<div <?php echo wp_kses_data( get_block_wrapper_attributes() ); ?>
     id="<?php echo esc_attr( $id ); ?>"
     data-attributes="<?php echo esc_attr( wp_json_encode( $ctcb_data ) ); ?>"
     >
</div>
