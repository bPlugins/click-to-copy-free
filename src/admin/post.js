import { __ } from '@wordpress/i18n';

import './post.scss';

window.ctcbCopyShortcode = id => {
	var input = document.querySelector('#ctcbAdminShortcode-' + id + ' input');
	var tooltip = document.querySelector('#ctcbAdminShortcode-' + id + ' .ctcbTooltip');
	input.select();
	input.setSelectionRange(0, 30);
	document.execCommand('copy');
	tooltip.textContent = __('Copied Successfully!', 'click-to-copy');
	setTimeout(() => {
		tooltip.textContent = __('Copy To Clipboard', 'click-to-copy');
	}, 1500);
}