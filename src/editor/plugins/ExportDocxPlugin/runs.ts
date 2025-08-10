import { ExternalHyperlink, ImageRun, TextRun } from "docx";
import {
  fetchImageWithType,
  readSize,
} from "@/editor/plugins/ExportDocxPlugin/utils";

export type Run = TextRun | ExternalHyperlink | ImageRun;

type Marks = {
  bold?: boolean;
  ital?: boolean;
  under?: boolean;
  href?: string;
  code?: boolean;
  strike?: boolean;
  sup?: boolean;
  sub?: boolean;
  headerCell?: boolean;
};

export async function inlineRuns(container: HTMLElement): Promise<Run[]> {
  const runs: Run[] = [];

  const walk = async (n: Node, marks: Marks): Promise<void> => {
    if (n.nodeType === Node.TEXT_NODE) {
      const text = (n.textContent ?? "").replace(/\s+/g, " ");
      if (!text.trim()) return;
      const run = new TextRun({
        text,
        bold: marks.bold || marks.headerCell,
        italics: marks.ital,
        underline: marks.under ? {} : undefined,
        strike: marks.strike,
        superScript: marks.sup ? true : undefined,
        subScript: marks.sub ? true : undefined,
        font: marks.code ? "Courier New" : undefined,
      });
      if (marks.href)
        runs.push(new ExternalHyperlink({ link: marks.href, children: [run] }));
      else runs.push(run);
      return;
    }

    if (n.nodeType !== Node.ELEMENT_NODE) return;
    const el = n as HTMLElement;
    const tag = el.tagName.toLowerCase();

    // <img>
    if (tag === "img") {
      const src = (el as HTMLImageElement).getAttribute("src");
      if (src) {
        const resource = await fetchImageWithType(src).catch(() => null);
        if (resource) {
          const { width, height } = readSize(el);
          runs.push(
            new ImageRun({
              data: resource.data,
              type: resource.type,
              transformation: { width, height },
            } as any),
          );
        } else {
          runs.push(new TextRun("[Image unavailable]"));
        }
      }
      return;
    }

    const next: Marks = { ...marks };
    if (tag === "strong" || tag === "b") next.bold = true;
    if (tag === "em" || tag === "i") next.ital = true;
    if (tag === "u") next.under = true;
    if (tag === "code") next.code = true;
    if (tag === "s" || tag === "del" || tag === "strike") next.strike = true;
    if (tag === "sup") next.sup = true;
    if (tag === "sub") next.sub = true;
    if (tag === "a" && el.getAttribute("href"))
      next.href = el.getAttribute("href")!;
    if (tag === "th") next.headerCell = true;
    if (tag === "br") {
      runs.push(new TextRun({ break: 1 }));
      return;
    }

    for (const child of Array.from(el.childNodes)) {
      // eslint-disable-next-line no-await-in-loop
      await walk(child, next);
    }
  };

  for (const child of Array.from(container.childNodes)) {
    // eslint-disable-next-line no-await-in-loop
    await walk(child, {});
  }
  return runs;
}

export async function inlineRunsFromNodes(nodes: Node[]): Promise<Run[]> {
  const tmp = document.createElement("div");
  nodes.forEach((n) => tmp.appendChild(n.cloneNode(true)));
  return inlineRuns(tmp);
}
