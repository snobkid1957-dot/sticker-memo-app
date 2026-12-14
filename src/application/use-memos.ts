"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import {
  colorForCategory,
  createMemo,
  type Memo,
  type MemoCategory,
} from "@/domain/entities/memo";
import { memoRepository } from "@/infrastructure/persistence/local-memo-repository";

export function useMemos() {
  const [memos, setMemos] = useState<Memo[]>([]);
  const [ready, setReady] = useState(false);
  const [stickingId, setStickingId] = useState<string | null>(null);
  const stickTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const memosRef = useRef(memos);
  memosRef.current = memos;

  useEffect(() => {
    setMemos(
      memoRepository.load().map((memo) => ({
        ...memo,
        color: colorForCategory(memo.category),
      }))
    );
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    memoRepository.save(memos);
  }, [memos, ready]);

  useEffect(() => {
    function flush() {
      memoRepository.save(memosRef.current);
    }
    window.addEventListener("pagehide", flush);
    return () => window.removeEventListener("pagehide", flush);
  }, []);

  const addMemo = useCallback((content: string, category: MemoCategory = "기타") => {
    const trimmed = content.trim();
    if (!trimmed) return false;

    const memo = createMemo({
      content: trimmed,
      category,
      color: colorForCategory(category),
    });

    setMemos((prev) => [memo, ...prev]);
    setStickingId(memo.id);
    if (stickTimer.current) clearTimeout(stickTimer.current);
    stickTimer.current = setTimeout(() => setStickingId(null), 520);

    return true;
  }, []);

  const updateMemo = useCallback((id: string, patch: Partial<Memo>) => {
    setMemos((prev) =>
      prev.map((m) =>
        m.id === id
          ? {
              ...m,
              ...patch,
              color: patch.category
                ? colorForCategory(patch.category)
                : (patch.color ?? m.color),
              updatedAt: Date.now(),
            }
          : m
      )
    );
  }, []);

  const deleteMemo = useCallback((id: string) => {
    setMemos((prev) => prev.filter((m) => m.id !== id));
  }, []);

  const reorderMemos = useCallback((orderedVisibleIds: string[]) => {
    setMemos((prev) => {
      const byId = new Map(prev.map((memo) => [memo.id, memo]));
      const queue = orderedVisibleIds
        .map((id) => byId.get(id))
        .filter((memo): memo is Memo => memo !== undefined);
      const visible = new Set(queue.map((memo) => memo.id));
      let index = 0;
      return prev.map((memo) => {
        if (!visible.has(memo.id)) return memo;
        const next = queue[index];
        index += 1;
        return next ?? memo;
      });
    });
  }, []);

  return {
    memos,
    ready,
    stickingId,
    addMemo,
    updateMemo,
    deleteMemo,
    reorderMemos,
  };
}