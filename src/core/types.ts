export type Trend = "rising" | "stable" | "falling"
export const signalCategories = [
  "risk",
  "tension",
  "opportunity",
  "blockage"
] as const
export type SignalCategory = typeof signalCategories[number]