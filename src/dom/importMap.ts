import {
    $isTextNode,
    TextNode,
    type DOMConversionMap,
} from 'lexical';
import { getExtraStyles } from '@/dom/getExtraStyles';

export const constructImportMap = (): DOMConversionMap => {
    const importMap: DOMConversionMap = {};

    for (const [tag, fn] of Object.entries(TextNode.importDOM() || {})) {
        importMap[tag] = (importNode) => {
            const importer = fn(importNode);
            if (!importer) return null;

            return {
                ...importer,
                conversion: (element) => {
                    const output = importer.conversion(element);
                    if (
                        output === null ||
                        output.forChild === undefined ||
                        output.after !== undefined ||
                        output.node !== null
                    ) {
                        return output;
                    }

                    const extraStyles = getExtraStyles(element as HTMLElement);
                    if (!extraStyles) return output;

                    const { forChild } = output;
                    return {
                        ...output,
                        forChild: (child, parent) => {
                            const textNode = forChild(child, parent);
                            if ($isTextNode(textNode)) {
                                textNode.setStyle(textNode.getStyle() + extraStyles);
                            }
                            return textNode;
                        },
                    };
                },
            };
        };
    }

    return importMap;
};
