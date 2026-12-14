import type { Memo } from "@/domain/entities/memo";

export interface MemoRepository {
  load(): Memo[];
  save(memos: Memo[]): void;
}