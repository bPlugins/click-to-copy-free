import { __ } from '@wordpress/i18n';

import Button from '../../../../../../bpl-tools/Components/Button/Button';

import '../../../../../../bpl-tools/ProControls/AdvertiseCard/style.scss';

/**
 * Pro card at the end of the General tab. Same markup and style as bpl-tools ProControls/AdvertiseCard
 * (free branch), without its unused premium branch and with neutral wording (WordPress.org guideline 5).
 */
const ProCard = ({ planLink }) => <div className='bPlAdvertiseCard  getPro'>
	<div className='badge ctcbProBadge'>{__('Recommended', 'click-to-copy')}</div>

	<h4>{__('Go for Pro Plan', 'click-to-copy')}</h4>
	<p>{__('Get more with Click to Copy Pro: extra themes and blocks.', 'click-to-copy')}</p>

	<Button variant='primary' href={planLink} target='_blank' rel='noopener noreferrer'>
		{__('Get Pro Access', 'click-to-copy')}
	</Button>
</div>;

export default ProCard;
