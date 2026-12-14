"use client";

import { useEffect, useState, type CSSProperties } from "react";
import { GripVertical, Pencil, Trash2 } from "lucide-react";
import type { DraggableProvidedDragHandleProps } from "@hello-pangea/dnd";
import { cn } from "@/lib/utils";
import type { Memo, MemoColor } from "@/domain/entities/memo";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";

const colorClass: Record<MemoColor, string> = {
  yellow: "memo-sticker-yellow",
  pink: "memo-sticker-pink",
  blue: "memo-sticker-blue",
  green: "memo-sticker-green",
  purple: "memo-sticker-purple",
};

const REMOVE_ANIMATION_MS = 360;

type MemoPostItCardProps = {
  memo: Memo;
  stick?: boolean;
  dragHandleProps?: DraggableProvidedDragHandleProps | null;
  onUpdate: (patch: Partial<Memo>) => void;
  onDelete: () => void;
};

function formatDate(ts: number) {
  return new Intl.DateTimeFormat("ko-KR", {
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  }).format(ts);
}

export function MemoPostItCard({
  memo,
  stick = false,
  dragHandleProps,
  onUpdate,
  onDelete,
}: MemoPostItCardProps) {
  const [editing, setEditing] = useState(false);
  const [editText, setEditText] = useState(memo.content);
  const [removing, setRemoving] = useState(false);

  useEffect(() => {
    if (!editing) {
      setEditText(memo.content);
    }
  }, [memo.content, memo.id, editing]);

  function startDelete() {
    if (removing) return;
    setRemoving(true);
    window.setTimeout(() => onDelete(), REMOVE_ANIMATION_MS);
  }

  function startEdit() {
    setEditText(memo.content);
    setEditing(true);
  }

  function saveEdit() {
    const trimmed = editText.trim();
    if (!trimmed) {
      startDelete();
      return;
    }
    onUpdate({ content: trimmed });
    setEditing(false);
  }

  return (
    <article
      className={cn(
        "memo-postit group relative flex h-full w-full min-h-[9.75rem] flex-col",
        colorClass[memo.color],
        stick && "memo-stick-on",
        removing && "memo-fade-out"
      )}
      style={
        {
          "--memo-rotation": `${memo.rotation}deg`,
        } as CSSProperties
      }
    >
      <span className="memo-postit-tape pointer-events-none" aria-hidden />
      <span className="memo-postit-fold pointer-events-none" aria-hidden />
      <span className="memo-postit-shadow pointer-events-none" aria-hidden />

      <header
        className={cn(
          "memo-postit-header flex items-center gap-1 px-2.5 pt-4 pb-0.5",
          dragHandleProps && "cursor-grab touch-none active:cursor-grabbing"
        )}
        {...(dragHandleProps ?? {})}
      >
        {dragHandleProps && (
          <GripVertical
            className="size-3.5 shrink-0 text-black/30"
            aria-hidden
          />
        )}
        <span className="rounded-full bg-black/10 px-2 py-0.5 text-[0.7rem] font-semibold text-black/70">
          {memo.category ?? "기타"}
        </span>
      </header>

      <div className="memo-postit-body relative z-[1] mx-1.5 mb-1 flex min-h-[3.5rem] flex-1 flex-col px-1.5 pb-1">
        {editing ? (
          <div className="flex flex-1 flex-col">
            <Textarea
              value={editText}
              onChange={(e) => setEditText(e.target.value)}
              className="min-h-20 flex-1 resize-none border-black/12 bg-white/35 text-black/88 shadow-inner"
              autoFocus
            />
            <div className="mt-2 flex justify-end gap-1.5">
              <Button
                type="button"
                variant="outline"
                size="xs"
                className="border-black/15 bg-white/50"
                onClick={() => setEditing(false)}
                disabled={removing}
              >
                취소
              </Button>
              <Button
                type="button"
                size="xs"
                onClick={saveEdit}
                disabled={removing}
              >
                저장
              </Button>
            </div>
          </div>
        ) : (
          <p className="relative z-[1] w-full flex-1 break-words whitespace-pre-wrap pt-0.5 text-[0.85rem] leading-[1.45rem] text-black/82">
            {memo.content}
          </p>
        )}
      </div>

      <footer className="flex flex-col gap-2 px-2 pb-2.5">
        <div className="flex flex-wrap justify-end gap-1.5">
          <Button
            type="button"
            variant="outline"
            size="xs"
            className="memo-postit-btn-edit border-black/12 shadow-sm"
            onClick={startEdit}
            disabled={removing || editing}
          >
            <Pencil className="size-3" />
            편집
          </Button>
          <Button
            type="button"
            variant="orange"
            size="xs"
            className="shadow-sm"
            onClick={startDelete}
            disabled={removing}
          >
            <Trash2 className="size-3" />
            삭제
          </Button>
        </div>
        <time
          className="text-[0.68rem] text-black/38"
          dateTime={new Date(memo.updatedAt).toISOString()}
        >
          {formatDate(memo.updatedAt)}
        </time>
      </footer>
    </article>
  );
}