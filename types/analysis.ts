// types/analysis.ts

export interface ExtractedData {
  price: number | null;
  surface: number | null;
  location: string | null;
  charges: number | null;
  dpe: string | null;
  type: string | null;
  rooms: number | null;
}

export interface YieldData {
  estimated_rent: number | null;
  gross_yield: number | null;
  net_yield: number | null;
  monthly_cashflow: number | null;
  assumptions: string[];
}

export interface RedFlagItem {
  label: string;
  severity: "low" | "medium" | "high";
}

export interface RedFlagsData {
  score: number; // 0–10, 10 = very risky
  items: RedFlagItem[];
}

export interface AnalysisResult {
  extracted: ExtractedData;
  yield: YieldData;
  red_flags: RedFlagsData;
  summary: string;
}
