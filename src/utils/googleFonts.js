/**
 * Google Fonts follow the "Load Google Fonts" setting (Click To Copy > Help And Demo > Settings), which is
 * off unless an administrator turned it on (WordPress.org guideline 7: no request to another server
 * without consent). A site that already showed a Google font in a block before the setting existed
 * starts with it on (inc/class-ctcb-settings.php), so its pages look the same after the update.
 *
 * click-to-copy-block.php prints window.ctcbGoogleFonts before the editor script ({ enabled, settingsUrl })
 * and before the view script ({ enabled }). Where it is missing, Google Fonts stay off.
 * While off, bpl-tools prints no fonts.googleapis.com @import; the chosen font-family is still applied.
 *
 * Imported first by src/index.js (editor) and src/view.js (front end).
 */
import { setGoogleFonts } from '../../../bpl-tools/utils/googleFonts';

const { enabled = false, settingsUrl = '' } = ( 'undefined' !== typeof window && window.ctcbGoogleFonts ) || {};

setGoogleFonts( {
	enabled: true === enabled,
	settingsUrl: 'string' === typeof settingsUrl ? settingsUrl : '',
} );
