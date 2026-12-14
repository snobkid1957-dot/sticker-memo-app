"use client";

import { LayoutGrid, StickyNote } from "lucide-react";
import { useMemos } from "@/application/use-memos";
import { MemoComposer } from "@/components/memo/memo-composer";
import { MemoPostItCard } from "@/components/memo/memo-post-it-card";

export function MemoBoard() {
  const { memos, ready, stickingId, addMemo, updateMemo, deleteMemo } =
    useMemos();

  return (
    <div className="flex min-h-screen flex-col bg-muted/30">
      <header className="border-b border-border/80 bg-card px-4 py-5 sm:px-6">
        <div className="mx-auto flex max-w-6xl items-center gap-3">
          <div className="flex size-10 items-center justify-center rounded-xl bg-amber-100 text-amber-700 ring-1 ring-amber-200/80">
            <StickyNote className="size-5" aria-hidden />
          </div>
          <div>
            <h1 className="text-xl font-semibold tracking-tight">스티커 메모</h1>
            <p className="text-sm text-muted-foreground">
              붙일 때마다 색이 랜덤으로 정해지는 포스트잇 카드예요.
            </p>
          </div>
        </div>
      </header>

      <main className="mx-auto flex w-full max-w-6xl flex-1 flex-col gap-8 px-4 py-8 sm:px-6">
        <MemoComposer onSubmit={addMemo} />

        <section aria-labelledby="memo-wall-title">
          <div className="mb-4 flex items-center gap-2 text-muted-foreground">
            <LayoutGrid className="size-4" aria-hidden />
            <h2 id="memo-wall-title" className="text-sm font-medium">
              내 보드{" "}
              <span className="text-foreground/80">
                ({ready ? memos.length : "…"})
              </span>
            </h2>
          </div>

          <div className="memo-board rounded-2xl border border-black/10 p-5 shadow-inner sm:p-8">
            {!ready && (
              <p className="py-16 text-center text-sm text-muted-foreground">
                불러오는 중…
              </p>
            )}
            {ready && memos.length === 0 && (
              <p className="py-16 text-center text-sm text-muted-foreground">
                아직 붙인 포스트잇이 없어요. 위에서 첫 메모를 작성해 보세요.
              </p>
            )}
            {ready && memos.length > 0 && (
              <ul className="grid list-none gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {memos.map((memo) => (
                  <li key={memo.id} className="min-h-0">
                    <MemoPostItCard
                      memo={memo}
                      stick={memo.id === stickingId}
                      onUpdate={(patch) => updateMemo(memo.id, patch)}
                      onDelete={() => deleteMemo(memo.id)}
                    />
                  </li>
                ))}
              </ul>
            )}
          </div>
        </section>
      </main>
    </div>
  );
}