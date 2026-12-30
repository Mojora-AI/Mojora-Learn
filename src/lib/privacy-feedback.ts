import { scenarios } from "./privacy-practice";
export function localFeedback(index: number, decision: "ok" | "riskant") {
  const scenario = scenarios[index];
  if (!scenario) throw new RangeError("Unbekanntes Fallbeispiel");
  return { correct: (decision === "ok") === scenario.ok, explanation: scenario.answer };
}
