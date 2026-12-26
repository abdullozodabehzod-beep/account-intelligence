"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { mockAccounts } from "@/lib/mock-accounts";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";

type SortKey = "name" | "score" | "scoreChange";
type SortDir = "asc" | "desc";

export function AccountsTable() {
  const router = useRouter();
  const [sortKey, setSortKey] = useState<SortKey>("score");
  const [sortDir, setSortDir] = useState<SortDir>("desc");

  function toggleSort(key: SortKey) {
    if (key === sortKey) {
      setSortDir(sortDir === "asc" ? "desc" : "asc");
    } else {
      setSortKey(key);
      setSortDir("desc");
    }
  }

  const sorted = [...mockAccounts].sort((a, b) => {
    const av = a[sortKey];
    const bv = b[sortKey];

    if (typeof av === "string" && typeof bv === "string") {
      return sortDir === "asc"
        ? av.localeCompare(bv)
        : bv.localeCompare(av);
    }

    return sortDir === "asc"
      ? (av as number) - (bv as number)
      : (bv as number) - (av as number);
  });

  const arrow = (key: SortKey) =>
    sortKey === key ? (sortDir === "asc" ? " ↑" : " ↓") : "";

  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead
            className="cursor-pointer select-none"
            onClick={() => toggleSort("name")}
          >
            Компания{arrow("name")}
          </TableHead>
          <TableHead
            className="cursor-pointer select-none"
            onClick={() => toggleSort("score")}
          >
            Скоринг{arrow("score")}
          </TableHead>
          <TableHead
            className="cursor-pointer select-none"
            onClick={() => toggleSort("scoreChange")}
          >
            Изменение{arrow("scoreChange")}
          </TableHead>
          <TableHead>Приоритет</TableHead>
          <TableHead>Последний сигнал</TableHead>
          <TableHead>Действие</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {sorted.map((account) => (
          <TableRow
            key={account.id}
            className="cursor-pointer hover:bg-muted/50"
            onClick={() => router.push(`/accounts/${account.id}`)}
          >
            <TableCell className="font-medium">{account.name}</TableCell>
            <TableCell>{account.score}</TableCell>
            <TableCell
              className={
                account.scoreChange > 0
                  ? "text-green-600"
                  : account.scoreChange < 0
                    ? "text-red-600"
                    : ""
              }
            >
              {account.scoreChange > 0
                ? `+${account.scoreChange}`
                : account.scoreChange}
            </TableCell>
            <TableCell>
              <Badge
                variant={
                  account.priority === "HIGH"
                    ? "default"
                    : account.priority === "MEDIUM"
                      ? "secondary"
                      : "outline"
                }
              >
                {account.priority}
              </Badge>
            </TableCell>
            <TableCell>{account.latestSignal}</TableCell>
            <TableCell>{account.recommendedAction}</TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}