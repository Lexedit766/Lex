import ExampleTheme from "@/ExampleTheme";
import { exportMap } from "@/dom/exportMap";
import { constructImportMap } from "@/dom/importMap";
import { InitialConfigType } from "@lexical/react/LexicalComposer";
import { NODES } from "@/dom/nodes.ts";

export const editorConfig: InitialConfigType = {
  html: {
    export: exportMap,
    import: constructImportMap(),
  },
  namespace: "MyEditor",
  nodes: NODES,
  onError(error: Error) {
    throw error;
  },
  theme: ExampleTheme,
};
