import { __ } from "@wordpress/i18n";
import pluginIcon from "../images/icon-128x128.png";
import { safeHTML } from "../../utils/safeHTML";
import { chatgptPromptIcon, clickToCopyIcon, codeBlockIcon, neonCouponIcon, paletteSwatchesIcon, progressRingIcon, secretApiKeyIcon, terminalInstallIcon } from "../../utils/icons";

const slug = 'click-to-copy';

export const dashboardInfo = (info) => {
	const { version, nonce, adminUrl = '', pricingUrl = '', googleFonts = false, googleFontsNonce = '' } = info;



	return {
    name: __('Click To Copy', 'click-to-copy'),
    displayName: __('Click To Copy Copy Text or Code to Clipboard Instantly', 'click-to-copy'),
    description:
      __("The Click To Copy Block plugin allows users to easily copy text or code snippets with a single click, enhancing engagement and simplifying content sharing on your WordPress site .", 'click-to-copy'),
    slug,
    version,
    displayOurPlugins: false,
    // Bundled with the plugin (src/admin/images), so the dashboard loads nothing from WordPress.org.
    media: {
      logo: pluginIcon,
      thumbnail: pluginIcon,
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
    nonce,
    adminUrl,
    pricingUrl,
    googleFonts,
    googleFontsNonce,
    // New page with one Click to Copy block (click-to-copy-block.php checks the nonce and fills it in).
    startButton: {
      label: __("Start Now", 'click-to-copy'),
      url: `${adminUrl}post-new.php?post_type=page&ctcb_start=1&nonce=${nonce}`,
    },
  };
}

// The dashboard prints the step texts and changelog lines as HTML (<strong>, <code>). They are translated, so
// they are cleaned first: a translation can add formatting, never a script.
const cleanTexts = (info) => ({
	...info,
	gettingStarted: {
		...info.gettingStarted,
		tabs: info.gettingStarted.tabs.map((tab) => ({ ...tab, steps: tab.steps.map((step) => ({ ...step, body: safeHTML(step.body) })) })),
	},
	changelogs: info.changelogs.map((log) => ({ ...log, list: log.list.map(safeHTML) })),
});

export const welcomeInfo = (adminUrl = "") => cleanTexts({
	// Hero card keyword chips
	keywords: [__("One-Click Copy", "click-to-copy"), __("Shortcode", "click-to-copy"), __("5 Designs", "click-to-copy")],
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
						body: __("Choose the default design or one of the <strong>4 ready-made themes</strong> in the block toolbar.", "click-to-copy"),
					},
					{
						num: 3,
						title: __("Add Your Content", "click-to-copy"),
						body: __("Enter the text or code snippet you want visitors to copy with one click.", "click-to-copy"),
					},
					{
						num: 4,
						title: __("Style & Publish", "click-to-copy"),
						body: __("Adjust the label, typography, colors, spacing and borders, then publish.", "click-to-copy"),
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
						body: __("Go to <strong>Click To Copy -> ShortCodes</strong> in your admin menu and click <strong>Add New</strong>.", "click-to-copy"),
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
						body: __("Go to <strong>Click To Copy -> ShortCodes</strong> and click <strong>Add New</strong> to build and publish a snippet, then copy its shortcode.", "click-to-copy"),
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
			version: "2.0.8 - 20 December, 2026",
			type: "update",
			list: [
				__("<strong>Update:</strong> Google Fonts load only when an administrator turns them on in Settings, also after an update.", "click-to-copy"),
				__("<strong>Update:</strong> The dashboard and editor no longer load images, prices or fonts from other servers.", "click-to-copy"),
				__("<strong>Update:</strong> Removed the sale banner and deal page, and the Freemius opt-in.", "click-to-copy"),
				__("<strong>Fix:</strong> Security hardening of the block output, the shortcode and the Start Now link.", "click-to-copy"),
				__("<strong>Fix:</strong> Saved ShortCodes can no longer be listed by visitors who are not logged in.", "click-to-copy"),
				__("<strong>Fix:</strong> Typed code is shown and copied exactly as typed.", "click-to-copy"),
				__("<strong>Fix:</strong> 'Copied' is shown only when the text was copied, also on pages without https.", "click-to-copy"),
			],
		},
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
			__("<strong>New:</strong> Added 7+ New Blocks (Pro)", "click-to-copy"),			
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
				__("<strong>New:</strong> Added 15+ stylish themes (Pro).", "click-to-copy"),
			],
		},
	],
	changelogsLimit: 6,
	changelogsReadMoreLabel: __("View More Changelogs", "click-to-copy"),
});

export const demoInfo = {
	// allInOneLabel: 'See All Demos',
	// allInOneLink: 'https://apb.bplugins.com/all-demos-in-one-place/',
	demos: [
		{
			icon: clickToCopyIcon,
			title: __('Default', 'click-to-copy'),
					url: 'https://bblockswp.com/demo/click-to-copy-default/',
		},
		{
			icon: clickToCopyIcon,
			title: __('Theme-1', 'click-to-copy'),
					url: 'https://bblockswp.com/demo/click-to-copy-form-1/',
		},
		{
			icon: clickToCopyIcon,
			title: __('Theme-2', 'click-to-copy'),
					url: 'https://bblockswp.com/demo/click-to-copy-form-2/',
		},
		{
			icon: clickToCopyIcon,
			title: __('Theme-3', 'click-to-copy'),
					url: 'https://bblockswp.com/demo/click-to-copy-form-3/',
		},
		{
			icon: clickToCopyIcon,
			title: __('Theme-4', 'click-to-copy'),
					url: 'https://bblockswp.com/demo/form-4/',
		},
		{
			icon: clickToCopyIcon,
			title: __('Theme-5 (Pro)', 'click-to-copy'),
					url: 'https://bblockswp.com/demo/form-5/',
		},
		{
			icon: clickToCopyIcon,
			title: __('Theme-6 (Pro)', 'click-to-copy'),
					url: 'https://bblockswp.com/demo/form-6/',
		},
		{
			icon: clickToCopyIcon,
			title: __('Theme-7 (Pro)', 'click-to-copy'),
					url: 'https://bblockswp.com/demo/form-7/',
		},
		{
			icon: clickToCopyIcon,
			title: __('Theme-8 (Pro)', 'click-to-copy'),
					url: 'https://bblockswp.com/demo/form-8/',
		},
		{
			icon: clickToCopyIcon,
			title: __('Theme-9 (Pro)', 'click-to-copy'),
					url: 'https://bblockswp.com/demo/form-9/',
		},
		{
			icon: clickToCopyIcon,
			title: __('Theme-10 (Pro)', 'click-to-copy'),
					url: 'https://bblockswp.com/demo/form-10/',
		},
		{
			icon: clickToCopyIcon,
			title: __('Theme-11 (Pro)', 'click-to-copy'),
					url: 'https://bblockswp.com/demo/form-11/',
		},
		{
			icon: clickToCopyIcon,
			title: __('Theme-12 (Pro)', 'click-to-copy'),
					url: 'https://bblockswp.com/demo/form-12/',
		},
		{
			icon: clickToCopyIcon,
			title: __('Theme-13 (Pro)', 'click-to-copy'),
					url: 'https://bblockswp.com/demo/form-13/',
		},
		{
			icon: clickToCopyIcon,
			title: __('Theme-14 (Pro)', 'click-to-copy'),
					url: 'https://bblockswp.com/demo/form-14/',
		},
		{
			icon: clickToCopyIcon,
			title: __('Theme-15 (Pro)', 'click-to-copy'),
					url: 'https://bblockswp.com/demo/form-15/',
		},
			{
			icon: terminalInstallIcon,
			title: __('Terminal-Install (Pro)', 'click-to-copy'),
					url: 'https://bblockswp.com/demo/click-to-copy-terminal-install/',
		},
		{
			icon: secretApiKeyIcon,
			title: __('Secret API Key (Pro)', 'click-to-copy'),
					url: 'https://bblockswp.com/demo/click-to-copy-secret-api-key/',
		},
			{
			icon: neonCouponIcon,
			title: __('Neon Coupon (Pro)', 'click-to-copy'),
					url: 'https://bblockswp.com/demo/click-to-copy-neon-coupon/',
		},
		{
			icon: paletteSwatchesIcon,
			title: __('Palette Swatches (Pro)', 'click-to-copy'),
					url: 'https://bblockswp.com/demo/click-to-copy-palette-swatches/',
		},
		
				{
			icon: codeBlockIcon,
			title: __('Code Block (Pro)', 'click-to-copy'),
					url: 'https://bblockswp.com/demo/click-to-copy-code-block/',
		},

			{
			icon: progressRingIcon,
			title: __('Progress Ring (Pro)', 'click-to-copy'),
					url: 'https://bblockswp.com/demo/click-to-copy-progress-ring/',
		},
			{
			icon: chatgptPromptIcon,
			title: __('ChatGPT Prompt (Pro)', 'click-to-copy'),
					url: 'https://bblockswp.com/demo/click-to-copy-prompt-block/',
		},
		]


}

// Feature Comparison: what Pro adds. Updates are not named: the free plugin gets them too.
export const compareCta = {
	description: __("Upgrade to Pro for 10+ extra themes, 7 extra copy blocks and priority support, with a 14-day money-back guarantee.", "click-to-copy"),
};

export const pricingInfo = {
  logo: pluginIcon,
  pluginId: 20412,
  planId: 33923,
  licenses: [1, 3, null],
  button: {
    label: __("Buy Now ➜", "click-to-copy"),
  },
  featured: {
    selected: 3, // choose from licenses item
  },
  // The bpl-tools questions, without "prorate": every plan is a one-time payment.
  faqs: [
    {
      q: __("Can I upgrade my plan later?", "click-to-copy"),
      a: __("Yes - you can upgrade any time from your account.", "click-to-copy"),
    },
    {
      q: __("Will I receive updates if I purchase a lifetime license?", "click-to-copy"),
      a: __("Yes, a lifetime license holds lifetime updates and never expires, ensuring you always have access to the latest features and bug fixes without recurring fees.", "click-to-copy"),
    },
    {
      q: __("Do you offer refunds?", "click-to-copy"),
      a: __("Absolutely. Every plan is backed by a 14 days no-questions-asked money-back guarantee.", "click-to-copy"),
    },
  ],
};
