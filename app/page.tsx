// app/page.tsx
import { mockAccounts } from "@/lib/mock-accounts";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { AccountsTable } from "@/components/accounts-table";

export default function DashboardPage() {
  const high = mockAccounts.filter((a) => a.priority === "HIGH").length;
  const medium = mockAccounts.filter((a) => a.priority === "MEDIUM").length;
  const low = mockAccounts.filter((a) => a.priority === "LOW").length;

  return (
    <main className="p-8 space-y-6">
      <h1 className="text-2xl font-bold">Account Intelligence</h1>

      <div className="grid grid-cols-4 gap-4">
        <Card><CardHeader><CardTitle>Всего</CardTitle></CardHeader><CardContent>{mockAccounts.length}</CardContent></Card>
        <Card><CardHeader><CardTitle>HIGH</CardTitle></CardHeader><CardContent>{high}</CardContent></Card>
        <Card><CardHeader><CardTitle>MEDIUM</CardTitle></CardHeader><CardContent>{medium}</CardContent></Card>
        <Card><CardHeader><CardTitle>LOW</CardTitle></CardHeader><CardContent>{low}</CardContent></Card>
      </div>

      <AccountsTable />
    </main>
  );
}