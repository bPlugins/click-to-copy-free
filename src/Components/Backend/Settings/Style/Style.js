import {
  PanelBody,
} from "@wordpress/components";

import {
  ColorControl,
  Typography,
  ColorsControl,

  BoxControl,

} from "../../../../../../bpl-tools/Components";
// import { BorderControl } from "../../../../../bpl-tools/Components/Deprecated";
import { produce } from "immer";
import options from "../../../../utils/options";
import { __ } from "@wordpress/i18n";
import { BorderControl } from "../../../../../../bpl-tools/Components/Deprecated";
import { sanitizeCSSValue } from "../../../../../../bpl-tools/utils/common";

// The colour controls print the saved colours into an inline "background" style (core ColorIndicator).
// Show them a cleaned copy, made with the same sanitizer the block's front-end CSS uses (WordPress.org SEC-4):
// colours and gradients pass unchanged; url(), image(), expression() … come back empty, as on the front end.
// The saved attribute is not touched; it changes only when the user edits that control.
const shownColors = (colors) =>
  colors && "object" === typeof colors
    ? Object.fromEntries(Object.entries(colors).map(([k, v]) => [k, "string" === typeof v ? sanitizeCSSValue(v) : v]))
    : colors;

// A font size is one value per device, or one number after picking a theme.
const desktopSize = (typo) => ("object" === typeof typo?.fontSize ? typo.fontSize?.desktop : typo?.fontSize);



const Style = ({ setAttributes, attributes}) => {
  const { pxUnit, emUnit } = options;
  const {
    elements,
    forms,
    labelTypo,
    labelColor,
    inputTypo,
    inputColors,
    inputPadding,
    inputBorder,
    btnTypo,
    btnColors,
    btnBorder,
    btnPadding,
    btnIcon,
    hoverContent,
   
  } = attributes;
 
  return (
    
        <>

          {elements?.label && forms !== "form4" && (
            <PanelBody
              className="bPlPanelBody"
              title={__("Label", "click-to-copy")}
              initialOpen={false}
            >
              <Typography
                className="mb10"
                label={__("Typography", "click-to-copy")}
                value={labelTypo}
                onChange={(val) => {
                  setAttributes({ labelTypo: val });
                }}
                produce={produce}
              />

              <ColorControl
                className=""
                label={__("Color", "click-to-copy")}
                value={labelColor}
                onChange={(val) => setAttributes({ labelColor: val })}
              />
            </PanelBody>
          )}

          <PanelBody
            className="bPlPanelBody"
            title={__("Input", "click-to-copy")}
            initialOpen={false}
          >
            <Typography
              className="mb10"
              label={__("Typography", "click-to-copy")}
              value={inputTypo}
              onChange={(val) => {
                setAttributes({ inputTypo: val });
              }}
              produce={produce}
            />

            <ColorsControl
              className="mb20"
              label={__("Colors", "click-to-copy")}
              value={shownColors(inputColors)}
              onChange={(val) => {
                setAttributes({ inputColors: val });
              }}
            />

            {forms !== "form4" && (
              <>
                <BoxControl
                  label={__("Padding", "click-to-copy")}
                  values={inputPadding}
                  onChange={(val) => setAttributes({ inputPadding: val })}
                  resetValues={{
                    top: "10px",
                    right: "10px",
                    bottom: "10px",
                    left: "10px",
                  }}
                  units={[pxUnit(3), emUnit(2)]}
                />

                <BorderControl
                  className="mt10"
                  label={__("Border", "click-to-copy")}
                  value={inputBorder}
                  onChange={(val) => {
                    setAttributes({ inputBorder: val });
                  }}
                />
              </>
            )}
          </PanelBody>

          {forms !== "form4" && (
            <PanelBody
              className="bPlPanelBody"
              title={__("Button", "click-to-copy")}
              initialOpen={false}
            >
              <Typography
                className="mb10"
                label={__("Typography", "click-to-copy")}
                value={btnTypo}
                onChange={(val) => {
                  // The icon follows a new font size and keeps its size when anything else changes.
                  const nextSize = desktopSize(val);
                  setAttributes({
                    btnTypo: val,
                    btnIcon: { ...btnIcon, size: nextSize && nextSize !== desktopSize(btnTypo) ? nextSize : btnIcon?.size },
                  });
                }}
                produce={produce}
              />

              <ColorsControl
                className="mb20"
                label={__("Colors", "click-to-copy")}
                value={shownColors(btnColors)}
                onChange={(val) => {
                  setAttributes({
                    btnColors: val,
                    btnIcon: { ...btnIcon, color: val?.color },
                  });
                }}
              />

              <BorderControl
                className="mt10 mb10"
                label={__("Border", "click-to-copy")}
                value={btnBorder}
                onChange={(val) => {
                  setAttributes({ btnBorder: val });
                }}
              />

              <BoxControl
                label={__("Padding", "click-to-copy")}
                values={btnPadding}
                onChange={(val) => setAttributes({ btnPadding: val })}
                resetValues={{
                  top: "10px",
                  right: "10px",
                  bottom: "10px",
                  left: "10px",
                }}
                units={[pxUnit(3), emUnit(2)]}
              />
            </PanelBody>
          )}

          {forms === "form4" && (
            <PanelBody
              className="bPlPanelBody"
              title={__("Hover content", "click-to-copy")}
              initialOpen={false}
            >
              <Typography
                className="mb10"
                label={__("Typography", "click-to-copy")}
                value={hoverContent?.typo}
                onChange={(val) => {
                  setAttributes({
                    hoverContent: { ...hoverContent, typo: val },
                  });
                }}
                produce={produce}
              />

              <ColorsControl
                className="mb20"
                label={__("Colors", "click-to-copy")}
                value={shownColors(hoverContent?.colors)}
                onChange={(val) => {
                  setAttributes({
                    hoverContent: { ...hoverContent, colors: val },
                  });
                }}
              />
            </PanelBody>
          )}
        </>
   
  );
};

export default Style;
