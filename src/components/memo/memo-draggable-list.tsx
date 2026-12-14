"use client";

import {
  DragDropContext,
  Draggable,
  Droppable,
  type DropResult,
} from "@hello-pangea/dnd";
import { cn } from "@/lib/utils";
import type { Memo } from "@/domain/entities/memo";
import { MemoPostItCard } from "@/components/memo/memo-post-it-card";

type MemoDraggableListProps = {
  memos: Memo[];
  stickingId: string | null;
  onReorder: (orderedIds: string[]) => void;
  onUpdate: (id: string, patch: Partial<Memo>) => void;
  onDelete: (id: string) => void;
};

export function MemoDraggableList({
  memos,
  stickingId,
  onReorder,
  onUpdate,
  onDelete,
}: MemoDraggableListProps) {
  function handleDragEnd(result: DropResult) {
    const { destination, source } = result;
    if (!destination) return;
    if (destination.droppableId !== source.droppableId) return;
    if (destination.index === source.index) return;
    const next = [...memos];
    const [moved] = next.splice(source.index, 1);
    if (!moved) return;
    next.splice(destination.index, 0, moved);
    onReorder(next.map((memo) => memo.id));
  }

  return (
    <DragDropContext onDragEnd={handleDragEnd}>
      <Droppable droppableId="memo-board">
        {(droppableProvided) => (
          <ul
            ref={droppableProvided.innerRef}
            {...droppableProvided.droppableProps}
            className="memo-grid list-none"
          >
            {memos.map((memo, index) => (
              <Draggable key={memo.id} draggableId={memo.id} index={index}>
                {(draggableProvided, snapshot) => (
                  <li
                    ref={draggableProvided.innerRef}
                    {...draggableProvided.draggableProps}
                    className={cn(
                      "pt-1",
                      snapshot.isDragging && "memo-dnd-item-dragging"
                    )}
                    style={draggableProvided.draggableProps.style}
                  >
                    <MemoPostItCard
                      memo={memo}
                      stick={memo.id === stickingId}
                      dragHandleProps={draggableProvided.dragHandleProps}
                      onUpdate={(patch) => onUpdate(memo.id, patch)}
                      onDelete={() => onDelete(memo.id)}
                    />
                  </li>
                )}
              </Draggable>
            ))}
            {droppableProvided.placeholder}
          </ul>
        )}
      </Droppable>
    </DragDropContext>
  );
}