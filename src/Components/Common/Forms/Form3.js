import { __ } from '@wordpress/i18n';
import Button from '../Elements/Button';
import Email from '../Elements/Email';

const Form3 = ({ attributes, labelEl, InputEl, handleCopy, copied }) => {
    const { elements } = attributes;
    const { label } = elements;
    return <div className='inputForm inputForm3 ctcbInputForm ctcbInputForm3'>
        {label && labelEl}

        <div className={`copyTextForm3 ctcbCopyTextForm3 ${copied ? 'active ctcbActive' : ''}`}>
            <Email attributes={attributes} InputEl={InputEl} />
        </div>
        <Button attributes={attributes} handleCopy={handleCopy} />
        {copied && <div className='message ctcbMessage'>{__('Copied', 'click-to-copy')}</div>}

    </div>
}
export default Form3;