		import { HashRouter as Router, Routes, Route, Navigate } from 'react-router-dom';

		// Free variants (bpl-tools v3.0.0): no Pro plan badge, Pro ad panel or isPremium branches in the bundle.
		import Welcome from '../../../../bpl-tools/Admin/Welcome/Free';
		import Demos from '../../../../bpl-tools/Admin/Demos';
		// The Base components take the product data as a prop: the bundled copy (utils/product-20412.json)
		// is used, so the Pricing and Feature Comparison pages make no request to api.bplugins.com.
		import PricingBase from '../../../../bpl-tools/Admin/Pricing/Base';
		import FeatureCompareBase from '../../../../bpl-tools/Admin/FeatureCompare/Base';
		import product from '../utils/product';
		import GoogleFontsSetting from './GoogleFontsSetting';


		import Layout from './Layout';
		import { compareCta, demoInfo, pricingInfo, welcomeInfo } from '../utils/data';

		const App = (props) => {
			const {adminUrl } = props;

			return <Router>
				<Routes>
					<Route path='/' element={<Layout {...props} />}>
						<Route index element={<Welcome {...props} {...welcomeInfo(adminUrl)} />} />

						<Route path='welcome' element={<Welcome {...props} {...welcomeInfo(adminUrl)} />} />
						<Route path='demos' element={<Demos demoInfo={demoInfo} {...props} />} />

					<Route path='pricing' element={<PricingBase pricingInfo={pricingInfo} options={{}} {...props} product={product} />} />

						<Route path='feature-comparison' element={<FeatureCompareBase plans={['free', 'pro']} {...props} product={product} ctaBanner={compareCta} />} />


						<Route path='settings' element={<GoogleFontsSetting {...props} />} />

						<Route path='*' element={<Navigate to='/welcome' replace />} />
					</Route>
				</Routes>
			</Router>
		}
		export default App;
