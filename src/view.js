		import "./utils/googleFonts";
		import { useRef, useState } from "react";
		import { __ } from "@wordpress/i18n";
		import Style from "./Components/Common/Style";
		import Forms from "./Forms";
		import { createRoot } from "react-dom/client";
		import "./style.scss";
		import { safeHTML } from "./utils/safeHTML";

		const showBlocks = () => {
		const clickToCopyEles = document.querySelectorAll(
			".wp-block-ctcb-click-to-copy"
		);

		clickToCopyEles.forEach((clickToCopyEle) => {
			let attributes;
			try {
				attributes = JSON.parse(clickToCopyEle.dataset.attributes);
			} catch (e) {
				return;
			}

			createRoot(clickToCopyEle).render(
			<>
				<RenderForms attributes={attributes} clickToCopyEle={clickToCopyEle} />
			</>
			);

			clickToCopyEle?.removeAttribute("data-attributes");
		});
		};

		const RenderForms = ({ attributes, clickToCopyEle }) => {
		const { input, forms } = attributes;
		const [copied, setCopied] = useState(false);
		const divRef = useRef(null);

		const labelEl = (
			<div className="label ctcbLabel" dangerouslySetInnerHTML={{ __html: safeHTML(input?.label) }} />
		);
		const InputEl = (
			<div className="text ctcbText" ref={divRef}>
			{forms === "form1" && copied ? (
				__("Copied", "click-to-copy")
			) : (
				<div dangerouslySetInnerHTML={{ __html: safeHTML(input?.offerContent) }} />
			)}
			</div>
		);

		const formsProps = {
			attributes,
			labelEl,
			InputEl,
			copied,
			setCopied,
			divRef,
		};

		return (
			<>
			<Style attributes={attributes} EleId={clickToCopyEle.id} />
			
				<Forms {...formsProps} />
			
			</>
		);
		};

		// A cache or speed plugin can load this file after the page is ready: show the blocks at once then.
		if ("loading" === document.readyState) {
			document.addEventListener("DOMContentLoaded", showBlocks);
		} else {
			showBlocks();
		}
