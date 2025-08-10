import { useEffect, useState } from "react";
import EditorApp from "@/editor/App.tsx";
import SnippetSidebar from "@/snippet/SnippetSidebar.tsx";
import "@/snippet/snippets.css";

export type Id = string;
export type Snippet = { id: Id; title: string; content: string };
export type Collection = { id: Id; title: string; snippets: Snippet[] };

const LS_KEY = "lexical_snippet_collections_v1";

const defaultData: Collection[] = [
  {
    id: "general",
    title: "General",
    snippets: [
      { id: "greet", title: "Greeting", content: "Hello there! 👋\n" },
      {
        id: "cta",
        title: "CTA",
        content: "Let me know if you have any questions.\n",
      },
      { id: "sig", title: "Signature", content: "— Best,\nSuhaib\n" },
    ],
  },
];

const uid = (): Id =>
  globalThis.crypto?.randomUUID?.() ?? Math.random().toString(36).slice(2);

const useCollectionsStore = () => {
  const [collections, setCollections] = useState<Collection[]>(() => {
    try {
      const raw = localStorage.getItem(LS_KEY);
      return raw ? (JSON.parse(raw) as Collection[]) : defaultData;
    } catch {
      return defaultData;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(LS_KEY, JSON.stringify(collections));
    } catch {}
  }, [collections]);

  const addCollection = (title: string) =>
    setCollections((prev) => [
      { id: uid(), title: title.trim() || "Untitled", snippets: [] },
      ...prev,
    ]);

  const editCollectionTitle = (id: Id, title: string) =>
    setCollections((prev) =>
      prev.map((c) => (c.id === id ? { ...c, title } : c)),
    );

  const deleteCollection = (id: Id) =>
    setCollections((prev) => prev.filter((c) => c.id !== id));

  const addSnippet = (collectionId: Id, title: string, content: string) =>
    setCollections((prev) =>
      prev.map((c) =>
        c.id === collectionId
          ? {
              ...c,
              snippets: [
                { id: uid(), title: title.trim() || "Untitled", content },
                ...c.snippets,
              ],
            }
          : c,
      ),
    );

  const editSnippet = (
    collectionId: Id,
    snippetId: Id,
    patch: Partial<Pick<Snippet, "title" | "content">>,
  ) =>
    setCollections((prev) =>
      prev.map((c) =>
        c.id === collectionId
          ? {
              ...c,
              snippets: c.snippets.map((s) =>
                s.id === snippetId ? { ...s, ...patch } : s,
              ),
            }
          : c,
      ),
    );

  const deleteSnippet = (collectionId: Id, snippetId: Id) =>
    setCollections((prev) =>
      prev.map((c) =>
        c.id === collectionId
          ? { ...c, snippets: c.snippets.filter((s) => s.id !== snippetId) }
          : c,
      ),
    );

  return {
    collections,
    addCollection,
    editCollectionTitle,
    deleteCollection,
    addSnippet,
    editSnippet,
    deleteSnippet,
  };
};

const EditorShell = () => {
  const {
    collections,
    addCollection,
    editCollectionTitle,
    deleteCollection,
    addSnippet,
    editSnippet,
    deleteSnippet,
  } = useCollectionsStore();

  const handleInsert = (s: Snippet) => {
    (window as any).__insertSnippet?.(s.content);
  };

  return (
    <div className="grid h-[calc(100vh-0px)] grid-cols-[20rem_1fr]">
      <SnippetSidebar
        collections={collections}
        onInsert={handleInsert}
        onAddCollection={addCollection}
        onEditCollectionTitle={editCollectionTitle}
        onDeleteCollection={deleteCollection}
        onAddSnippet={addSnippet}
        onEditSnippet={editSnippet}
        onDeleteSnippet={deleteSnippet}
      />
      <div className="min-h-0 overflow-auto">
        <EditorApp />
      </div>
    </div>
  );
};

export default EditorShell;
