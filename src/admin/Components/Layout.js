import { Outlet, Link, useLocation } from 'react-router-dom';
import { __ } from '@wordpress/i18n';

import Header from '../../../../bpl-tools/Admin/Header';

const navigation = [
	{ name: __('Welcome', 'click-to-copy'), href: '/welcome' },
	{ name: __('Blocks', 'click-to-copy'), href: '/blocks' },
	{ name: __('Demos', 'click-to-copy'), href: '/demos' },
	{ name: __('Pricing', 'click-to-copy'), href: '/pricing' },
	{ name: __('Feature Comparison', 'click-to-copy'), href: '/feature-comparison' },
	{ name: __('Settings', 'click-to-copy'), href: '/settings' },
];

const Layout = (props) => {

	const location = useLocation();

	return <div className='bPlDashboard'>
		<Header {...props}>
			<nav className='bPlDashboardNav'>
				{navigation?.map((item, index) => <Link
						key={index}
						to={item.href}
						className={`navLink ${location.pathname === item.href ? 'active' : ''}`}
					>
						{item.name}
					</Link>)}
			</nav>
		</Header>

		<main className='bPlDashboardMain'>
			<Outlet />
		</main>
	</div>
}
export default Layout;