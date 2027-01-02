import { useState, useEffect } from 'react';
import { __ } from '@wordpress/i18n';

import useWPAjax from '../../../../bpl-tools/hooks/useWPAjax';
import { checkCircleIcon, closeIcon } from '../../../../bpl-tools/Admin/utils/icons';
import '../../../../bpl-tools/Admin/Settings/style.scss';

/**
 * Settings page: the "Load Google Fonts" setting (same look as the bpl-tools Settings page).
 *
 * Off until an administrator turns it on, also on a site updated from an earlier version: a Google font
 * chosen in a block's Typography loads from Google only then. The note tells updated sites why their font
 * looks different.
 * Saved by the AJAX action ctcb_save_google_fonts.
 */
const GoogleFontsSetting = ({ version, googleFonts = false, googleFontsNonce = '' }) => {
	const [enabled, setEnabled] = useState(true === googleFonts);
	const [notice, setNotice] = useState('');

	const { data, saveData, isLoading, error } = useWPAjax('ctcb_save_google_fonts', { nonce: googleFontsNonce }, false) || {};

	useEffect(() => {
		if (data) {
			setEnabled(true === data.enabled);
			setNotice(data.message || '');
			const t = setTimeout(() => setNotice(''), 4000);
			return () => clearTimeout(t);
		}
	}, [data]);

	useEffect(() => {
		if (error) {
			setNotice(__('Failed to save setting.', 'click-to-copy'));
		}
	}, [error]);

	const toggle = () => {
		if (isLoading || !saveData) {
			return;
		}
		setNotice('');
		saveData({ enabled: String(!enabled) });
	};

	return <div className='bPlDashboardSettings ctcbSettings'>
		<header className='settingsHero'>
			<span className='settingsEyebrow'>{__('Settings', 'click-to-copy')}</span>
			<h1>{__('Manage plugin preferences', 'click-to-copy')}</h1>
			<p>{__('Control how Click To Copy behaves on your site.', 'click-to-copy')}</p>
		</header>

		<section className='settingsCard'>
			<header className='settingsCardHead'>
				<div>
					<h2>{__('Load Google Fonts', 'click-to-copy')}</h2>
					<p>{__('When this is on, a Google font chosen in a Click to Copy block\'s Typography is loaded from Google Fonts (fonts.googleapis.com and fonts.gstatic.com) on the pages that show the block and in the editor. Each visitor\'s browser then sends its IP address and the requested font to Google. When it is off, nothing is loaded from Google and the text uses the font only if the theme or the visitor\'s device has it.', 'click-to-copy')}</p>
					{!enabled && <p><strong>{__('Google Fonts are off. If a Click to Copy block looks different after an update, turn this on to load the font you chose. Your font choice is still saved in the block.', 'click-to-copy')}</strong></p>}
				</div>
			</header>

			<footer className='settingsCardFoot'>
				<div className='toggleRow'>
					<label className='settingsToggle'>
						<input
							type='checkbox'
							checked={enabled}
							onChange={toggle}
							disabled={isLoading}
							aria-label={__('Load Google Fonts', 'click-to-copy')}
						/>
						<span className='toggleSlider' />
					</label>

					<div className='toggleLabel'>
						<strong>{enabled ? __('Google Fonts are ON', 'click-to-copy') : __('Google Fonts are OFF', 'click-to-copy')}</strong>
						<span>{enabled ? __('Chosen fonts load from Google', 'click-to-copy') : __('Nothing is loaded from Google', 'click-to-copy')}</span>
					</div>
				</div>

				{isLoading && <span className='settingsSaving'>{__('Saving…', 'click-to-copy')}</span>}
				{version && <span className='settingsVer'>v{version}</span>}
			</footer>
		</section>

		{notice && <div className='settingsToast success' role='status'>
			{checkCircleIcon}
			<span>{notice}</span>
			<button onClick={() => setNotice('')} aria-label={__('Dismiss', 'click-to-copy')}>
				{closeIcon}
			</button>
		</div>}
	</div>;
};

export default GoogleFontsSetting;
