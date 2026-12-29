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

// CSS escapes ("u\72l(") are resolved first, as the browser does, so they can't hide a url().
const unescapeCSS = ( value ) => value.replace( /\\(?:([0-9a-f]{1,6})\s?|([^]))/gi, ( match, hex, char ) => {
	if ( ! hex ) {
		return char;
	}
	const code = parseInt( hex, 16 );
	return code > 0 && code <= 0x10FFFF ? String.fromCodePoint( code ) : '';
} );

const isSafeStyle = ( value ) => ! /(?:url|image|image-set|cross-fade|expression)\s*\(|@import|javascript:|behavior\s*:|-moz-binding/i.test( unescapeCSS( value ) );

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
	// Labels and contents are always strings. Anything else (an array typed by hand in the block's code)
	// would be turned into live HTML by innerHTML without being cleaned.
	if ( 'string' !== typeof html || '' === html ) {
		return '';
	}

	if ( 'undefined' === typeof DOMParser ) {
		return '';
	}

	const doc = new DOMParser().parseFromString( `<!DOCTYPE html><html><body>${ html }</body></html>`, 'text/html' );

	cleanNode( doc.body );

	return doc.body.innerHTML;
};
