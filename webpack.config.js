const path = require('path');
const { NormalModuleReplacementPlugin } = require('webpack');
const defaultConfig = require('@wordpress/scripts/config/webpack.config');
const ESLintPlugin = require('eslint-webpack-plugin');
const CopyWebpackPlugin = require('copy-webpack-plugin');
const AssetPhpGuardPlugin = require('./tools/asset-php-guard-plugin');
const ScopeEditorCssPlugin = require('./tools/scope-editor-css-plugin');

const plugins = defaultConfig.plugins.filter(p => {
	if (Object.values(p).length === 2 && Object.values(p)?.[1]['filename'] && Object.values(p)?.[1]['filename'] === '[name]-rtl.css') {
		return false;
	}
	return true;
});

module.exports = {
	...defaultConfig,
	entry: {
		...defaultConfig.entry(),
		'admin-dashboard': './src/admin/dashboard.js',
		'admin-post': './src/admin/post.js'
	},
	// One immer for the plugin and bpl-tools: bpl-tools imports resolve to this plugin's copy.
	resolve: {
		...defaultConfig.resolve,
		alias: {
			...defaultConfig.resolve?.alias,
			immer: path.resolve(__dirname, 'node_modules/immer'),
		},
	},
	module: {
		...defaultConfig.module,
		rules: [
			...defaultConfig.module.rules.map(rule => {
				if (String(rule.test) !== String(/\.(sc|sa)ss$/) || !Array.isArray(rule.use)) {
					return rule;
				}
				// The dashboard fonts (Lato, Roboto) are bundled (src/admin/fonts.scss): any Google Fonts
				// @import in the compiled Sass is dropped. See tools/strip-google-fonts-loader.js.
				const use = [...rule.use];
				use.splice(use.length - 1, 0, path.resolve(__dirname, 'tools/strip-google-fonts-loader.js'));
				return { ...rule, use };
			}),
			// bpl-tools strings have no text domain: add 'click-to-copy' to every __() / _x() / _n() / _nx()
			// call that lacks one (English text unchanged). See tools/add-text-domain-loader.js.
			{
				test: /\.js$/,
				include: path.resolve(__dirname, '../bpl-tools'),
				exclude: /node_modules/,
				enforce: 'pre',
				use: [path.resolve(__dirname, 'tools/add-text-domain-loader.js')],
			},
			// Side names of the padding control: see tools/box-control-labels-loader.js.
			{
				test: /[\\/]BoxControl[\\/]BoxControl\.js$/,
				include: path.resolve(__dirname, '../bpl-tools'),
				enforce: 'pre',
				use: [path.resolve(__dirname, 'tools/box-control-labels-loader.js')],
			},
		],
	},
	plugins: [
		...plugins,
		new ESLintPlugin(),
		// Dashboard upgrade links without padlock or crown: see tools/dashboard-icons.js.
		new NormalModuleReplacementPlugin(/(^|\/)utils\/icons$/, (resource) => {
			if (/[\\/]bpl-tools[\\/]Admin[\\/]/.test(resource.contextInfo.issuer)) {
				resource.request = path.resolve(__dirname, 'tools/dashboard-icons.js');
			}
		}),
		// ABSPATH guard in every generated *.asset.php.
		new AssetPhpGuardPlugin(),
		// bpl-tools' global editor rules scoped to this block; unused rules dropped. See tools/scope-editor-css-plugin.js.
		new ScopeEditorCssPlugin(),
		// Licence texts of the bundled dashboard fonts, next to the font files.
		new CopyWebpackPlugin({ patterns: [{ from: 'src/admin/fonts/OFL-*.txt', to: 'fonts/[name][ext]' }] }),
	],
	optimization: {}
};
