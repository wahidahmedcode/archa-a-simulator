export interface Sliders {
  val1: number; // Asset Alpha: The Obsidian Prism
  val2: number; // Asset Beta: Digital Twin 08
  val3: number; // Asset Gamma: Azure Monolith
}

export interface MetricOutput {
  totalYield: number;
  yieldDelta: number;
  riskValue: number; // 0 to 100 representing raw risk
  riskLabel: "Low" | "Moderate" | "High";
  liquidityScore: number;
  netIncome: number;
  incomeDelta: number;
  taxLiability: number;
  taxDelta: number;
  leverageRatio: number;
  leverageLabel: "CONSERVATIVE" | "STABLE" | "AGGRESSIVE";
}

export interface AIAnalysisResponse {
  executiveSummary: string;
  matrixFlowDescription: string;
  impactBreakdown: string;
  strategicRecomendation: string;
}
