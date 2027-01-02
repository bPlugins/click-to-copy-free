import { __ } from '@wordpress/i18n';
import { useEffect, useState, useRef } from '@wordpress/element';
import { RichText, useBlockProps } from '@wordpress/block-editor';
import { withSelect } from "@wordpress/data";

import Settings from './Settings/Settings';

import { tabController } from '../../utils/functions';
import Style from '../Common/Style';
import Forms from '../../Forms';
import ClipBoard from './ClipBoard';


const Edit = props => {
  const { attributes, setAttributes, clientId, isSelected,device,  currentPostId, CPTType } = props;
 
    const [copied, setCopied] = useState(false);
    const divRef = useRef(null);

    const { forms, input } = attributes;

  

     const shortcode = `[ctc id=${currentPostId}]`;
        
   

    // A new block gets its cId once; a saved one keeps it, so opening a post does not mark it as changed.
    useEffect(() => { clientId && !attributes.cId && setAttributes({ cId: clientId.substring(0, 10) }); }, [clientId]);

    useEffect(() => tabController(), [isSelected]);

    const labelEl = <RichText tagName="div" className='label ctcbLabel' value={input?.label} onChange={val => setAttributes({ input: { ...input, label: val } })} placeholder={__('Title Here', 'click-to-copy')} inlineToolbar />

    const InputEl = <RichText tagName="div" ref={divRef} className='text ctcbText' value={(forms === "form1" && copied) ? __("Copied", "click-to-copy") : input?.offerContent} onChange={val => setAttributes({ input: { ...input, offerContent: val } })} placeholder={__('Input your content', 'click-to-copy')} />



    const id = `ctcb_click_to_copy_block-${clientId}`;

    const formsProps = {
        attributes,
        setAttributes,
        labelEl,
        InputEl,
        copied,
        setCopied,
        divRef
    }

    return <>
        <Settings attributes={attributes} setAttributes={setAttributes} clientId={clientId} device={device}   />

        
        <div {...useBlockProps()} id={id}>
            <Style attributes={attributes} EleId={id} />
        {  CPTType === "ctc" && <ClipBoard shortCode={shortcode} />}


            <Forms {...formsProps} /> 
           
        </div>
    </>;
};
export default withSelect((select) => {
  // The Widgets editor and the Customizer have no 'core/editor' store.
  const editor = select('core/editor');
  const currentPostId = editor?.getCurrentPostId?.();
  const CPTType = editor?.getCurrentPostType?.();

  return {
    device: (editor?.getDeviceType?.() ?? 'Desktop')?.toLowerCase(),
    currentPostId, CPTType
  };
})(Edit);