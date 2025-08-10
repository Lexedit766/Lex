import React from "react";
import { useLexicalComposerContext } from "@lexical/react/LexicalComposerContext";
import { $generateHtmlFromNodes } from "@lexical/html";
import { $getRoot, $createParagraphNode, $createTextNode } from "lexical";
import { Document, Packer, Paragraph, AlignmentType } from "docx";
import { htmlToDocxChildren } from "@/editor/plugins/ExportDocxPlugin/htmlToDocx";
import {
  numberingConfig,
  stylesConfig,
  defaultSectionProps,
} from "@/editor/plugins/ExportDocxPlugin/presets";
import { ArrowDownTrayIcon } from "@heroicons/react/24/solid";

const ExportDocxPlugin = ({
  filename = "document.docx",
}: {
  filename?: string;
}) => {
  const [editor] = useLexicalComposerContext();

  const handleExport = async () => {
    try {
      // Ensure non-empty editor (Lexical guard)
      editor.update(() => {
        const root = $getRoot();
        if (root.getChildrenSize() === 0) {
          const p = $createParagraphNode();
          p.append($createTextNode(""));
          root.append(p);
        }
      });

      const html = editor
        .getEditorState()
        .read(() => $generateHtmlFromNodes(editor));
      const dom = new DOMParser().parseFromString(html, "text/html");

      const children = await htmlToDocxChildren(dom.body);

      const doc = new Document({
        styles: stylesConfig,
        numbering: numberingConfig,
        sections: [
          {
            properties: defaultSectionProps,
            children: children.length
              ? children
              : [new Paragraph({ alignment: AlignmentType.LEFT })],
          },
        ],
      });

      const blob = await Packer.toBlob(doc);
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = filename;
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);
    } catch (err) {
      console.error("DOCX export failed:", err);
      alert(
        "Export failed. Some embeds/images may not be supported or blocked by CORS.",
      );
    }
  };

  return (
    <button onClick={handleExport} className="action-button export">
      <i className="export mr-2" />
      DOCX
    </button>
  );
};

export default ExportDocxPlugin;
