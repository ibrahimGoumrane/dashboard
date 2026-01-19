export interface Interpretation {
  id: string
  minValue: number | null
  maxValue: number | null
  condition: "between" | "greater" | "less"
  interpretations: string
  description: string
  recommendation: string
  severite: "excellent" | "good" | "warning" | "critical"
  color: string
  type: string
}

export const interpretations: Record<string, Interpretation[]> = {}