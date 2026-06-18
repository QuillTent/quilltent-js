/**
 * Framework-agnostic Lexical rich-text helpers.
 *
 * QuillTent stores rich text as Lexical editor-state JSON (our own structured
 * data, so traversal is safe — no HTML parsing or sanitization is performed
 * here). Framework packages map the node tree to components; this module
 * provides the shared traversal, text-format decoding, and plain-text export.
 */

export interface LexicalTextNode {
	type: 'text';
	text: string;
	/** Lexical format bitmask. */
	format: number;
	[key: string]: unknown;
}

export interface LexicalElementNode {
	type: string;
	children?: LexicalNode[];
	[key: string]: unknown;
}

export type LexicalNode = LexicalTextNode | LexicalElementNode;

export interface LexicalRoot {
	type: 'root';
	children: LexicalNode[];
	[key: string]: unknown;
}

export interface LexicalEditorState {
	root: LexicalRoot;
}

/** Decoded text style flags from a Lexical format bitmask. */
export interface TextFormatFlags {
	bold: boolean;
	italic: boolean;
	strikethrough: boolean;
	underline: boolean;
	code: boolean;
	subscript: boolean;
	superscript: boolean;
	highlight: boolean;
}

const FORMAT = {
	bold: 1,
	italic: 1 << 1,
	strikethrough: 1 << 2,
	underline: 1 << 3,
	code: 1 << 4,
	subscript: 1 << 5,
	superscript: 1 << 6,
	highlight: 1 << 7,
} as const;

/** Decode a Lexical text `format` bitmask into named boolean flags. */
export function getTextFormatFlags(format: number): TextFormatFlags {
	return {
		bold: (format & FORMAT.bold) !== 0,
		italic: (format & FORMAT.italic) !== 0,
		strikethrough: (format & FORMAT.strikethrough) !== 0,
		underline: (format & FORMAT.underline) !== 0,
		code: (format & FORMAT.code) !== 0,
		subscript: (format & FORMAT.subscript) !== 0,
		superscript: (format & FORMAT.superscript) !== 0,
		highlight: (format & FORMAT.highlight) !== 0,
	};
}

export function isTextNode(node: LexicalNode): node is LexicalTextNode {
	return node.type === 'text';
}

function getChildren(node: LexicalNode): LexicalNode[] {
	return Array.isArray((node as LexicalElementNode).children)
		? ((node as LexicalElementNode).children as LexicalNode[])
		: [];
}

/** Depth-first walk over every node in a Lexical editor state. */
export function walkLexical(
	state: LexicalEditorState,
	visit: (node: LexicalNode, depth: number) => void,
): void {
	const stack: Array<{ node: LexicalNode; depth: number }> = getChildren(state.root).map(node => ({
		node,
		depth: 0,
	}));

	while (stack.length > 0) {
		const current = stack.pop()!;
		visit(current.node, current.depth);
		const children = getChildren(current.node);
		for (let i = children.length - 1; i >= 0; i--) {
			stack.push({ node: children[i]!, depth: current.depth + 1 });
		}
	}
}

/** Extract plain text from a Lexical editor state (e.g. for excerpts/SEO). */
export function lexicalToPlainText(state: LexicalEditorState): string {
	const lines: string[] = [];

	function render(nodes: LexicalNode[]): string {
		let text = '';
		for (const node of nodes) {
			if (isTextNode(node)) {
				text += node.text;
			} else {
				const childText = render(getChildren(node));
				if (node.type === 'linebreak') {
					text += '\n';
				} else {
					text += childText;
				}
			}
		}
		return text;
	}

	for (const block of state.root.children) {
		const line = isTextNode(block) ? block.text : render(getChildren(block));
		if (line.trim().length > 0) lines.push(line);
	}

	return lines.join('\n\n');
}
