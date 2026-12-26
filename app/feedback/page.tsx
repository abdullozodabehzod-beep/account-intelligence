// app/feedback/page.tsx
import { FeedbackForm } from "@/components/feedback-form";

export default function FeedbackPage() {
  return (
    <main className="mx-auto max-w-2xl p-8">
      <h1 className="mb-2 text-2xl font-bold">Валидация с продавцами</h1>
      <p className="mb-6 text-muted-foreground">
        Покажите дашборд и страницу аккаунта. Затем задайте вопросы ниже.
      </p>
      <FeedbackForm />
    </main>
  );
}