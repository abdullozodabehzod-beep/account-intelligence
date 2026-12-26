import {
  mockRawAccounts,
  type Account,
  type Priority,
  type RawAccount,
  type Signal,
} from "./mock-accounts";

const REFERENCE_DATE = "2026-12-26";

function daysBetween(dateStr: string, refDate: string): number {
  const a = new Date(`${dateStr}T00:00:00Z`).getTime();
  const b = new Date(`${refDate}T00:00:00Z`).getTime();
  return Math.floor((b - a) / (1000 * 60 * 60 * 24));
}

function clamp(value: number, min: number, max: number): number {
  return Math.min(Math.max(value, min), max);
}

function calculateFreshness(signals: Signal[], refDate: string): number {
  if (signals.length === 0) return 0;

  const latestDate = signals
    .map((s) => s.date)
    .sort()
    .at(-1)!;

  const days = daysBetween(latestDate, refDate);

  if (days <= 3) return 20;
  if (days <= 7) return 15;
  if (days <= 14) return 10;
  if (days <= 30) return 5;
  return 0;
}

function calculateScoreChange(signals: Signal[], refDate: string): number {
  return signals
    .filter((s) => daysBetween(s.date, refDate) <= 7)
    .reduce((sum, s) => sum + s.scoreImpact, 0);
}

function calculatePriority(score: number): Priority {
  if (score >= 70) return "HIGH";
  if (score >= 40) return "MEDIUM";
  return "LOW";
}

function recommendAction(priority: Priority): string {
  if (priority === "HIGH") return "Позвонить сегодня";
  if (priority === "MEDIUM") return "Написать письмо";
  return "Вернуться через 2 недели";
}

export function scoreAccount(raw: RawAccount): Account {
  const icpMatch = clamp(raw.icpMatch, 0, 40);

  const signalsImpactSum = raw.signals.reduce(
    (sum, s) => sum + s.scoreImpact,
    0
  );
  const activity = clamp(raw.baseActivity + signalsImpactSum, 0, 40);

  const freshness = calculateFreshness(raw.signals, REFERENCE_DATE);
  const score = clamp(icpMatch + activity + freshness, 0, 100);
  const scoreChange = calculateScoreChange(raw.signals, REFERENCE_DATE);
  const priority = calculatePriority(score);

  const latestSignal =
    [...raw.signals].sort((a, b) => b.date.localeCompare(a.date))[0]
      ?.description ?? "Нет сигналов";

  return {
    id: raw.id,
    name: raw.name,
    score,
    scoreChange,
    priority,
    latestSignal,
    recommendedAction: recommendAction(priority),
    signals: raw.signals,
    scoreBreakdown: { icpMatch, activity, freshness },
  };
}

export const scoredAccounts: Account[] = mockRawAccounts.map(scoreAccount);