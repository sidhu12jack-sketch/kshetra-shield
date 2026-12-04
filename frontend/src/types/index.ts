export type CheckResult = {
  success: boolean;
  url?: string;
  status: "Safe" | "Suspicious";
  risk_score: number;
  indicators: string[];
  message: string;
  error?: string;
};
