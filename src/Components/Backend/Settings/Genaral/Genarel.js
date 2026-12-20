import {
  PanelBody,
  ToggleControl,
  __experimentalInputControl as InputControl,
} from "@wordpress/components";
import { HelpPanel } from "../../../../../../bpl-tools/Components";
import { __ } from "@wordpress/i18n";
import AdvertiseCard from "../../../../../../bpl-tools/ProControls/AdvertiseCard"

const Genarel = ({ attributes, setAttributes }) => {
  const { input, elements, forms } = attributes;
  const updateObject = (attr, key, val) => {
    const newAttr = { ...attributes[attr] };
    newAttr[key] = val;
    setAttributes({ [attr]: newAttr });
  };

  return (
   
     <>
      <HelpPanel
        slug="click-to-copy"
        docsLink="https://bplugins.com/docs/click-to-copy"
      />
      <PanelBody
        className="bPlPanelBody ctcBPanelBody"
        title={__("Input", "click-to-copy")}
        initialOpen={false}
      >


        <InputControl
          className="mt10"
          label={__("Content", "click-to-copy")}
          labelPosition="top"
          value={input?.offerContent}
          onChange={(val) => updateObject("input", "offerContent", val)}
        />
      </PanelBody>

      <PanelBody
        className="bPlPanelBody"
        title={__("Elements", "click-to-copy")}
        initialOpen={false}
      >
        {forms !== "form4" && (
          <>
            <ToggleControl
              className="mt10"
              label={__("Label", "click-to-copy")}
              checked={elements?.label}
              onChange={(val) => {
                updateObject("elements", "label", val);
              }}
            />

            <ToggleControl
              className="mt10"
              label={__("Icon", "click-to-copy")}
              checked={elements?.icon}
              onChange={(val) => {
                updateObject("elements", "icon", val);
              }}
            />
          </>
        )}

        <ToggleControl
          className="mt10"
          label={__("Text", "click-to-copy")}
          checked={elements?.text}
          onChange={(val) => {
            updateObject("elements", "text", val);
          }}
        />
      </PanelBody>

      {/* Pricing page URL printed by PHP (click-to-copy-block.php): the dashboard for admins, else bplugins.com. */}
      <AdvertiseCard planLink={window.ctcbEditor?.pricingUrl || "https://bplugins.com/products/click-to-copy/pricing/"} />

    </>
  );
};

export default Genarel;
