// app/accounts/[id]/page.tsx
import { notFound } from "next/navigation";
import Link from "next/link";
import { mockAccounts } from "@/lib/mock-accounts";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { DraftEmailButton } from "@/components/draft-email-button";

// Разрешаем блокировку маршрута, т.к. читаем params
export const instant = false;

export default async function AccountPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const account = mockAccounts.find((a) => a.id === id);

  if (!account) notFound();

  return (
    <main className="p-8 space-y-6">
      <Link href="/" className="text-sm text-muted-foreground hover:underline">
        ← Назад к списку
      </Link>

      <div className="flex items-center gap-4">
        <h1 className="text-2xl font-bold">{account.name}</h1>
        <Badge>{account.priority}</Badge>
        <span className="text-lg font-semibold">Score: {account.score}</span>
      </div>

      <Card>
        <CardHeader><CardTitle>Что изменилось</CardTitle></CardHeader>
        <CardContent className="space-y-3">
          {account.signals.map((signal) => (
            <div key={signal.id} className="flex justify-between border-b pb-2 last:border-0">
              <div>
                <div className="font-medium">{signal.description}</div>
                <div className="text-sm text-muted-foreground">{signal.date}</div>
              </div>
              <div className="font-semibold text-green-600">+{signal.scoreImpact}</div>
            </div>
          ))}
        </CardContent>
      </Card>

      <Card>
        <CardHeader><CardTitle>Почему такой скоринг</CardTitle></CardHeader>
        <CardContent>
          <div className="grid grid-cols-3 gap-4">
            <div>
              <div className="text-sm text-muted-foreground">ICP Match</div>
              <div className="text-xl font-bold">{account.scoreBreakdown.icpMatch}</div>
            </div>
            <div>
              <div className="text-sm text-muted-foreground">Activity</div>
              <div className="text-xl font-bold">{account.scoreBreakdown.activity}</div>
            </div>
            <div>
              <div className="text-sm text-muted-foreground">Freshness</div>
              <div className="text-xl font-bold">{account.scoreBreakdown.freshness}</div>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader><CardTitle>Черновик письма (AI)</CardTitle></CardHeader>
        <CardContent>
          <DraftEmailButton
            accountName={account.name}
            score={account.score}
            signals={account.signals.map((s) => ({
              type: s.type,
              description: s.description,
              scoreImpact: s.scoreImpact,
            }))}
            recommendedAction={account.recommendedAction}
          />
        </CardContent>
      </Card>
    </main>
  );
}