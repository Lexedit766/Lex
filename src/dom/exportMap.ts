import {
    ParagraphNode,
    TextNode,
    type DOMExportOutputMap,
    type Klass,
    type LexicalEditor,
    type LexicalNode,
} from 'lexical';
import { removeStylesExportDOM } from '@/dom/removeStylesExportDOM';

export const exportMap: DOMExportOutputMap = new Map<
    Klass<LexicalNode>,
    (editor: LexicalEditor, target: LexicalNode) => any
>([
    [ParagraphNode, removeStylesExportDOM],
    [TextNode, removeStylesExportDOM],
]);
