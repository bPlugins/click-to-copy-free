
import { __ } from '@wordpress/i18n';
import icons from '../../../utils/icons';
const Button = ({ attributes, handleCopy }) => {

    const { btnIcon, elements } = attributes;
    const { color, size } = btnIcon;

    return <button className='subBtn ctcbSubBtn' onClick={e => { e.preventDefault(); handleCopy(); }} >
        {elements?.icon && <>
            <div className="icon ctcbIcon">
                {icons.iconCopy(color, size)}
            </div>
        </>}
        {
            elements?.text && <>
                <div className="btnText ctcbBtnText">
                    {__('Copy', 'click-to-copy')}
                </div>
            </>
        }
    </button >
}
export default Button;