/**
 * Cleans the label and content HTML before the front end renders it with dangerouslySetInnerHTML.
 *
 * Saved labels and contents hold the formatting of the editor's RichText (bold, italic, links, code,
 * keyboard, sub/superscript, strikethrough, highlight/text colour, inline images, footnotes) and, for
 * contents typed in the "Content" field, any HTML. All of that keeps rendering: every element is kept
 * except those that run or load code or embed other documents (script, style, iframe, object, form…),
 * which are removed with their content. Attributes are kept only from a safe list (no on* handlers),
 * and href/src must be http(s), mailto, tel, a relative URL or an anchor.
 *
 * The HTML is parsed in an inert DOMParser document, so nothing in it runs or loads while it is cleaned.
 * The visible text is unchanged, so what the copy button copies (innerText) is unchanged too.
 */
const DROP = new Set( [ 'script', 'style', 'iframe', 'frame', 'frameset', 'object', 'embed', 'applet', 'template', 'noscript', 'link', 'meta', 'base', 'form', 'input', 'button', 'textarea', 'select', 'option', 'svg', 'math', 'video', 'audio', 'source', 'track', 'canvas', 'dialog', 'portal', 'head', 'title' ] );

const ATTRS = new Set( [ 'class', 'style', 'id', 'title', 'lang', 'dir', 'href', 'target', 'rel', 'src', 'alt', 'width', 'height', 'loading', 'datetime', 'cite', 'colspan', 'rowspan', 'start', 'reversed', 'type', 'role' ] );

const URL_ATTRS = new Set( [ 'href', 'src', 'cite' ] );

// http(s), mailto, tel, protocol-relative, root/relative paths, query or anchor only.
const SAFE_URL = /^(?:(?:https?|mailto|tel):|\/|\.|#|\?|[^:/?#]*(?:[/?#]|$))/i;

const isSafeURL = ( value ) => {
	// Browsers ignore control characters and whitespace inside the scheme.
	// eslint-disable-next-line no-control-regex
	const url = String( value ).replace( /[\u0000-\u0020\u007F]+/g, '' );
	return SAFE_URL.test( url );
};

const isSafeStyle = ( value ) => ! /url\s*\(|expression\s*\(|@import|javascript:|behavior\s*:|-moz-binding/i.test( value );

const cleanNode = ( node ) => {
	[ ...node.childNodes ].forEach( ( child ) => {
		if ( 1 !== child.nodeType ) {
			// Text stays; comments and anything else go.
			if ( 3 !== child.nodeType ) {
				child.remove();
			}
			return;
		}

		const tag = child.tagName.toLowerCase();

		if ( DROP.has( tag ) ) {
			child.remove();
			return;
		}

		[ ...child.attributes ].forEach( ( { name, value } ) => {
			const attr = name.toLowerCase();
			const keep = ( ATTRS.has( attr ) || /^(?:data|aria)-[\w-]+$/.test( attr ) ) &&
				( ! URL_ATTRS.has( attr ) || isSafeURL( value ) ) &&
				( 'style' !== attr || isSafeStyle( value ) );

			if ( ! keep ) {
				child.removeAttribute( name );
			}
		} );

		cleanNode( child );
	} );
};

export const safeHTML = ( html ) => {
	if ( 'string' !== typeof html || '' === html ) {
		return html;
	}

	if ( 'undefined' === typeof DOMParser ) {
		return '';
	}

	const doc = new DOMParser().parseFromString( `<!DOCTYPE html><html><body>${ html }</body></html>`, 'text/html' );

	cleanNode( doc.body );

	return doc.body.innerHTML;
};
