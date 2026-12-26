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
  draftEmail: string;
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
    draftEmail:
      "Здравствуйте! Вижу, что вы недавно открыли офис в новом регионе и усилили маркетинг-команду. Обычно в этот момент задача — быстро масштабировать поток лидов. Мы помогаем B2B-командам приоритизировать аккаунты, чтобы не тратить время на холодные контакты. Можем показать за 15 минут?",
  },
  // ... остальные аккаунты по той же схеме
];