import { FC, useState } from "react";
import { PencilIcon, TrashIcon } from "@heroicons/react/24/solid";
import { Collection, Id, Snippet } from "@/snippet/snippet";
import SnippetRow from "@/snippet/snippetRow.tsx";

interface Props {
  collection: Collection;
  onInsert: (s: Snippet) => void;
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

const CollectionBlock: FC<Props> = ({
  collection,
  onInsert,
  onEditCollectionTitle,
  onDeleteCollection,
  onAddSnippet,
  onEditSnippet,
  onDeleteSnippet,
}) => {
  const [isEditingTitle, setIsEditingTitle] = useState(false);
  const [titleDraft, setTitleDraft] = useState(collection.title);
  const [open, setOpen] = useState(true);

  const [newTitle, setNewTitle] = useState("");
  const [newContent, setNewContent] = useState("");

  const submitSnippet = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim() && !newContent.trim()) return;
    onAddSnippet(collection.id, newTitle, newContent);
    setNewTitle("");
    setNewContent("");
  };

  return (
    <details
      open={open}
      onToggle={(e) => setOpen((e.target as HTMLDetailsElement).open)}
      className="rounded-xl border border-gray-200"
    >
      <summary
        className="flex items-center justify-between gap-2 px-3 py-2 cursor-pointer select-none"
        onClick={(e) => {
          const el = e.target as HTMLElement;
          if (
            el.closest("button") ||
            el.closest("input") ||
            el.closest("form") ||
            el.closest("textarea")
          ) {
            e.preventDefault();
          }
        }}
      >
        <div className="flex items-center gap-2 min-w-0">
          {/* chevron */}
          <svg
            aria-hidden
            viewBox="0 0 20 20"
            className={`h-4 w-4 shrink-0 transition-transform ${open ? "rotate-90" : "rotate-0"}`}
          >
            <path
              d="M7 5l6 5-6 5"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>

          {!isEditingTitle ? (
            <div className="font-semibold truncate">{collection.title}</div>
          ) : (
            <input
              autoFocus
              value={titleDraft}
              onChange={(e) => setTitleDraft(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  onEditCollectionTitle(
                    collection.id,
                    titleDraft.trim() || "Untitled",
                  );
                  setIsEditingTitle(false);
                }
                if (e.key === "Escape") {
                  setTitleDraft(collection.title);
                  setIsEditingTitle(false);
                }
              }}
              onBlur={() => {
                onEditCollectionTitle(
                  collection.id,
                  titleDraft.trim() || "Untitled",
                );
                setIsEditingTitle(false);
              }}
              className="w-3/5 rounded-md border border-gray-300 px-2 py-1 text-sm"
              placeholder="Collection title"
            />
          )}
        </div>

        <div className="flex gap-1">
          {!isEditingTitle && (
            <button
              onClick={() => {
                setTitleDraft(collection.title);
                setIsEditingTitle(true);
              }}
              title="Rename collection"
              className="p-1 rounded-md hover:bg-gray-100"
            >
              <PencilIcon className="h-4 w-4 text-gray-600" />
            </button>
          )}
          <button
            onClick={() => onDeleteCollection(collection.id)}
            title="Delete collection"
            className="p-1 rounded-md hover:bg-red-50"
          >
            <TrashIcon className="h-4 w-4 text-red-500" />
          </button>
        </div>
      </summary>

      {open && (
        <div className="grid gap-3 px-3 pb-3">
          {/* Create snippet */}
          <form onSubmit={submitSnippet} className="grid gap-2">
            <input
              placeholder="Snippet title"
              value={newTitle}
              onChange={(e) => setNewTitle(e.target.value)}
              className="rounded-lg border border-gray-300 px-3 py-2 text-sm"
            />
            <textarea
              placeholder="Snippet content…"
              value={newContent}
              onChange={(e) => setNewContent(e.target.value)}
              rows={3}
              className="resize-y rounded-lg border border-gray-300 px-3 py-2 text-sm"
            />
            <button
              type="submit"
              className="rounded-lg border border-gray-300 bg-gray-50 px-3 py-2 text-sm hover:bg-gray-100"
            >
              + Add snippet
            </button>
          </form>

          {/* Snippet list */}
          <ul className="grid list-none gap-2 p-0 m-0">
            {collection.snippets.map((s) => (
              <SnippetRow
                key={s.id}
                s={s}
                collectionId={collection.id}
                onInsert={onInsert}
                onEditSnippet={onEditSnippet}
                onDeleteSnippet={onDeleteSnippet}
              />
            ))}
          </ul>
        </div>
      )}
    </details>
  );
};

export default CollectionBlock;
