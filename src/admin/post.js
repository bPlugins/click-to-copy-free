import { __ } from '@wordpress/i18n';

import './post.scss';

window.copyBPlAdminShortcode = id => {
	var input = document.querySelector('#bPlAdminShortcode-' + id + ' input');
	var tooltip = document.querySelector('#bPlAdminShortcode-' + id + ' .tooltip');
	input.select();
	input.setSelectionRange(0, 30);
	document.execCommand('copy');
	tooltip.textContent = __('Copied Successfully!', 'click-to-copy');
	setTimeout(() => {
		tooltip.textContent = __('Copy To Clipboard', 'click-to-copy');
	}, 1500);
}