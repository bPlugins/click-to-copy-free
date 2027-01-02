import Default from './Components/Common/Forms/Default';
import Form1 from './Components/Common/Forms/Form1';
import Form2 from './Components/Common/Forms/Form2';
import Form3 from './Components/Common/Forms/Form3';
import Form4 from './Components/Common/Forms/Form4';
import { copyText } from './utils/copy';

const Forms = ({ attributes, labelEl, InputEl, setCopied, copied, divRef }) => {
	const { forms } = attributes;

	function handleCopy() {
		const el = divRef?.current;

		// While "Copied" is shown there is nothing new to copy (Theme 1 shows that word in place of the content).
		if (!el || copied) {
			return;
		}

		copyText(el).then((done) => {
			if (!done) {
				return;
			}

			setCopied(true);
			setTimeout(() => {
				setCopied(false);
			}, 2000);
		});
	}

	const globalFormsProps = {
		attributes,
		labelEl,
		InputEl,
		handleCopy,
		copied,
	}

	return <div className={`ctcClickToCopy form ${forms} ctcbForm ctcbForm-${forms}`}>

		{'default' === forms && <Default {...globalFormsProps} />}
		{'form1' === forms && <Form1 {...globalFormsProps} />}
		{'form2' === forms && <Form2  {...globalFormsProps} />}
		{'form3' === forms && <Form3 {...globalFormsProps} />}
		{'form4' === forms && <Form4 {...globalFormsProps} />}
	</div >
}
export default Forms;