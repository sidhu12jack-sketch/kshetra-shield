import type { CheckResult } from "../types";

const API_BASE = import.meta.env.VITE_API_BASE_URL || "http://localhost:5000";

export async function checkUrl(url: string): Promise<CheckResult> {
  const response = await fetch(`${API_BASE}/api/check-url`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ url }),
  });

  const data = await response.json();
  if (!response.ok) {
    throw new Error(data.error || "Unable to check this URL.");
  }
  return data;
}
