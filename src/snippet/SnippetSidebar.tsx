import { Collection, Id, Snippet } from "@/snippet/snippet";
import { FC, useState } from "react";
import CollectionBlock from "@/snippet/collectionBlock";
import { PlusIcon } from "@heroicons/react/24/solid";

interface Props {
  collections: Collection[];
  onInsert: (s: Snippet) => void;
  onAddCollection: (title: string) => void;
  onEditCollectionTitle: (id: Id, title: string) => void;
  onDeleteCollection: (id: Id) => void;
  onAddSnippet: (collectionId: Id, title: string, content: string) => void;
  onEditSnippet: (
    collectionId: Id,
    snippetId: Id,
    patch: Partial<Pick<Snippet, "title" | "content">>,
  ) => void;
  onDeleteSnippet: (collectionId: Id, snippetId: Id) => void;
}

const SnippetSidebar: FC<Props> = ({
  collections,
  onInsert,
  onAddCollection,
  onEditCollectionTitle,
  onDeleteCollection,
  onAddSnippet,
  onEditSnippet,
  onDeleteSnippet,
}) => {
  const [newColTitle, setNewColTitle] = useState("");

  return (
    <aside className="w-80 border-r border-gray-200 p-3 overflow-auto scroll-smooth scrollbar-styled">
      <h3 className="mb-3 mt-1 text-sm font-semibold text-gray-800">
        Collections
      </h3>

      {/* Create Collection */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          if (!newColTitle.trim()) return;
          onAddCollection(newColTitle);
          setNewColTitle("");
        }}
        className="mb-3 grid gap-2"
      >
        <input
          placeholder="New collection title…"
          value={newColTitle}
          onChange={(e) => setNewColTitle(e.target.value)}
          className="rounded-lg border border-gray-300 px-3 py-2 text-sm bg-white"
        />
        <button
          type="submit"
          className="inline-flex items-center justify-center gap-2 rounded-lg border border-gray-300 bg-gray-50 px-3 py-2 text-sm text-gray-700 hover:bg-gray-100"
        >
          <PlusIcon className="h-4 w-4" />
          Create collection
        </button>
      </form>

      {/* Collections list */}
      <ul className="grid list-none gap-2 p-0 m-0">
        {collections.map((col) => (
          <li
            key={col.id}
            className="rounded-xl border border-gray-200 animate-fade-in"
          >
            <CollectionBlock
              collection={col}
              onInsert={onInsert}
              onEditCollectionTitle={onEditCollectionTitle}
              onDeleteCollection={onDeleteCollection}
              onAddSnippet={onAddSnippet}
              onEditSnippet={onEditSnippet}
              onDeleteSnippet={onDeleteSnippet}
            />
          </li>
        ))}
      </ul>
    </aside>
  );
};

export default SnippetSidebar;
