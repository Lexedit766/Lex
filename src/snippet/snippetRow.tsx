import { FC, useState } from "react";
import { PencilIcon, TrashIcon } from "@heroicons/react/24/solid";
import { Id, Snippet } from "@/snippet/snippet.tsx";

interface Props {
  s: Snippet;
  collectionId: Id;
  onInsert: (s: Snippet) => void;
  onEditSnippet: (
    collectionId: Id,
    snippetId: Id,
    patch: Partial<Pick<Snippet, "title" | "content">>,
  ) => void;
  onDeleteSnippet: (collectionId: Id, snippetId: Id) => void;
}

const SnippetRow: FC<Props> = ({
  s,
  collectionId,
  onInsert,
  onEditSnippet,
  onDeleteSnippet,
}) => {
  const [editing, setEditing] = useState(false);
  const [titleDraft, setTitleDraft] = useState(s.title);
  const [contentDraft, setContentDraft] = useState(s.content);

  return (
    <li>
      <div
        draggable
        onDragStart={(e) => {
          e.dataTransfer.setData(
            "application/x-lexical-snippet",
            JSON.stringify(s),
          );
          e.dataTransfer.effectAllowed = "copy";
        }}
        className="grid gap-2 rounded-lg border border-gray-300 bg-white p-3"
      >
        {!editing ? (
          <>
            <div className="flex items-center justify-between gap-2">
              <button
                onClick={(ev) => {
                  ev.stopPropagation();
                  onInsert(s);
                }}
                className="truncate font-medium text-left hover:underline cursor-pointer"
              >
                {s.title}
              </button>
              <div className="flex gap-1">
                <button
                  onClick={() => {
                    setTitleDraft(s.title);
                    setContentDraft(s.content);
                    setEditing(true);
                  }}
                  title="Edit snippet"
                  className="p-1 rounded-md hover:bg-blue-50"
                >
                  <PencilIcon className="h-4 w-4 text-blue-500" />
                </button>
                <button
                  onClick={() => onDeleteSnippet(collectionId, s.id)}
                  title="Delete snippet"
                  className="p-1 rounded-md hover:bg-red-50"
                >
                  <TrashIcon className="h-4 w-4 text-red-500" />
                </button>
              </div>
            </div>
            <div className="text-xs text-gray-500 whitespace-pre-wrap">
              {s.content.slice(0, 160)}
              {s.content.length > 160 ? "…" : ""}
            </div>
          </>
        ) : (
          <>
            <input
              autoFocus
              value={titleDraft}
              onChange={(e) => setTitleDraft(e.target.value)}
              className="rounded-md border border-gray-300 px-2 py-1 text-sm"
            />
            <textarea
              value={contentDraft}
              onChange={(e) => setContentDraft(e.target.value)}
              rows={4}
              className="resize-y rounded-md border border-gray-300 px-2 py-1 text-sm"
            />
            <div className="flex justify-end gap-2">
              <button
                onClick={() => setEditing(false)}
                className="rounded-md border border-gray-300 bg-white px-3 py-1 text-sm hover:bg-gray-50"
              >
                Cancel
              </button>
              <button
                onClick={() => {
                  onEditSnippet(collectionId, s.id, {
                    title: titleDraft.trim() || "Untitled",
                    content: contentDraft,
                  });
                  setEditing(false);
                }}
                className="rounded-md border border-blue-500 text-blue-500 px-3 py-1 text-sm hover:bg-blue-50"
              >
                Save
              </button>
            </div>
          </>
        )}
      </div>
    </li>
  );
};

export default SnippetRow;
