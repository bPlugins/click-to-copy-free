import { __ } from "@wordpress/i18n";
import { useRef, useState } from "react";
import "./ClipBoard.scss";

const ClipBoard = ({ shortCode }) => {
  const tooltip = useRef(null);
  const inputRef = useRef(null);
  const [copied, setCopied] = useState(false);

const handleCopy = (e) => {
  if (e) {
    e.preventDefault();
    e.stopPropagation();
  }

  if (inputRef.current) {
    inputRef.current.select();
    inputRef.current.setSelectionRange(0, 99999);
  }

  const feedback = () => {
    setCopied(true);

    if (tooltip.current) {
      tooltip.current.innerHTML = __("Copied Successfully!", "click-to-copy");
      tooltip.current.classList.add("copied");
    }

    setTimeout(() => {
      setCopied(false);

      if (tooltip.current) {
        tooltip.current.innerHTML = __("Copy To Clipboard", "click-to-copy");
        tooltip.current.classList.remove("copied");
      }
    }, 1500);
  };

  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard
      .writeText(shortCode)
      .then(() => {
        feedback();
      })
      .catch(() => {
        fallbackCopy();
      });
  } else {
    fallbackCopy();
  }

  // The editor canvas is an iframe: copy from the document the input is in.
  function fallbackCopy() {
    try {
      (inputRef.current?.ownerDocument || document).execCommand("copy");
      feedback();
    } catch {
      // Nothing to do: the shortcode stays selected for a manual copy.
    }
  }
};

  return (
    <div className="pfbFrontShortCode">
      <div className="pfbFrontShortCodeInner">
        <div className="pfbFrontShortCodeInputWrapper">
          <span ref={tooltip} className="tooltip">
            {__("Copy To Clipboard", "click-to-copy")}
          </span>

          <div className="pfbFrontShortCodeInput">
            <input
              ref={inputRef}
              readOnly
              value={shortCode}
              onClick={handleCopy}
            />
          </div>

          <div className="pfbFrontShortCodeCopyBtn" onClick={handleCopy}>
            {copied ? (
              "✓"
            ) : (
              <svg
                viewBox="0 0 24 24"
                width="18"
                height="18"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <rect x="9" y="9" width="13" height="13" rx="2" ry="2" />
                <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
              </svg>
            )}
          </div>
        </div>
        <div className="pfbFrontShortCodeHeader">
          <span>{__("Copy the shortcode and use it anywhere.", "click-to-copy")}</span>
        </div>
      </div>
    </div>
  );
};

export default ClipBoard;