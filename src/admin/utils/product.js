import { __ } from '@wordpress/i18n';

import data from './product-20412.json';

// The plan and feature names of the bundled product data, as texts that can be translated.
// A name that is added to the JSON file must be added here too.
const names = {
	'Free': __('Free', 'click-to-copy'),
	'Pro': __('Pro', 'click-to-copy'),
	'Copy the content on single click': __('Copy the content on single click', 'click-to-copy'),
	'5 designs: Default and 4 ready-made themes': __('5 designs: Default and 4 ready-made themes', 'click-to-copy'),
	'Custom label & its typography': __('Custom label & its typography', 'click-to-copy'),
	'Colors, padding, borders & radius': __('Colors, padding, borders & radius', 'click-to-copy'),
	'ShortCode to use Click to Copy anywhere': __('ShortCode to use Click to Copy anywhere', 'click-to-copy'),
	'15+ ready-made themes (10+ extra)': __('15+ ready-made themes (10+ extra)', 'click-to-copy'),
	'7 extra copy blocks': __('7 extra copy blocks', 'click-to-copy'),
	'Custom copy icon': __('Custom copy icon', 'click-to-copy'),
	'Separate icon size and colour': __('Separate icon size and colour', 'click-to-copy'),
	'Shadow & hover shadow styles': __('Shadow & hover shadow styles', 'click-to-copy'),
	'Hover colours and hover borders': __('Hover colours and hover borders', 'click-to-copy'),
	'Margin controls': __('Margin controls', 'click-to-copy'),
};

const translate = item => ({ ...item, title: names[item.title] || item.title });

const product = {
	...data,
	plans: data.plans.map(plan => ({ ...translate(plan), features: plan.features.map(translate) })),
};

export default product;
