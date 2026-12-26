// app/api/draft-email/route.ts
import { NextResponse } from "next/server";

interface Signal {
  type: string;
  description: string;
  scoreImpact: number;
}

interface DraftRequest {
  accountName: string;
  score: number;
  signals: Signal[];
  recommendedAction: string;
}

export async function POST(req: Request) {
  try {
    const body: DraftRequest = await req.json();

    const apiKey = process.env.OPENROUTER_API_KEY;
    if (!apiKey) {
      return NextResponse.json(
        { error: "OPENROUTER_API_KEY is not configured" },
        { status: 500 }
      );
    }

    const systemPrompt = `Ты — senior B2B sales development representative. 
Твоя задача — написать короткое персонализированное письмо (3–5 предложений) на основе сигналов аккаунта.
Не придумывай факты, которых нет в сигналах. Не меняй оценку скоринга.
Пиши на русском языке, если не указано иное.
Тон: профессиональный, но человечный. Без воды и общих фраз.`;

    const userPrompt = `
Аккаунт: ${body.accountName}
Скоринг: ${body.score}
Рекомендуемое действие: ${body.recommendedAction}

Сигналы (что изменилось):
${body.signals
  .map((s) => `- [${s.type}] ${s.description} (вклад в скоринг: +${s.scoreImpact})`)
  .join("\n")}

Напиши черновик письма, которое логично отправлять при таком наборе сигналов.
`;

    const response = await fetch("https://openrouter.ai/api/v1/chat/completions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
        "HTTP-Referer": process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
        "X-Title": "Account Intelligence",
      },
      body: JSON.stringify({
        model: process.env.OPENROUTER_MODEL ?? "openrouter/free",
        messages: [
          { role: "system", content: systemPrompt },
          { role: "user", content: userPrompt },
        ],
        temperature: 0.4,
        max_tokens: 2000, // ← Увеличили лимит (Шаг 2)
        reasoning: { effort: "none" }, // ← Запрещаем модели "думать" (Шаг 1)
      }),
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error("OpenRouter error:", errorText);
      return NextResponse.json(
        { error: "OpenRouter request failed" },
        { status: 502 }
      );
    }

    const data = await response.json();
    const message = data.choices?.[0]?.message;
    
    // ← Шаг 3: Проверяем и content, и reasoning
    const draft = (message?.content ?? message?.reasoning ?? "").trim();

    if (!draft) {
      console.error("OpenRouter returned empty draft. Full response:", JSON.stringify(data, null, 2));
      return NextResponse.json(
        { error: "Модель вернула пустой ответ. Попробуйте еще раз или смените модель." },
        { status: 502 }
      );
    }

    return NextResponse.json({ draft });
  } catch (err) {
    console.error("Draft generation error:", err);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}