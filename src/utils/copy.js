/**
 * Copies the visible text of an element.
 */

// The text as the visitor sees it. innerText already leaves out display:none and visibility:hidden; text with
// font-size:0 is hidden too, so it is left out the same way. Nothing is painted in between.
export const visibleText = (el) => {
	const view = el.ownerDocument.defaultView;
	const size = (node) => parseFloat(view.getComputedStyle(node).fontSize);

	if (!(size(el) > 0)) {
		return el.innerText;
	}

	const nodes = [...el.querySelectorAll('*')];
	const hidden = nodes.filter((node) => 0 === size(node));

	if (!hidden.length) {
		return el.innerText;
	}

	// A visible element inside a hidden one stays in the text.
	const shown = nodes.filter((node) => !hidden.includes(node) && hidden.some((h) => h.contains(node)) && 'visible' === view.getComputedStyle(node).visibility);
	const changed = [...hidden, ...shown].map((node) => [node, node.getAttribute('style')]);

	hidden.forEach((node) => node.style.setProperty('visibility', 'hidden', 'important'));
	shown.forEach((node) => node.style.setProperty('visibility', 'visible', 'important'));

	const text = el.innerText;

	changed.forEach(([node, style]) => (null === style ? node.removeAttribute('style') : node.setAttribute('style', style)));

	return text;
};

// For pages without https (no navigator.clipboard) and when the browser refuses the clipboard. The text goes into
// a hidden element that is selected, so the focus stays where it is.
const copyWithSelection = (text, doc) => {
	const selection = doc.getSelection();

	if (!selection) {
		return false;
	}

	const ranges = Array.from({ length: selection.rangeCount }, (_, i) => selection.getRangeAt(i));
	const field = doc.createElement('span');
	field.textContent = text || ' ';
	field.setAttribute('aria-hidden', 'true');
	field.style.cssText = 'position:fixed;top:0;left:0;opacity:0;pointer-events:none;white-space:pre;user-select:text;-webkit-user-select:text';
	doc.body.appendChild(field);
	selection.selectAllChildren(field);

	// Plain text only, also when another script on the page listens to "copy".
	let isSet = false;
	const onCopy = (e) => {
		if (e.clipboardData) {
			e.stopImmediatePropagation();
			e.preventDefault();
			e.clipboardData.setData('text/plain', text);
			isSet = true;
		}
	};
	doc.defaultView.addEventListener('copy', onCopy, true);

	let done = false;
	try {
		done = doc.execCommand('copy') && isSet;
	} catch (e) {
		done = false;
	}

	doc.defaultView.removeEventListener('copy', onCopy, true);
	field.remove();
	selection.removeAllRanges();
	ranges.forEach((range) => selection.addRange(range));

	return done;
};

/**
 * Resolves to true only when the text is on the clipboard. Otherwise the text is selected, so the visitor can
 * copy it with the keyboard.
 */
export const copyText = async (el) => {
	// The editor canvas is an iframe: use the document the block is in.
	const doc = el.ownerDocument;
	const text = visibleText(el);

	if (navigator?.clipboard?.writeText) {
		try {
			await navigator.clipboard.writeText(text);
			return true;
		} catch (e) {
			// Refused: try the other way.
		}
	}

	if (copyWithSelection(text, doc)) {
		return true;
	}

	doc.getSelection()?.selectAllChildren(el);
	return false;
};
