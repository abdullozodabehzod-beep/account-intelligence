import { scoredAccounts } from "@/lib/scoring";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { AccountsTable } from "@/components/accounts-table";

export default function DashboardPage() {
  const high = scoredAccounts.filter((a) => a.priority === "HIGH").length;
  const medium = scoredAccounts.filter((a) => a.priority === "MEDIUM").length;
  const low = scoredAccounts.filter((a) => a.priority === "LOW").length;

  return (
    <main className="p-8 space-y-6">
      <h1 className="text-2xl font-bold">Account Intelligence</h1>

      <div className="grid grid-cols-4 gap-4">
        <Card>
          <CardHeader><CardTitle>Всего</CardTitle></CardHeader>
          <CardContent>{scoredAccounts.length}</CardContent>
        </Card>
        <Card>
          <CardHeader><CardTitle>HIGH</CardTitle></CardHeader>
          <CardContent>{high}</CardContent>
        </Card>
        <Card>
          <CardHeader><CardTitle>MEDIUM</CardTitle></CardHeader>
          <CardContent>{medium}</CardContent>
        </Card>
        <Card>
          <CardHeader><CardTitle>LOW</CardTitle></CardHeader>
          <CardContent>{low}</CardContent>
        </Card>
      </div>

      <AccountsTable />
    </main>
  );
}