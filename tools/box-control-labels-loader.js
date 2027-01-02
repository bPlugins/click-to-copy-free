/**
 * Webpack loader (see webpack.config.js) for bpl-tools Components/BoxControl/BoxControl.js.
 *
 * BoxControl prints the side names top, right, bottom and left straight from its code. This loader puts them
 * into __() with this plugin's text domain, so they can be translated. bpl-tools itself is not edited.
 */
const FROM = "<div className='sideLabel'>{val}</div>";
const SIDES = ['top', 'right', 'bottom', 'left'].map((side) => `${side}: __( '${side}', 'click-to-copy' )`).join(', ');

module.exports = function boxControlLabels(source) {
	if (!source.includes(FROM)) {
		throw new Error('box-control-labels-loader: the side label was not found in BoxControl.js');
	}

	return `import { __ } from '@wordpress/i18n';\n` + source.replace(FROM, `<div className='sideLabel'>{({ ${SIDES} })[val] || val}</div>`);
};
