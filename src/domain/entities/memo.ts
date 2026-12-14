export const MEMO_COLORS = [
  "yellow",
  "pink",
  "blue",
  "green",
  "purple",
] as const;

export type MemoColor = (typeof MEMO_COLORS)[number];

export const MEMO_CATEGORIES = ["할 일", "아이디어", "기타"] as const;

export type MemoCategory = (typeof MEMO_CATEGORIES)[number];

export type MemoCategoryFilter = MemoCategory | "전체";

export function isMemoCategory(value: unknown): value is MemoCategory {
  return (
    value === "할 일" || value === "아이디어" || value === "기타"
  );
}

export interface Memo {
  id: string;
  content: string;
  category: MemoCategory;
  color: MemoColor;
  rotation: number;
  x: number;
  y: number;
  width: number;
  height: number;
  zIndex: number;
  createdAt: number;
  updatedAt: number;
}

function randomRotation(): number {
  return Math.round((Math.random() * 3.6 - 1.8) * 10) / 10;
}

export const MEMO_ADD_COLORS = ["yellow", "pink", "green"] as const;

const CATEGORY_COLOR: Record<MemoCategory, MemoColor> = {
  "할 일": "yellow",
  아이디어: "pink",
  기타: "green",
};

export function colorForCategory(category: MemoCategory): MemoColor {
  return CATEGORY_COLOR[category];
}

export function randomMemoColor(): MemoColor {
  const index = Math.floor(Math.random() * MEMO_COLORS.length);
  return MEMO_COLORS[index] ?? "yellow";
}

/** 새 메모 추가 시 사용 (노랑·분홍·초록) */
export function randomAddMemoColor(): MemoColor {
  const index = Math.floor(Math.random() * MEMO_ADD_COLORS.length);
  return MEMO_ADD_COLORS[index] ?? "yellow";
}

export function createMemo(
  partial?: Partial<Omit<Memo, "id" | "createdAt" | "updatedAt">> & {
    id?: string;
  }
): Memo {
  const now = Date.now();
  return {
    id: partial?.id ?? crypto.randomUUID(),
    content: partial?.content ?? "",
    category: partial?.category ?? "기타",
    color: partial?.color ?? "yellow",
    rotation: partial?.rotation ?? randomRotation(),
    x: partial?.x ?? 80,
    y: partial?.y ?? 80,
    width: partial?.width ?? 220,
    height: partial?.height ?? 200,
    zIndex: partial?.zIndex ?? 1,
    createdAt: now,
    updatedAt: now,
  };
}