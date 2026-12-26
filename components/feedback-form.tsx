"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";

const QUESTIONS = [
  "Вы бы пользовались таким списком аккаунтов в ежедневной работе?",
  "Что бы вы добавили в первую очередь?",
  "Какая информация об аккаунте вам критически не хватает?",
  "Черновик письма выглядит полезным или требует правок?",
  "Сколько времени вы сейчас тратите на приоритизацию аккаунтов?",
];

export function FeedbackForm() {
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [submitted, setSubmitted] = useState(false);

  function update(index: number, value: string) {
    setAnswers((prev) => ({ ...prev, [index]: value }));
  }

  function submit() {
    console.log("FEEDBACK:", answers);
    // Здесь можно отправить на /api/feedback или сохранить в localStorage
    localStorage.setItem("feedback", JSON.stringify(answers));
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div className="rounded-md border bg-green-50 p-4 text-green-800">
        Спасибо! Ответы сохранены локально (проверь консоль / localStorage).
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {QUESTIONS.map((q, i) => (
        <div key={i}>
          <label className="mb-2 block font-medium">{q}</label>
          <textarea
            className="w-full rounded-md border p-2 text-sm"
            rows={3}
            value={answers[i] ?? ""}
            onChange={(e) => update(i, e.target.value)}
          />
        </div>
      ))}
      <Button onClick={submit}>Сохранить ответы</Button>
    </div>
  );
}