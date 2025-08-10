import { AlignmentType, HeadingLevel } from "docx";

export function mapHeading(
  n: 1 | 2 | 3 | 4 | 5 | 6,
): (typeof HeadingLevel)[keyof typeof HeadingLevel] {
  switch (n) {
    case 1: return HeadingLevel.HEADING_1;
    case 2: return HeadingLevel.HEADING_2;
    case 3: return HeadingLevel.HEADING_3;
    case 4: return HeadingLevel.HEADING_4;
    case 5: return HeadingLevel.HEADING_5;
    case 6: return HeadingLevel.HEADING_6;
  }
}

export function parseAlignment(
  el: HTMLElement,
): (typeof AlignmentType)[keyof typeof AlignmentType] | undefined {
  const style = (el.getAttribute("style") || "").toLowerCase();
  const alignAttr = (el.getAttribute("align") || "").toLowerCase();
  const val =
    /text-align:\s*(left|center|right|justify)/.exec(style)?.[1] ||
    (["left", "center", "right", "justify"].includes(alignAttr) ? alignAttr : "");
  switch (val) {
    case "left": return AlignmentType.LEFT;
    case "center": return AlignmentType.CENTER;
    case "right": return AlignmentType.RIGHT;
    case "justify": return AlignmentType.JUSTIFIED;
    default: return undefined;
  }
}

export function readSize(imgEl: HTMLElement): { width: number; height: number } {
  const wAttr = Number((imgEl as HTMLImageElement).getAttribute("width") || "");
  const hAttr = Number((imgEl as HTMLImageElement).getAttribute("height") || "");
  const style = imgEl.getAttribute("style") || "";
  const wCss = Number(/width:\s*([0-9.]+)px/.exec(style)?.[1] || "");
  const hCss = Number(/height:\s*([0-9.]+)px/.exec(style)?.[1] || "");
  const width = wAttr || wCss || 500;
  const height = hAttr || hCss || Math.round((width * 9) / 16);
  return { width, height };
}

export async function fetchImageWithType(src: string): Promise<{
  data: Uint8Array; type: "svg" | "png" | "gif" | "jpg" | "bmp"
}> {
  if (src.startsWith("data:")) {
    const [meta, b64] = src.split(",");
    const mime = (meta.split(";")[0] || "").slice(5);
    const data = base64ToBytes(b64 || "");
    return { data, type: mimeToDocxType(mime) };
  }
  const res = await fetch(src, { mode: "cors" });
  const buf = await res.arrayBuffer();
  const ct = (res.headers.get("content-type") || "").toLowerCase();
  return { data: new Uint8Array(buf), type: mimeToDocxType(ct) };
}

export function base64ToBytes(b64: string): Uint8Array {
  const bin = atob(b64);
  const out = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
  return out;
}

export function mimeToDocxType(mime: string): "svg" | "png" | "gif" | "jpg" | "bmp" {
  if (mime.includes("jpeg") || mime.includes("jpg")) return "jpg";
  if (mime.includes("gif")) return "gif";
  if (mime.includes("bmp")) return "bmp";
  if (mime.includes("svg")) return "svg";
  return "png";
}
