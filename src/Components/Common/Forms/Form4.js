import { __ } from '@wordpress/i18n';
import Email from '../Elements/Email';

const Form4 = ({ attributes, handleCopy, InputEl, copied }) => {
    const { elements } = attributes;
    const { text } = elements;

    return text && <div className='form4 ctcbForm4'>
        <div className='formMainArea ctcbFormMainArea'>
            <div className='content ctcbContent' onClick={e => { e.preventDefault(); handleCopy(); }}>
                <Email attributes={attributes} InputEl={InputEl} />
            </div>
            <div className='hoverContent ctcbHoverContent'>
                {copied ? __("Copied", "click-to-copy") : __("Click to copy", "click-to-copy")}
            </div>
        </div>
    </div>
}
export default Form4;