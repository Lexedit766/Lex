import { Paragraph, Table } from "docx";
import { nodeToDocx } from "@/editor/plugins/ExportDocxPlugin/nodeToDocx";

export async function htmlToDocxChildren(
  body: HTMLElement,
): Promise<Array<Paragraph | Table>> {
  const out: Array<Paragraph | Table> = [];
  for (const node of Array.from(body.childNodes)) {
    const blocks = await nodeToDocx(node);
    if (Array.isArray(blocks)) out.push(...blocks);
    else if (blocks) out.push(blocks);
  }
  return out;
}
