// nodes.ts
import { Klass, LexicalNode } from "lexical";
import { HeadingNode, QuoteNode } from "@lexical/rich-text";
import { ListItemNode, ListNode } from "@lexical/list";
import { CodeNode, CodeHighlightNode } from "@lexical/code";
import { AutoLinkNode, LinkNode } from "@lexical/link";
import { TableCellNode, TableNode, TableRowNode } from "@lexical/table";
import { HorizontalRuleNode } from "@lexical/react/LexicalHorizontalRuleNode";

export const NODES: Array<Klass<LexicalNode>> = [
  HeadingNode, // H1–H6 via block type menu
  QuoteNode, // Quote via block type menu
  ListNode, // Bulleted/Numbered lists (if you add them in Insert)
  ListItemNode,
  CodeNode, // Code block (inline code is text format, not a node)
  CodeHighlightNode, // Syntax highlighting inside CodeNode
  LinkNode, // Link
  AutoLinkNode, // Autolink support (optional but useful)
  TableNode, // Tables
  TableRowNode,
  TableCellNode,
  HorizontalRuleNode,
];
