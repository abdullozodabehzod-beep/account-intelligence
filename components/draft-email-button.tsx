"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Loader2, Sparkles } from "lucide-react";

interface Props {
  accountName: string;
  score: number;
  signals: { type: string; description: string; scoreImpact: number }[];
  recommendedAction: string;
}

export function DraftEmailButton({
  accountName,
  score,
  signals,
  recommendedAction,
}: Props) {
  const [loading, setLoading] = useState(false);
  const [draft, setDraft] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  async function generate() {
    setLoading(true);
    setError(null);
    setDraft(null);

    try {
      const res = await fetch("/api/draft-email", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ accountName, score, signals, recommendedAction }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error ?? "Не удалось сгенерировать письмо");
      }

      setDraft(data.draft);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Неизвестная ошибка");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="space-y-3">
      <Button onClick={generate} disabled={loading}>
        {loading ? (
          <>
            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            Генерирую…
          </>
        ) : (
          <>
            <Sparkles className="mr-2 h-4 w-4" />
            Сгенерировать черновик письма
          </>
        )}
      </Button>

      {error && (
        <p className="text-sm text-red-600">{error}</p>
      )}

      {draft && (
        <div className="rounded-md border bg-muted/30 p-4">
          <p className="whitespace-pre-wrap text-sm">{draft}</p>
          <Button
            variant="outline"
            size="sm"
            className="mt-3"
            onClick={() => navigator.clipboard.writeText(draft)}
          >
            Скопировать
          </Button>
        </div>
      )}
    </div>
  );
}