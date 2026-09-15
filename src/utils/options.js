import { __ } from '@wordpress/i18n';

import icons from './icons';

const options = {

	forms: [
		{ label: __('Default', 'click-to-copy'), value: 'default' },
		{ label: __('Theme-1', 'click-to-copy'), value: 'form1' },
		{ label: __('Theme-2', 'click-to-copy'), value: 'form2' },
		{ label: __('Theme-3', 'click-to-copy'), value: 'form3' },
		{ label: __('Theme-4', 'click-to-copy'), value: 'form4' },
		
		
	],

	layouts: [
		{ label: __('Vertical', 'click-to-copy'), value: 'vertical', icon: icons.verticalLine },
		{ label: __('Horizontal', 'click-to-copy'), value: 'horizontal', icon: icons.horizontalLine }
	],

	generalStyleTabs: [
		{ name: 'general', title: __('General', 'click-to-copy') },
		{ name: 'style', title: __('Style', 'click-to-copy') }
	],

	pxUnit: (def = 0) => ({ value: 'px', label: 'px', default: def }),
	perUnit: (def = 0) => ({ value: '%', label: '%', default: def }),
	emUnit: (def = 0) => ({ value: 'em', label: 'em', default: def }),
	remUnit: (def = 0) => ({ value: 'rem', label: 'rem', default: def }),
	vwUnit: (def = 0) => ({ value: 'vw', label: 'vw', default: def }),
	vhUnit: (def = 0) => ({ value: 'vh', label: 'vh', default: def })
}
export default options;