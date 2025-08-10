import { Paragraph } from "docx";
import { inlineRunsFromNodes } from "@/editor/plugins/ExportDocxPlugin/runs";

export type ListLevel = 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8;

export async function listToParagraphs(
  el: HTMLElement,
  level: ListLevel,
): Promise<Paragraph[]> {
  const isOrdered = el.tagName.toLowerCase() === "ol";
  const items = Array.from(el.children).filter(
    (c) => c.tagName.toLowerCase() === "li",
  ) as HTMLElement[];

  const out: Paragraph[] = [];
  for (const li of items) {
    const nestedLists = Array.from(li.childNodes).filter(
      (n) =>
        n.nodeType === Node.ELEMENT_NODE &&
        /^(ul|ol)$/i.test((n as HTMLElement).tagName),
    ) as HTMLElement[];

    const before = Array.from(li.childNodes).filter(
      (n) => !nestedLists.includes(n as HTMLElement),
    );

    out.push(
      new Paragraph({
        children: await inlineRunsFromNodes(before),
        ...(isOrdered
          ? { numbering: { reference: "numbered-list", level } }
          : { bullet: { level } }),
        spacing: { after: 40 },
      }),
    );

    for (const nl of nestedLists) {
      const nextLevel = Math.min((level as number) + 1, 8) as ListLevel;
      out.push(...(await listToParagraphs(nl, nextLevel)));
    }
  }
  return out;
}
