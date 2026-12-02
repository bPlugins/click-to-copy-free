import { __, sprintf } from "@wordpress/i18n";
import { chatgptPromptIcon, clickToCopyIcon, codeBlockIcon, neonCouponIcon, paletteSwatchesIcon, progressRingIcon, secretApiKeyIcon, terminalInstallIcon } from "../../utils/icons";

const slug = 'click-to-copy';

export const dashboardInfo = (info) => {
	const { version,licenseActiveNonce, nonce, adminUrl, deleteDataOnUninstall, uninstallNonce } = info;



	return {
    name: __('Click To Copy', 'click-to-copy'),
    displayName: __('Click To Copy Copy Text or Code to Clipboard Instantly', 'click-to-copy'),
    description:
      __("The Click To Copy Block plugin allows users to easily copy text or code snippets with a single click, enhancing engagement and simplifying content sharing on your WordPress site .", 'click-to-copy'),
    slug,
    version,
    displayOurPlugins: true,
    media: {
      logo: `https://ps.w.org/${slug}/assets/icon-128x128.png`,
      banner: `https://ps.w.org/${slug}/assets/banner-772x250.png`,
      thumbnail: `https://ps.w.org/click-to-copy/assets/icon-128x128.png?rev=3204612`,
    //   proThumbnail: `https://bplugins.com/wp-content/themes/b-technologies/assets/images/products/parallax-section.png`,
      // video: "https://www.youtube.com/watch?v=milYZrqLJsE",
      // isYoutube: false,
    },
    pages: {
      org: `https://wordpress.org/plugins/${slug}/`,
      // landing: `https://bplugins.com/products/${slug}/`,
      docs: `https://bplugins.com/docs/${slug}/`,
      pricing: `https://bplugins.com/products/${slug}/pricing`,
    },
    freemius: {
      product_id: 20412,
      plan_id: 33923,
      public_key: "pk_7123d338dc6b76530002aaf635166",
    },
    licenseActiveNonce,
    nonce,
    adminUrl,
    deleteDataOnUninstall,
    uninstallNonce,
    startButton: {
      label: __("Start Now", 'click-to-copy'),
      url: `wp-admin/post-new.php?post_type=page&title=Click To Copy &content=<!-- wp:ctcb/click-to-copy {"cId":"34f719d5-7"} /-->&nonce=${nonce}`,
    },
  };
}

// Sale page (the "Black Friday" submenu). Dates, discount and coupon come from PHP (CTC\Admin\Deal).
export const dealPageInfo = (info) => {
	const { version, endTime = 0, discount = 0, upTo = 0, coupon = '', dashboardUrl = '' } = info;
	const { media, freemius } = dashboardInfo({ version });
	const utm = 'utm_source=admin&utm_medium=deal-page&utm_campaign=bfcm2026';

	const endDate = new Date(endTime).toLocaleDateString(undefined, { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' });

	return {
		name: __('Click To Copy', 'click-to-copy'),
		version,
		media,
		freemius,
		deal: {
			endTime,
			discount,
			upTo,
			coupon,
			label: __('Black Friday · Cyber Monday', 'click-to-copy'),
			licenses: [1, 3, null],
			featured: 'unlimited',
			cycles: ['lifetime'],
			hero: {
				description: __('You are on the free version. Upgrade at our lowest price of the year and unlock 15+ ready-made themes, a custom copy icon and shortcodes that work anywhere.', 'click-to-copy')
			},
			spotlight: {
				licenses: 1,
				cycle: 'lifetime',
				items: [
					{ title: __('15+ Ready-Made Themes', 'click-to-copy'), description: __('Polished designs ready to drop into any page', 'click-to-copy') },
					{ title: __('Custom Copy Icon', 'click-to-copy'), description: __('Swap the default icon for one that fits your brand', 'click-to-copy') },
					{ title: __('Adjustable Icon Size', 'click-to-copy'), description: __('Scale the copy icon to suit any layout', 'click-to-copy') },
					{ title: __('Background Styling', 'click-to-copy'), description: __('Full control over colours and backgrounds', 'click-to-copy') },
					{ title: __('Shadow & Hover Effects', 'click-to-copy'), description: __('Add depth with box and hover shadows', 'click-to-copy') },
					{ title: __('Shortcode Anywhere', 'click-to-copy'), description: __('Works in Elementor, widgets and PHP templates', 'click-to-copy') }
				]
			},
			pricingUrl: `https://bplugins.com/products/click-to-copy/pricing/?${utm}`,
			supportUrl: 'https://bplugins.com/support/',
			dashboardUrl,
			terms: sprintf(
				/* translators: %s: Last day of the sale. */
				__('Sale ends %s. Prices are in USD.', 'click-to-copy'),
				endDate
			)
		}
	};
};

export const welcomeInfo = (adminUrl = "") => ({
	// Hero card keyword chips
	keywords: [__("One-Click Copy", "click-to-copy"), __("Shortcode", "click-to-copy"), __("15+ Themes", "click-to-copy")],
	keywordsLabel: __("Features", "click-to-copy"),

	// Getting Started tabbed steps
	gettingStarted: {
		tabs: [
			{
				key: "gutenberg",
				label: __("Gutenberg", "click-to-copy"),
				steps: [
					{
						num: 1,
						title: __("Add the Block", "click-to-copy"),
						body: __("Open the block editor. Click <strong>+</strong> or type <strong>/Click To Copy</strong>.", "click-to-copy"),
						link: { url: `${adminUrl}post-new.php`, label: __("Open Editor", "click-to-copy") },
					},
					{
						num: 2,
						title: __("Pick a Theme", "click-to-copy"),
						body: __("Choose a default style or one of the <strong>15+ ready-made themes</strong>.", "click-to-copy"),
					},
					{
						num: 3,
						title: __("Add Your Content", "click-to-copy"),
						body: __("Enter the text or code snippet you want visitors to copy with one click.", "click-to-copy"),
					},
					{
						num: 4,
						title: __("Style & Publish", "click-to-copy"),
						body: __("Adjust the copy icon, label, colors, spacing, and hover effects, then publish.", "click-to-copy"),
					},
				],
			},
			{
				key: "shortcode",
				label: __("Shortcode", "click-to-copy"),
				steps: [
					{
						num: 1,
						title: __("Create a ShortCode", "click-to-copy"),
						body: __("Go to <strong>Click To Copy</strong> in your admin menu and click <strong>Add New</strong>.", "click-to-copy"),
						link: { url: `${adminUrl}post-new.php?post_type=ctc`, label: __("Add New", "click-to-copy") },
					},
					{
						num: 2,
						title: __("Build & Publish", "click-to-copy"),
						body: __("Add your content, configure the block, and <strong>Publish</strong> the post.", "click-to-copy"),
					},
					{
						num: 3,
						title: __("Copy the Shortcode", "click-to-copy"),
						body: __("Go to <strong>Click To Copy -> ShortCodes</strong> to find and copy the shortcode (e.g. <code>[ctc id=\"123\"]</code>).", "click-to-copy"),
						link: { url: `${adminUrl}edit.php?post_type=ctc`, label: __("All ShortCodes", "click-to-copy") },
					},
					{
						num: 4,
						title: __("Paste & Display", "click-to-copy"),
						body: __("Paste the shortcode into any post, page, widget, or page builder layout.", "click-to-copy"),
					},
				],
			},
			{
				key: "elementor",
				label: __("Elementor", "click-to-copy"),
				steps: [
					{
						num: 1,
						title: __("Create a ShortCode", "click-to-copy"),
						body: __("Go to <strong>Click To Copy -> Add New</strong> to build and publish a snippet, then copy its shortcode.", "click-to-copy"),
						link: { url: `${adminUrl}post-new.php?post_type=ctc`, label: __("Add New", "click-to-copy") },
					},
					{
						num: 2,
						title: __("Edit with Elementor", "click-to-copy"),
						body: __("Open any post or page in the <strong>Elementor</strong> editor.", "click-to-copy"),
					},
					{
						num: 3,
						title: __("Add Shortcode Widget", "click-to-copy"),
						body: __("Search for the <strong>Shortcode</strong> widget in the Elementor elements panel and drag it into your layout.", "click-to-copy"),
					},
					{
						num: 4,
						title: __("Paste Shortcode", "click-to-copy"),
						body: __("Paste your shortcode (e.g., <code>[ctc id=\"123\"]</code>) into the widget input field and save your changes.", "click-to-copy"),
					},
				],
			},
			{
				key: "php",
				label: __("PHP", "click-to-copy"),
				steps: [
					{
						num: 1,
						title: __("Get the ID", "click-to-copy"),
						body: __("Go to <strong>Click To Copy -> ShortCodes</strong> and note the <strong>ID</strong> of the snippet you want to embed.", "click-to-copy"),
						link: { url: `${adminUrl}edit.php?post_type=ctc`, label: __("All ShortCodes", "click-to-copy") },
					},
					{
						num: 2,
						title: __("Copy PHP Function", "click-to-copy"),
						body: __("Copy the WordPress <code>do_shortcode</code> function: <pre><code>&lt;?php echo do_shortcode('[ctc id=\"YOUR_ID\"]'); ?&gt;</code></pre>", "click-to-copy"),
					},
					{
						num: 3,
						title: __("Insert in Template", "click-to-copy"),
						body: __("Open your theme or template files (e.g., <code>single.php</code>, <code>page.php</code>) in an editor.", "click-to-copy"),
					},
					{
						num: 4,
						title: __("Replace ID & Save", "click-to-copy"),
						body: __("Paste the code into your PHP file and replace <code>YOUR_ID</code> with the actual ID of your snippet.", "click-to-copy"),
					},
				],
			},
		],
	},

	// Changelogs — each list item starts with <strong>Type:</strong> for badges
	changelogs: [
		{
			version: "2.0.7 - 02 December, 2026",
			type: "new",
			list: [
				__("<strong>New:</strong> Added a Black Friday deal page with live sale prices; the promotional banner and plugin action link now open it.", "click-to-copy"),
			],
		},
		{
			version: "2.0.6",
			type: "update",
			list: [
				__("<strong>Update</strong>: Added Black Friday & Cyber Monday (BFCM) promotional banner.", "click-to-copy"),
			],
		},
		{
		version: "2.0.5 - 10 September, 2026",
		type: "update",
		list: [
			__("<strong>Update:</strong> Add Notice", "click-to-copy"),			
		],
	},
					{
		version: "2.0.4 - 5 September, 2026",
		type: "new",
		list: [
			__("<strong>New:</strong>Added 7+ New Blocks", "click-to-copy"),			
		],
	},
				{
		version: "2.0.3 - 8 July, 2026",
		type: "update",
		list: [
			__("<strong>Update:</strong> Added compatibility with WordPress 7.0", "click-to-copy"),
			__("<strong>Update:</strong>  Minor UI improvements.", "click-to-copy"),
			
		],
	},
		{
			version: "2.0.2- 22 June, 2026",
			type: "update",
			list: [
				__("<strong>Update:</strong> Added a modern and intuitive dashboard layout.", "click-to-copy"),
			],
		},
		{
			version: "2.0.1 - 29 Sep, 2025",
			type: "New",
			list: [
				__("<strong>New:</strong> Added 15+ stylish themes.", "click-to-copy"),
			],
		},
	],
	changelogsLimit: 6,
	changelogsReadMoreLabel: __("View More Changelogs", "click-to-copy"),

	// Pro upsell bullets (free users only)
	proFeatures: [
		__("Universal Shortcodes – Works with all page builders", "click-to-copy"),
		__("15+ Ready-to-Use Themes", "click-to-copy"),
		__("Customizable Copy Icon", "click-to-copy"),
		__("Icon Size Control", "click-to-copy"),
		__("Custom Label & Typography", "click-to-copy"),
		__("Background Customization", "click-to-copy"),
		__("Padding & Spacing Options", "click-to-copy"),
		__("Border & Radius Control", "click-to-copy"),
		__("Box Shadow & Hover Shadow", "click-to-copy"),
		__("Responsive Design", "click-to-copy"),
		__("One-Click Copy Functionality", "click-to-copy"),
		__("Added 7+ New Blocks.", "click-to-copy")
	],
});

export const demoInfo = {
	// allInOneLabel: 'See All Demos',
	// allInOneLink: 'https://apb.bplugins.com/all-demos-in-one-place/',
	demos: [
		{
			icon: clickToCopyIcon,
			title: __('Default', 'click-to-copy'),
			type: 'iframe',
					url: 'https://bblockswp.com/demo/click-to-copy-default/',
		},
		{
			icon: clickToCopyIcon,
			title: __('Theme-1', 'click-to-copy'),
			type: 'iframe',
					url: 'https://bblockswp.com/demo/click-to-copy-form-1/',
		},
		{
			icon: clickToCopyIcon,
			title: __('Theme-2', 'click-to-copy'),
			type: 'iframe',
					url: 'https://bblockswp.com/demo/click-to-copy-form-2/',
		},
		{
			icon: clickToCopyIcon,
			title: __('Theme-3', 'click-to-copy'),
			type: 'iframe',
					url: 'https://bblockswp.com/demo/click-to-copy-form-3/',
		},
		{
			icon: clickToCopyIcon,
			title: __('Theme-4', 'click-to-copy'),
			type: 'iframe',
					url: 'https://bblockswp.com/demo/form-4/',
		},
		{
			icon: clickToCopyIcon,
			title: __('Theme-5', 'click-to-copy'),
			type: 'iframe',
					url: 'https://bblockswp.com/demo/form-5/',
		},
		{
			icon: clickToCopyIcon,
			title: __('Theme-6', 'click-to-copy'),
			type: 'iframe',
					url: 'https://bblockswp.com/demo/form-6/',
		},
		{
			icon: clickToCopyIcon,
			title: __('Theme-7', 'click-to-copy'),
			type: 'iframe',
					url: 'https://bblockswp.com/demo/form-7/',
		},
		{
			icon: clickToCopyIcon,
			title: __('Theme-8', 'click-to-copy'),
			type: 'iframe',
					url: 'https://bblockswp.com/demo/form-8/',
		},
		{
			icon: clickToCopyIcon,
			title: __('Theme-9', 'click-to-copy'),
			type: 'iframe',
					url: 'https://bblockswp.com/demo/form-9/',
		},
		{
			icon: clickToCopyIcon,
			title: __('Theme-10', 'click-to-copy'),
			type: 'iframe',
					url: 'https://bblockswp.com/demo/form-10/',
		},
		{
			icon: clickToCopyIcon,
			title: __('Theme-11', 'click-to-copy'),
			type: 'iframe',
					url: 'https://bblockswp.com/demo/form-11/',
		},
		{
			icon: clickToCopyIcon,
			title: __('Theme-12', 'click-to-copy'),
			type: 'iframe',
					url: 'https://bblockswp.com/demo/form-12/',
		},
		{
			icon: clickToCopyIcon,
			title: __('Theme-13', 'click-to-copy'),
			type: 'iframe',
					url: 'https://bblockswp.com/demo/form-13/',
		},
		{
			icon: clickToCopyIcon,
			title: __('Theme-14', 'click-to-copy'),
			type: 'iframe',
					url: 'https://bblockswp.com/demo/form-14/',
		},
		{
			icon: clickToCopyIcon,
			title: __('Theme-15', 'click-to-copy'),
			type: 'iframe',
					url: 'https://bblockswp.com/demo/form-15/',
		},
			{
			icon: terminalInstallIcon,
			title: __('Terminal-Install', 'click-to-copy'),
			type: 'iframe',
					url: 'https://bblockswp.com/demo/click-to-copy-terminal-install/',
		},
		{
			icon: secretApiKeyIcon,
			title: __('Secret API Key', 'click-to-copy'),
			type: 'iframe',
					url: 'https://bblockswp.com/demo/click-to-copy-secret-api-key/',
		},
			{
			icon: neonCouponIcon,
			title: __('Neon Coupon', 'click-to-copy'),
			type: 'iframe',
					url: 'https://bblockswp.com/demo/click-to-copy-neon-coupon/',
		},
		{
			icon: paletteSwatchesIcon,
			title: __('Palette Swatches', 'click-to-copy'),
			type: 'iframe',
					url: 'https://bblockswp.com/demo/click-to-copy-palette-swatches/',
		},
		
				{
			icon: codeBlockIcon,
			title: __('Code Block', 'click-to-copy'),
			type: 'iframe',
					url: 'https://bblockswp.com/demo/click-to-copy-code-block/',
		},

			{
			icon: progressRingIcon,
			title: __('Progress Ring', 'click-to-copy'),
			type: 'iframe',
					url: 'https://bblockswp.com/demo/click-to-copy-progress-ring/',
		},
			{
			icon: chatgptPromptIcon,
			title: __('ChatGPT Prompt', 'click-to-copy'),
			type: 'iframe',
					url: 'https://bblockswp.com/demo/click-to-copy-prompt-block/',
		},
		]


}

export const pricingInfo = {
  logo: `https://ps.w.org/${slug}/assets/icon-128x128.png`, // Optional
  pluginId: 20412,
  planId: 33923,
  licenses: [1, 3, null],
  button: {
    label: __("Buy Now ➜", "click-to-copy"),
  },
  featured: {
    selected: 3, // choose from licenses item
  },
};
