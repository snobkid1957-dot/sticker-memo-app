import {
  isMemoCategory,
  type Memo,
  type MemoColor,
} from "@/domain/entities/memo";
import type { MemoRepository } from "@/domain/repositories/memo-repository";

const STORAGE_KEY = "sticker-memos-v1";

function isMemoColor(value: unknown): boolean {
  return (
    value === "yellow" ||
    value === "pink" ||
    value === "blue" ||
    value === "green" ||
    value === "purple"
  );
}

function parseMemo(raw: unknown): Memo | null {
  if (!raw || typeof raw !== "object") return null;
  const m = raw as Record<string, unknown>;
  if (typeof m.id !== "string") return null;
  if (typeof m.content !== "string") return null;
  if (!isMemoColor(m.color)) return null;
  const category = isMemoCategory(m.category) ? m.category : "기타";
  if (typeof m.x !== "number" || typeof m.y !== "number") return null;
  if (typeof m.width !== "number" || typeof m.height !== "number") return null;
  if (typeof m.zIndex !== "number") return null;
  const rotation = typeof m.rotation === "number" ? m.rotation : 0;
  if (typeof m.createdAt !== "number" || typeof m.updatedAt !== "number") {
    return null;
  }
  return {
    id: m.id,
    content: m.content,
    category,
    color: m.color as MemoColor,
    x: m.x,
    y: m.y,
    width: m.width,
    height: m.height,
    zIndex: m.zIndex,
    rotation,
    createdAt: m.createdAt,
    updatedAt: m.updatedAt,
  };
}

export class LocalMemoRepository implements MemoRepository {
  load(): Memo[] {
    if (typeof window === "undefined") return [];
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return [];
      const parsed: unknown = JSON.parse(raw);
      if (!Array.isArray(parsed)) return [];
      return parsed
        .map(parseMemo)
        .filter((memo): memo is Memo => memo !== null);
    } catch {
      return [];
    }
  }

  save(memos: Memo[]): void {
    if (typeof window === "undefined") return;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(memos));
  }
}

export const memoRepository = new LocalMemoRepository();