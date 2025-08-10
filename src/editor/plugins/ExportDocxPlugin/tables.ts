import {
  BorderStyle,
  Paragraph,
  Table,
  TableCell,
  TableRow,
  WidthType,
} from "docx";
import { inlineRunsFromNodes } from "@/editor/plugins/ExportDocxPlugin/runs";

export async function tableToDocx(tableEl: HTMLElement): Promise<Table> {
  const rows: TableRow[] = [];
  const rEls = tableEl.querySelectorAll(
    ":scope > thead > tr, :scope > tbody > tr, :scope > tr",
  );

  for (const tr of Array.from(rEls)) {
    const cells: TableCell[] = [];
    for (const cell of Array.from(tr.children)) {
      const ctag = cell.tagName.toLowerCase();
      if (ctag !== "td" && ctag !== "th") continue;

      const th = ctag === "th";
      const childrenNodes = Array.from(cell.childNodes);
      const runs = await inlineRunsFromNodes(childrenNodes);

      const htmlCell = cell as HTMLTableCellElement;
      const columnSpan =
        htmlCell.colSpan && htmlCell.colSpan > 1 ? htmlCell.colSpan : undefined;

      cells.push(
        new TableCell({
          width: { size: 1, type: WidthType.AUTO },
          columnSpan,
          children: [
            new Paragraph({
              children: runs,
            }),
          ],
          margins: { top: 120, bottom: 120, left: 120, right: 120 },
        }),
      );
    }
    rows.push(new TableRow({ children: cells }));
  }

  return new Table({
    width: { size: 100, type: WidthType.PERCENTAGE },
    rows,
    borders: {
      top: { style: BorderStyle.SINGLE, size: 1, color: "CCCCCC" },
      bottom: { style: BorderStyle.SINGLE, size: 1, color: "CCCCCC" },
      left: { style: BorderStyle.SINGLE, size: 1, color: "CCCCCC" },
      right: { style: BorderStyle.SINGLE, size: 1, color: "CCCCCC" },
      insideHorizontal: { style: BorderStyle.SINGLE, size: 1, color: "DDDDDD" },
      insideVertical: { style: BorderStyle.SINGLE, size: 1, color: "DDDDDD" },
    },
  });
}
