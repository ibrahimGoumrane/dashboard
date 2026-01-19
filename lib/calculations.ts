// Default Account Values
export const defaultAccountValues = {
  // Balance Sheet Items (in thousands TND)
  TOTAL_ACTIF: 150000000,
  IMMO_CORP_BRUTE: 25000000,
  AMORT_IMMO_CORP: 8750000,
  IMMO_CORP_NETTES: 16250000,
  STOCKS: 500000,
  CREANCES_CLIENT: 95000000,
  CREANCES_ETABL_BANCAIRES: 12000000,
  AUTRES_ACTIFS: 8000000,
  CAISSE_BCT: 5000000,

  // Liabilities
  TOTAL_PASSIF: 125000000,
  CAPITAUX_PROPRES: 25000000,
  EMPRUNTS: 35000000,
  DEPOTS_CLIENT: 75000000,
  DEPOTS_ETABL_BANCAIRES: 8000000,
  AUTRES_PASSIFS: 7000000,

  // Income Statement Items
  PNB: 12000000,
  PRODUITS_EXPLOIT_BANCAIRE: 18000000,
  CHARGES_EXPLOIT: 4500000,
  AMORTISSEMENTS: 1200000,
  FRAIS_PERSONNEL: 5500000,
  RESULTAT_NET: 3500000,
  INTERETS_CHARGES: 4500000,
  INTERETS_REVENUS: 11000000,

  // Operational Data
  EFFECTIF_PERSONNEL: 1200,
  NOMBRE_AGENCE: 85,
}

export type AccountValues = typeof defaultAccountValues

export interface Instrument {
  id: string
  name: string
  value: number
  scaledValue?: number
}

export interface Theme {
  id: string
  name: string
  instruments: Instrument[]
  score: number
}

export interface Axe {
  id: string
  name: string
  themes: Theme[]
  score: number
}

export interface Scores {
  globalScore: number
  axes: Axe[]
}

// Formula definitions
const instruments = [
  // AXE 1: Solidité et Gestion
  {
    id: "vetuste",
    name: "Ratio de vétusté",
    theme: "gestion_actifs",
    axe: "solidite",
    formula: (a: AccountValues) => (a.AMORT_IMMO_CORP / a.IMMO_CORP_BRUTE) * 100,
  },
  {
    id: "poids_immo",
    name: "Poids des immobilisations",
    theme: "gestion_actifs",
    axe: "solidite",
    formula: (a: AccountValues) => (a.IMMO_CORP_NETTES / a.TOTAL_ACTIF) * 100,
  },
  {
    id: "liquidite_gen",
    name: "Ratio de liquidité générale",
    theme: "gestion_liquidites",
    axe: "solidite",
    formula: (a: AccountValues) =>
      ((a.STOCKS + a.CREANCES_CLIENT + a.AUTRES_ACTIFS) / (a.TOTAL_PASSIF - a.EMPRUNTS - a.AUTRES_PASSIFS)) * 100,
  },
  {
    id: "tresorerie",
    name: "Ratio de trésorerie",
    theme: "gestion_liquidites",
    axe: "solidite",
    formula: (a: AccountValues) =>
      (a.CAISSE_BCT / (a.TOTAL_PASSIF - a.EMPRUNTS - a.DEPOTS_CLIENT - a.AUTRES_PASSIFS)) * 100,
  },
  {
    id: "independance",
    name: "Indépendance financière",
    theme: "gestion_passifs",
    axe: "solidite",
    formula: (a: AccountValues) => (a.CAPITAUX_PROPRES / (a.CAPITAUX_PROPRES + a.TOTAL_PASSIF)) * 100,
  },
  {
    id: "solvabilite",
    name: "Solvabilité générale",
    theme: "gestion_passifs",
    axe: "solidite",
    formula: (a: AccountValues) => (a.CAPITAUX_PROPRES / (a.EMPRUNTS + a.AUTRES_PASSIFS)) * 100,
  },
  {
    id: "couv_charges",
    name: "Couverture charges salariales",
    theme: "gestion_rh",
    axe: "solidite",
    formula: (a: AccountValues) => ((a.PNB - a.CHARGES_EXPLOIT - a.AMORTISSEMENTS) / a.FRAIS_PERSONNEL) * 100,
  },
  {
    id: "prod_agent_pnb",
    name: "Productivité par agent (PNB)",
    theme: "gestion_rh",
    axe: "solidite",
    formula: (a: AccountValues) => (a.PNB / a.EFFECTIF_PERSONNEL) * 100,
  },
  {
    id: "couv_creances",
    name: "Couverture des créances",
    theme: "gestion_risques",
    axe: "solidite",
    formula: (a: AccountValues) =>
      ((a.DEPOTS_ETABL_BANCAIRES + a.DEPOTS_CLIENT) / (a.CREANCES_ETABL_BANCAIRES + a.CREANCES_CLIENT)) * 100,
  },
  {
    id: "creances_risque",
    name: "Créances à risque",
    theme: "gestion_risques",
    axe: "solidite",
    // Using a simplified version - typically would need more data for risk calculation
    formula: (a: AccountValues) => (a.CREANCES_CLIENT / a.TOTAL_ACTIF) * 100,
  },

  // AXE 2: Performance et Rentabilité
  {
    id: "prod_agent_credit",
    name: "Productivité par agent (crédit)",
    theme: "rentabilite_operationnelle",
    axe: "performance",
    formula: (a: AccountValues) => ((a.CREANCES_ETABL_BANCAIRES + a.CREANCES_CLIENT) / a.EFFECTIF_PERSONNEL) * 100,
  },
  {
    id: "prod_agence_pnb",
    name: "Productivité par agence (PNB)",
    theme: "rentabilite_operationnelle",
    axe: "performance",
    formula: (a: AccountValues) => (a.PNB / a.NOMBRE_AGENCE) * 100,
  },
  {
    id: "rent_commerciale",
    name: "Rentabilité commerciale",
    theme: "rentabilite_commerciale",
    axe: "performance",
    formula: (a: AccountValues) => (a.RESULTAT_NET / a.PRODUITS_EXPLOIT_BANCAIRE) * 100,
  },
  {
    id: "rotation_capitaux",
    name: "Rotation des capitaux",
    theme: "rentabilite_commerciale",
    axe: "performance",
    formula: (a: AccountValues) => (a.PRODUITS_EXPLOIT_BANCAIRE / a.TOTAL_ACTIF) * 100,
  },
  {
    id: "rent_economique",
    name: "Rentabilité économique",
    theme: "rentabilite_economique",
    axe: "performance",
    formula: (a: AccountValues) => (a.RESULTAT_NET / a.TOTAL_ACTIF) * 100,
  },
  {
    id: "rtb",
    name: "Rendement Technique Brut",
    theme: "rentabilite_exploitation",
    axe: "performance",
    formula: (a: AccountValues) => (a.PNB / a.PRODUITS_EXPLOIT_BANCAIRE) * 100,
  },
  {
    id: "marge_interet",
    name: "Marge d'intérêt",
    theme: "rentabilite_exploitation",
    axe: "performance",
    formula: (a: AccountValues) => ((a.INTERETS_REVENUS - a.INTERETS_CHARGES) / a.PNB) * 100,
  },
  {
    id: "rent_financiere",
    name: "Rentabilité financière",
    theme: "rentabilite_financiere",
    axe: "performance",
    formula: (a: AccountValues) => (a.RESULTAT_NET / a.CAPITAUX_PROPRES) * 100,
  },
  {
    id: "prod_agence_depot",
    name: "Productivité par agence (dépôt)",
    theme: "rentabilite_financiere",
    axe: "performance",
    formula: (a: AccountValues) => ((a.DEPOTS_ETABL_BANCAIRES + a.DEPOTS_CLIENT) / a.NOMBRE_AGENCE) * 100,
  },
]

const themeNames: Record<string, string> = {
  gestion_actifs: "Gestion des actifs",
  gestion_liquidites: "Gestion des liquidités",
  gestion_passifs: "Gestion des passifs",
  gestion_rh: "Gestion RH",
  gestion_risques: "Gestion des risques",
  rentabilite_operationnelle: "Rentabilité opérationnelle",
  rentabilite_commerciale: "Rentabilité commerciale",
  rentabilite_economique: "Rentabilité économique",
  rentabilite_exploitation: "Rentabilité d'exploitation",
  rentabilite_financiere: "Rentabilité financière",
}

const axeNames: Record<string, string> = {
  solidite: "Solidité et Gestion",
  performance: "Performance et Rentabilité",
}

export function calculateAllScores(accountValues: AccountValues): Scores {
  const safeCalculate = (formula: (a: AccountValues) => number): number => {
    try {
      const result = formula(accountValues)
      if (!Number.isFinite(result)) {
        return 0
      }
      return result
    } catch (error) {
      return 0
    }
  }

  const scaleValue = (rawValue: number, instrumentId: string): number => {
    const scalingRanges: Record<string, { min: number; max: number; inverted?: boolean }> = {
      vetuste: { min: 0, max: 100, inverted: true },
      poids_immo: { min: 0, max: 100 },
      liquidite_gen: { min: 0, max: 200 },
      tresorerie: { min: 0, max: 100 },
      independance: { min: 0, max: 100 },
      solvabilite: { min: 0, max: 200 },
      couv_charges: { min: 0, max: 150 },
      prod_agent_pnb: { min: 0, max: 500000 },
      couv_creances: { min: 0, max: 150 },
      creances_risque: { min: 0, max: 50, inverted: true },
      prod_agent_credit: { min: 0, max: 5000000, inverted: true },
      prod_agence_pnb: { min: 0, max: 1000000 },
      rent_commerciale: { min: 0, max: 25 },
      rotation_capitaux: { min: 0, max: 100 },
      rent_economique: { min: 0, max: 3 },
      rtb: { min: 0, max: 100 },
      marge_interet: { min: 0, max: 100 },
      rent_financiere: { min: 0, max: 20 },
      prod_agence_depot: { min: 0, max: 6000000 },
    }

    const config = scalingRanges[instrumentId] || { min: 0, max: 100 }
    const { min, max, inverted } = config

    let scaled = ((rawValue - min) / (max - min)) * 10
    if (inverted) {
      scaled = 10 - scaled
    }
    return Math.max(0, Math.min(10, scaled))
  }

  // Calculate all instrument values with scaling
  const calculatedInstruments = instruments.map((inst) => {
    const rawValue = safeCalculate(inst.formula)
    const scaledValue = scaleValue(rawValue, inst.id)
    return {
      id: inst.id,
      name: inst.name,
      theme: inst.theme,
      axe: inst.axe,
      value: rawValue,
      scaledValue,
    }
  })

  // Group by axe
  const axeIds = ["solidite", "performance"]

  const axes: Axe[] = axeIds.map((axeId) => {
    const axeInstruments = calculatedInstruments.filter((i) => i.axe === axeId)

    // Group by theme within this axe
    const themeIds = [...new Set(axeInstruments.map((i) => i.theme))]

    const themes: Theme[] = themeIds.map((themeId) => {
      const themeInstruments = axeInstruments.filter((i) => i.theme === themeId)
      const themeScore = themeInstruments.reduce((sum, i) => sum + i.scaledValue, 0) / themeInstruments.length

      return {
        id: themeId,
        name: themeNames[themeId] || themeId,
        instruments: themeInstruments.map((i) => ({
          id: i.id,
          name: i.name,
          value: i.value,
        })),
        score: themeScore,
      }
    })

    const axeScore = themes.reduce((sum, t) => sum + t.score, 0) / themes.length

    return {
      id: axeId,
      name: axeNames[axeId] || axeId,
      themes,
      score: axeScore,
    }
  })

  const globalScore = axes.reduce((sum, a) => sum + a.score, 0) / axes.length

  return {
    globalScore,
    axes,
  }
}
