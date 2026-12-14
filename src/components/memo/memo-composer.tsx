"use client";

import { useState } from "react";
import { Pin } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

type MemoComposerProps = {
  onSubmit: (content: string) => boolean;
};

export function MemoComposer({ onSubmit }: MemoComposerProps) {
  const [draft, setDraft] = useState("");
  const [error, setError] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const ok = onSubmit(draft);
    if (ok) {
      setDraft("");
      setError(false);
    } else {
      setError(true);
    }
  }

  return (
    <Card className="mx-auto w-full max-w-2xl border-border/80 bg-card/95 shadow-md backdrop-blur-sm">
      <form onSubmit={handleSubmit}>
        <CardHeader className="border-b border-border/60">
          <CardTitle className="text-lg">메모 작성</CardTitle>
          <CardDescription>
            내용을 입력하고 붙이면 보드에 착! 하고 랜덤 색 포스트잇이 붙어요.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-2 pt-4">
          <Label htmlFor="memo-draft">내용</Label>
          <Textarea
            id="memo-draft"
            value={draft}
            onChange={(e) => {
              setDraft(e.target.value);
              if (error && e.target.value.trim()) setError(false);
            }}
            placeholder="할 일, 아이디어, 잊지 말아야 할 것…"
            rows={4}
            aria-invalid={error}
            className="min-h-24 resize-y bg-background"
          />
          {error && (
            <p className="text-sm text-destructive" role="alert">
              메모 내용을 입력해 주세요.
            </p>
          )}
        </CardContent>
        <CardFooter className="justify-end gap-2 border-t border-border/60 bg-muted/30">
          <Button
            type="button"
            variant="outline"
            onClick={() => {
              setDraft("");
              setError(false);
            }}
            disabled={!draft}
          >
            지우기
          </Button>
          <Button type="submit" className="gap-1.5">
            <Pin className="size-4" />
            포스트잇 붙이기
          </Button>
        </CardFooter>
      </form>
    </Card>
  );
}