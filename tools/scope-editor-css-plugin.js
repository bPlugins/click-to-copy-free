/**
 * Scopes the shared bpl-tools editor rules in the block's editor stylesheet to this plugin.
 *
 * build/index.css is the block's editorStyle, so it loads on every block editor screen. bpl-tools'
 * Components/style.scss brings rules with generic or global selectors. bpl-tools itself is not
 * changed (other products use it); the emitted index.css is rewritten instead (pattern from
 * chart-block tools/scope-editor-css-plugin.js):
 *
 * - `svg.bPlBlockIcon` (block icon colour) is dropped: this block's icon (src/utils/icons.js) has no such class.
 * - `.edit-post-visual-editor .editor-styles-wrapper { max-width }` is dropped (it changed every post's canvas).
 * - `[data-align=full]` max-width only for this block's wrapper (`.wp-block-ctcb-click-to-copy`).
 * - The `.gap*` / `.mt*` / `.mb*` / `.ml*` / `.mr*` utilities and `.components-button.has-icon .dashicon`
 *   only inside the block's inspector tabs and bpl-tools popovers. `:where()` keeps their specificity.
 * - Unused rules are dropped: `.bPlInspectorInfo .onSale` (sale notice) and `.bPlNowEditing`. The
 *   `.bPlInspectorInfo` box itself stays: Settings.js renders it.
 *
 * - build/admin-dashboard.css: bpl-tools Admin/Settings `.dangerBadge` is dropped (this plugin uses only the
 *   Settings classes, not the bpl-tools Settings page that renders the badge).
 *
 * - Rules for bpl-tools parts this plugin never renders are dropped (WordPress.org LIB-4). Each class
 *   below was checked against the built bundles (also for class names built at runtime):
 *   index.css: date picker (.CalendarDay*, .DayPickerNavigation*), help-panel tooltip/rate-us
 *   (.help .helpItem, .helpTooltip, .rateUs), .bPlAutoTab, .bPlToolbar, .bPlColorPopover,
 *   .bPlCustomPopover*, .flex1-6, items-panel classes and unused .gap/.mt/.mb/.ml/.mr sizes.
 *   admin-dashboard.css: video modal, Settings confirm modal / danger zone / cleanup / status,
 *   pricing licence switcher and loaders, .bPlDashboardButtons/Container/DemosGallery.
 *   .fcPlanPro stays: FeatureCompare builds it as `fcPlan${name}` for the "pro" plan.
 *
 * - Rules for WordPress controls that no panel of this block uses are dropped from index.css: date picker,
 *   checkbox, radio, toggle group, notice, token field and generated names (.css-…-Wrapper) that WordPress
 *   does not print. The range slider rules stay: the colour picker
 *   shows sliders.
 *
 * - admin-dashboard.css: the global names of bpl-tools (--bpl-dashboard-* variables, bPl... / bpl... keyframes)
 *   get this plugin's prefix, and the keyframes no rule uses are dropped (WordPress.org STD-7, LIB-4).
 *
 * Runs after minification.
 */
const postcss = require('postcss');

const FILES = ['index.css', 'index-rtl.css'];
const INSIDE = ':where(.bPlTabPanel,.bPlDropdownPopover)';
const UTILITY = /^\.(gap|mt|mb|ml|mr)\d+$/;

const UNUSED_EDITOR = /\.(CalendarDay\w*|DayPickerNavigation\w*|help|helpItem|helpTooltip|rateUs|bPlAutoTab|bPlToolbar|bPlColorPopover|bPlCustomPopover\w*|flex[1-6]|bplItemTitle|addItem|itemAction|duplicateItem|removeItem|gap(0|3|5|10|15|20|35)|m[tb](0|3|15|30|35)|m[lr](0|3|5|10|15|20|30|35))(?![\w-])|\.components-(datetime|checkbox-control|radio-control|toggle-group-control|notice|form-token-field)|\.css-\w+-/;
const UNUSED_DASHBOARD = /\.(dangerBadge|bPlVideoModal\w*|closeModal|settingsStatus\w*|dangerZone|isArmed|settingsCardBody|cleanup\w*|settingsWarn|settingsConfirmModal|confirm\w*|pricingLicense\w*|pricingMultiPlanFeatures|pricingFeatureCheck|pricingLoadingSpinner|bPlDashboardPricingLoading|bPlDashboardFeatureCompareLoading|fcSpinner|bPlDashboardButtons|bPlDashboardContainer|bPlDashboardDemosGallery|actions)(?![\w-])/;

const scopeSelector = (sel) => {
	const s = sel.trim();
	if (UNUSED_EDITOR.test(s)) return null;
	if (/svg\.bPlBlockIcon$/.test(s)) return null;
	if (s === '.edit-post-visual-editor .editor-styles-wrapper') return null;
	if (/\.onSale\b|\.bPlNowEditing\b/.test(s)) return null;
	if (s === '.block-editor-block-list__block[data-align=full]' || s === '.wp-block[data-align=full]') return '.wp-block-ctcb-click-to-copy[data-align=full]';
	if (UTILITY.test(s) || s === '.components-button.has-icon .dashicon') return `${INSIDE} ${s}`;
	return s;
};

const DASHBOARD_FILES = ['admin-dashboard.css', 'admin-dashboard-rtl.css'];
const dashboardSelector = (sel) => (UNUSED_DASHBOARD.test(sel) ? null : sel.trim());

const scopeCss = (css, map = scopeSelector) => {
	const root = postcss.parse(css);
	root.walkRules((rule) => {
		if (rule.parent?.type === 'atrule' && /keyframes/i.test(rule.parent.name)) return;
		const next = [...new Set(rule.selectors.map(map).filter(Boolean))];
		if (!next.length) rule.remove();
		else rule.selectors = next;
	});
	return root.toString();
};

// Dashboard variables and animations under the plugin's own prefix; unused animations dropped.
const prefixGlobals = (css) => {
	const root = postcss.parse(css.replace(/--bpl-dashboard-/g, '--ctcb-dashboard-'));
	const names = [];
	root.walkAtRules(/keyframes$/i, (rule) => {
		const name = rule.params;
		const isUsed = (decl) => new RegExp(`(^|[\\s,])${name}($|[\\s,])`).test(decl.value);
		let used = false;
		root.walkDecls(/^(-webkit-)?animation(-name)?$/i, (decl) => {
			used = used || isUsed(decl);
		});
		if (!used) rule.remove();
		else names.push(name);
	});
	return names.reduce((out, name) => out.replace(new RegExp(`(?<![\\w-])${name}(?![\\w-])`, 'g'), `ctcb${name.replace(/^bpl/i, '')}`), root.toString());
};

class ScopeEditorCssPlugin {
	apply(compiler) {
		const { Compilation, sources } = compiler.webpack;
		compiler.hooks.thisCompilation.tap('ScopeEditorCssPlugin', (compilation) => {
			compilation.hooks.processAssets.tap(
				{ name: 'ScopeEditorCssPlugin', stage: Compilation.PROCESS_ASSETS_STAGE_OPTIMIZE_INLINE },
				(assets) => {
					FILES.filter((name) => assets[name]).forEach((name) => {
						const css = assets[name].source().toString();
						const scoped = scopeCss(css);
						if (scoped !== css) compilation.updateAsset(name, new sources.RawSource(scoped));
					});
					DASHBOARD_FILES.filter((name) => assets[name]).forEach((name) => {
						const css = assets[name].source().toString();
						const cleaned = prefixGlobals(scopeCss(css, dashboardSelector));
						if (cleaned !== css) compilation.updateAsset(name, new sources.RawSource(cleaned));
					});
				}
			);
		});
	}
}

module.exports = ScopeEditorCssPlugin;
