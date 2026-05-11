import { aiTools} from "@/data/aiTools";

type AuditInput = {
  toolName: string;
  monthlyCost: number;
  teamSize: number;
};

type AuditResult = {
  yearlySpend: number;
  estimatedSavings: number;
  optimizationScore: number;
  recommendation: string;
};

export function runAudit({
  toolName,
  monthlyCost,
  teamSize,
}: AuditInput): AuditResult {

  const yearlySpend = monthlyCost * 12;

  const normalizedTool = toolName.toLowerCase();

  const toolData =
    aiTools[normalizedTool as keyof typeof aiTools];

  const estimatedSavings = toolData? yearlySpend *
    (toolData.estimatedSavingsPercent / 100)
  : yearlySpend * 0.1;

  let optimizationScore = 92;

let recommendation =
  `Your ${toolName} usage appears optimized.`;

if (toolData) {
  recommendation =
    `Switch to ${toolData.cheaperAlternative} and save approximately ${toolData.estimatedSavingsPercent}% annually.`;
}

  if (monthlyCost > 50) {
    optimizationScore = 68;

    recommendation =
      "Consider switching to a lower-cost AI subscription plan.";
  }

  if (teamSize > 10) {
    recommendation =
      "You may benefit from enterprise AI pricing negotiations.";
  }

  return {
    yearlySpend,
    estimatedSavings,
    optimizationScore,
    recommendation,
  };
}