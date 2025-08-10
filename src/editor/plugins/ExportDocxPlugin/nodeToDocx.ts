import { Paragraph, HeadingLevel, Table, TextRun } from "docx";
import { inlineRuns } from "@/editor/plugins/ExportDocxPlugin/runs";
import { listToParagraphs } from "@/editor/plugins/ExportDocxPlugin/lists";
import { tableToDocx } from "@/editor/plugins/ExportDocxPlugin/tables";
import {
  mapHeading,
  parseAlignment,
} from "@/editor/plugins/ExportDocxPlugin/utils";

export async function nodeToDocx(
  node: Node,
): Promise<Paragraph | Paragraph[] | Table | null> {
  if (node.nodeType === Node.TEXT_NODE) {
    const text = (node.textContent ?? "").replace(/\s+/g, " ");
    if (!text.trim()) return null;
    return new Paragraph({ children: [new TextRun(text)] });
  }
  if (node.nodeType !== Node.ELEMENT_NODE) return null;

  const el = node as HTMLElement;
  const tag = el.tagName.toLowerCase();

  // Headings
  if (/^h[1-6]$/.test(tag)) {
    const level = Number(tag[1]) as 1 | 2 | 3 | 4 | 5 | 6;
    return new Paragraph({
      heading: mapHeading(level),
      alignment: parseAlignment(el),
      children: await inlineRuns(el),
      spacing: { after: 200 },
    });
  }

  // Paragraph-like
  if (tag === "p" || tag === "blockquote" || tag === "div") {
    return new Paragraph({
      alignment: parseAlignment(el),
      children: await inlineRuns(el),
      spacing: { after: 120 },
      style: tag === "blockquote" ? "BlockQuote" : undefined,
    });
  }

  // Lists
  if (tag === "ul" || tag === "ol") return listToParagraphs(el, 0);

  // Code block
  if (tag === "pre") {
    const text = el.textContent ?? "";
    return new Paragraph({
      children: [new TextRun({ text, font: "Courier New" })],
      spacing: { after: 200 },
    });
  }

  // Horizontal rule
  if (tag === "hr") {
    return new Paragraph({
      border: {
        bottom: { color: "CCCCCC", space: 1, style: "single", size: 6 },
      },
      spacing: { after: 120 },
    });
  }

  // Tables
  if (tag === "table") return tableToDocx(el);

  // Fallback
  return new Paragraph({
    alignment: parseAlignment(el),
    children: await inlineRuns(el),
    spacing: { after: 120 },
  });
}
