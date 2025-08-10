import { useLexicalComposerContext } from "@lexical/react/LexicalComposerContext";
import { useCallback } from "react";
import {
  $createParagraphNode,
  $createTextNode,
  $getSelection,
  $isRangeSelection,
} from "lexical";
import { Snippet } from "@/snippet/snippet.tsx";

export function SnippetDropPlugin() {
  const [editor] = useLexicalComposerContext();

  const insertAtSelection = useCallback(
    (text: string) => {
      editor.update(() => {
        const sel = $getSelection();
        if ($isRangeSelection(sel)) {
          const p = $createParagraphNode();
          p.append($createTextNode(text));
          sel.insertNodes([p]);
        }
      });
    },
    [editor],
  );

  const onDrop = useCallback(
    (e: React.DragEvent<HTMLDivElement>) => {
      const raw = e.dataTransfer.getData("application/x-lexical-snippet");
      if (!raw) return;
      e.preventDefault();
      e.stopPropagation();

      const { content } = JSON.parse(raw) as Snippet;

      const x = e.clientX,
        y = e.clientY;
      const range =
        (document as any).caretRangeFromPoint?.(x, y) ||
        (() => {
          const pos = (document as any).caretPositionFromPoint?.(x, y);
          if (pos) {
            const r = document.createRange();
            r.setStart(pos.offsetNode, pos.offset);
            r.collapse(true);
            return r;
          }
          return null;
        })();

      if (range) {
        const sel = window.getSelection();
        if (sel) {
          sel.removeAllRanges();
          sel.addRange(range);
        }
      }

      insertAtSelection(content);
    },
    [insertAtSelection],
  );

  (window as any).__insertSnippet = insertAtSelection;

  return (
    <div
      onDragOver={(e) => {
        if (e.dataTransfer.types.includes("application/x-lexical-snippet")) {
          e.preventDefault();
          e.dataTransfer.dropEffect = "copy";
        }
      }}
      onDrop={onDrop}
      style={{ display: "contents" }}
    />
  );
}
