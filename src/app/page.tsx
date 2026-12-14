"use client";

import { useMemo, useState } from "react";
import { StickyNote } from "lucide-react";
import { useMemos } from "@/application/use-memos";
import { MemoDraggableList } from "@/components/memo/memo-draggable-list";
import {
  MEMO_CATEGORIES,
  type MemoCategory,
  type MemoCategoryFilter,
} from "@/domain/entities/memo";
import { ThemeToggle } from "@/components/theme/theme-toggle";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const categoryButtonClass: Record<MemoCategory | "전체", string> = {
  "할 일": "memo-cat-btn memo-cat-todo",
  아이디어: "memo-cat-btn memo-cat-idea",
  기타: "memo-cat-btn memo-cat-etc",
  전체: "memo-cat-btn memo-cat-all",
};

export default function Home() {
  const [text, setText] = useState("");
  const [category, setCategory] = useState<MemoCategory>("할 일");
  const [filter, setFilter] = useState<MemoCategoryFilter>("전체");
  const {
    memos,
    ready,
    stickingId,
    addMemo,
    updateMemo,
    deleteMemo,
    reorderMemos,
  } = useMemos();

  const visibleMemos = useMemo(
    () =>
      filter === "전체" ? memos : memos.filter((memo) => memo.category === filter),
    [filter, memos]
  );

  function handleAdd() {
    if (addMemo(text, category)) {
      setText("");
    }
  }

  return (
    <div className="flex min-h-screen flex-col bg-muted/30">
      <header className="border-b border-border/80 bg-card px-4 py-5 sm:px-6">
        <div className="mx-auto flex w-full max-w-6xl items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="flex size-10 items-center justify-center rounded-xl bg-amber-100 text-amber-700 ring-1 ring-amber-200/80 dark:bg-amber-950 dark:text-amber-300 dark:ring-amber-800">
              <StickyNote className="size-5" aria-hidden />
            </div>
            <div>
              <h1 className="text-xl font-semibold tracking-tight">스티커 메모</h1>
              <p className="text-sm text-muted-foreground">
                할 일은 노랑, 아이디어는 분홍, 기타는 초록 메모지에 붙어요.
              </p>
            </div>
          </div>
          <ThemeToggle />
        </div>
      </header>

      <main className="mx-auto flex w-full max-w-6xl flex-1 flex-col gap-6 px-4 py-6 sm:px-6">
        <form
          className="flex flex-col gap-3 rounded-xl border border-border bg-card p-4 shadow-sm"
          onSubmit={(e) => {
            e.preventDefault();
            handleAdd();
          }}
        >
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <label htmlFor="memo-input" className="sr-only">
              메모 내용
            </label>
            <Input
              id="memo-input"
              type="text"
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder="메모를 입력하세요"
              className="h-10 flex-1 border-input bg-background shadow-xs md:text-sm"
              autoComplete="off"
            />
            <Button
              type="submit"
              variant="green"
              size="lg"
              className="h-10 shrink-0 px-8 font-semibold"
            >
              추가
            </Button>
          </div>
          <div className="flex flex-wrap items-center gap-2" role="group" aria-label="카테고리">
            {MEMO_CATEGORIES.map((item) => (
              <Button
                key={item}
                type="button"
                variant="outline"
                size="sm"
                aria-pressed={category === item}
                className={categoryButtonClass[item]}
                onClick={() => setCategory(item)}
              >
                {item}
              </Button>
            ))}
          </div>
        </form>

        <section aria-label="스티커 메모 목록" className="flex flex-col gap-3">
          <div className="flex flex-wrap justify-end gap-2" role="group" aria-label="카테고리 필터">
            {(["전체", ...MEMO_CATEGORIES] as const).map((item) => (
              <Button
                key={item}
                type="button"
                variant="outline"
                size="sm"
                aria-pressed={filter === item}
                className={categoryButtonClass[item]}
                onClick={() => setFilter(item)}
              >
                {item}
              </Button>
            ))}
          </div>
          <div className="memo-board rounded-2xl border border-black/10 p-3 shadow-inner sm:p-4">
            {!ready && (
              <p className="py-12 text-center text-sm text-muted-foreground">
                불러오는 중…
              </p>
            )}
            {ready && memos.length === 0 && (
              <p className="py-12 text-center text-sm text-muted-foreground">
                아직 스티커가 없어요. 위에서 메모를 입력해 보세요.
              </p>
            )}
            {ready && memos.length > 0 && visibleMemos.length === 0 && (
              <p className="py-12 text-center text-sm text-muted-foreground">
                이 카테고리의 메모가 없어요.
              </p>
            )}
            {ready && visibleMemos.length > 0 && (
              <MemoDraggableList
                memos={visibleMemos}
                stickingId={stickingId}
                onReorder={reorderMemos}
                onUpdate={updateMemo}
                onDelete={deleteMemo}
              />
            )}
          </div>
        </section>
      </main>
    </div>
  );
}