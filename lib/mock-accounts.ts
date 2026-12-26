export type Priority = "HIGH" | "MEDIUM" | "LOW";

export interface Signal {
  id: string;
  type: "HIRE" | "WEBSITE" | "FUNDING" | "NEWS";
  description: string;
  date: string;
  scoreImpact: number;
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
  draftEmail?: string;
}

export const mockAccounts: Account[] = [
  {
    id: "1",
    name: "Acme Corp",
    score: 87,
    scoreChange: 15,
    priority: "HIGH",
    latestSignal: "Открыли офис в новом регионе",
    recommendedAction: "Позвонить сегодня",
    signals: [
      { id: "s1", type: "HIRE", description: "Наняли VP Marketing", date: "2026-12-20", scoreImpact: 8 },
      { id: "s2", type: "WEBSITE", description: "Активность на сайте выросла в 3 раза", date: "2026-12-22", scoreImpact: 5 },
      { id: "s3", type: "FUNDING", description: "Закрыли раунд Series B", date: "2026-12-10", scoreImpact: 2 },
    ],
    scoreBreakdown: { icpMatch: 40, activity: 32, freshness: 15 },
  },
  {
    id: "2",
    name: "Globex",
    score: 54,
    scoreChange: -5,
    priority: "MEDIUM",
    latestSignal: "Снизилась активность на сайте",
    recommendedAction: "Написать письмо",
    signals: [
      { id: "s1", type: "WEBSITE", description: "Визиты упали на 40%", date: "2026-12-21", scoreImpact: -5 },
    ],
    scoreBreakdown: { icpMatch: 30, activity: 14, freshness: 10 },
  },
  {
    id: "3",
    name: "Initech",
    score: 76,
    scoreChange: 9,
    priority: "HIGH",
    latestSignal: "Нанимают SDR-команду",
    recommendedAction: "Написать сегодня",
    signals: [
      { id: "s1", type: "HIRE", description: "Открыли 3 вакансии SDR", date: "2026-12-23", scoreImpact: 6 },
      { id: "s2", type: "NEWS", description: "Анонсировали выход на новый рынок", date: "2026-12-18", scoreImpact: 3 },
    ],
    scoreBreakdown: { icpMatch: 35, activity: 26, freshness: 15 },
  },
  {
    id: "4",
    name: "Umbrella LLC",
    score: 32,
    scoreChange: 0,
    priority: "LOW",
    latestSignal: "Нет новых сигналов",
    recommendedAction: "Вернуться через 2 недели",
    signals: [
      { id: "s1", type: "NEWS", description: "Публикаций и изменений нет", date: "2026-12-15", scoreImpact: 0 },
    ],
    scoreBreakdown: { icpMatch: 20, activity: 7, freshness: 5 },
  },
];