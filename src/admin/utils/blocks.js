import { __ } from '@wordpress/i18n';
import {
	clickToCopyIcon,
	terminalInstallIcon,
	secretApiKeyIcon,
	neonCouponIcon,
	paletteSwatchesIcon,
	codeBlockIcon,
	progressRingIcon,
	chatgptPromptIcon,
} from '../../utils/icons';

export default [
	{
		name: 'click-to-copy',
		title: __('Click to Copy', 'click-to-copy'),
		icon: clickToCopyIcon,
		isPremium: false,
		required: true,
	},
	{
		name: 'terminal-install',
		title: __('Terminal Install', 'click-to-copy'),
		icon: terminalInstallIcon,
		isPremium: true,
	},
	{
		name: 'secrete-api-key',
		title: __('Secret API Key', 'click-to-copy'),
		icon: secretApiKeyIcon,
		isPremium: true,
	},
	{
		name: 'neon-coupon',
		title: __('Neon Coupon', 'click-to-copy'),
		icon: neonCouponIcon,
		isPremium: true,
	},
	{
		name: 'plette-swatches',
		title: __('Palette Swatches', 'click-to-copy'),
		icon: paletteSwatchesIcon,
		isPremium: true,
	},
	{
		name: 'code-block',
		title: __('Code Block', 'click-to-copy'),
		icon: codeBlockIcon,
		isPremium: true,
	},
	{
		name: 'procesing-king',
		title: __('Progress Ring', 'click-to-copy'),
		icon: progressRingIcon,
		isPremium: true,
	},
	{
		name: 'chatGPT-prompt',
		title: __('ChatGPT Prompt', 'click-to-copy'),
		icon: chatgptPromptIcon,
		isPremium: true,
	},
];
