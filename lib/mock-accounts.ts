// lib/mock-accounts.ts
export type Priority = "HIGH" | "MEDIUM" | "LOW";

export type SignalType = "HIRE" | "WEBSITE" | "FUNDING" | "NEWS";

export interface Signal {
  id: string;
  type: SignalType;
  description: string;
  date: string;
  scoreImpact: number;
}

export interface RawAccount {
  id: string;
  name: string;
  icpMatch: number;      // 0–40
  baseActivity: number;  // 0–40
  signals: Signal[];
}

export interface Account {
  id: string;
  name: string;
  score: number;
  scoreChange: number;
  priority: Priority;
  latestSignal: string;
  recommendedAction: string;
  signals: Signal[];
  scoreBreakdown: {
    icpMatch: number;
    activity: number;
    freshness: number;
  };
}

export const mockRawAccounts: RawAccount[] = [
  {
    id: "1",
    name: "Acme Corp",
    icpMatch: 40,
    baseActivity: 15,
    signals: [
      { id: "s1", type: "HIRE", description: "Наняли VP Marketing", date: "2026-12-20", scoreImpact: 8 },
      { id: "s2", type: "WEBSITE", description: "Активность на сайте выросла в 3 раза", date: "2026-12-24", scoreImpact: 10 },
      { id: "s3", type: "FUNDING", description: "Закрыли раунд Series B", date: "2026-12-10", scoreImpact: 5 },
    ],
  },
  {
    id: "2",
    name: "Globex",
    icpMatch: 30,
    baseActivity: 20,
    signals: [
      { id: "s1", type: "WEBSITE", description: "Визиты упали на 40%", date: "2026-12-25", scoreImpact: -10 },
    ],
  },
  {
    id: "3",
    name: "Initech",
    icpMatch: 35,
    baseActivity: 10,
    signals: [
      { id: "s1", type: "HIRE", description: "Открыли 3 вакансии SDR", date: "2026-12-23", scoreImpact: 12 },
      { id: "s2", type: "NEWS", description: "Анонсировали выход на новый рынок", date: "2026-12-18", scoreImpact: 6 },
    ],
  },
  {
    id: "4",
    name: "Umbrella LLC",
    icpMatch: 20,
    baseActivity: 5,
    signals: [
      { id: "s1", type: "NEWS", description: "Публикаций и изменений нет", date: "2026-12-01", scoreImpact: 0 },
    ],
  },
];