import {
    isHTMLElement,
    type DOMExportOutput,
    type LexicalEditor,
    type LexicalNode,
} from 'lexical';

export const removeStylesExportDOM = (
    editor: LexicalEditor,
    target: LexicalNode
): DOMExportOutput => {
    const output = target.exportDOM(editor);
    if (output && isHTMLElement(output.element)) {
        for (const el of [
            output.element,
            ...output.element.querySelectorAll('[style],[class],[dir="ltr"]'),
        ]) {
            el.removeAttribute('class');
            el.removeAttribute('style');
            if (el.getAttribute('dir') === 'ltr') el.removeAttribute('dir');
        }
    }
    return output;
};
