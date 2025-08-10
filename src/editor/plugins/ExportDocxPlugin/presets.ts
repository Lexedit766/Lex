import { AlignmentType, INumberingOptions } from "docx";

export const stylesConfig = {
  paragraphStyles: [
    {
      id: "BlockQuote",
      name: "Block Quote",
      basedOn: "Normal",
      next: "Normal",
      quickFormat: true,
      run: { italics: true, color: "444444" },
      paragraph: {
        indent: { left: 720 },
        spacing: { before: 120, after: 120 },
        border: {
          left: { color: "CCCCCC", space: 4, style: "single", size: 12 },
        },
      },
    },
  ],
} as const;

export const numberingConfig: INumberingOptions = {
  config: [
    {
      reference: "numbered-list",
      levels: Array.from({ length: 9 }).map((_, i) => ({
        level: i,
        format: "decimal",
        text: `%${i + 1}.`,
        alignment: AlignmentType.START,
      })),
    },
  ],
} as const;

export const defaultSectionProps = {
  page: { margin: { top: 720, right: 720, bottom: 720, left: 720 } },
} as const;
