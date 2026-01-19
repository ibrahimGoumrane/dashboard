// Default account values for demo
export const defaultAccountValues = {
  // Balance Sheet Items (in thousands TND)
  TOTAL_ACTIF: 150000000,
  IMMO_CORP_BRUTE: 25000000,
  AMORT_IMMO_CORP: 8750000,
  IMMO_CORP_NETTES: 16250000,
  STOCKS: 500000,
  CREANCES_CLIENT: 95000000,
  CREANCES_ETABL_BANCAIRES: 12000000,
  CREANCES_RISQUE: 5000000,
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
  PNB: 12000000, // Produit Net Bancaire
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

// Scaling configuration for each instrument
export const instrumentScalingConfig: Record<string, { min: number; max: number; inverted?: boolean }> = {
  // AXE 1: Solidité et Gestion
  ratio_vetuste_actif: { min: 0, max: 100, inverted: true },
  poids_immobilisations: { min: 0, max: 100 },
  ratio_liquidite_generale: { min: 0, max: 200 },
  ratio_tresorerie: { min: 0, max: 100 },
  ratio_independance_financiere: { min: 0, max: 100 },
  ratio_solvabilite_generale: { min: 0, max: 200 },
  couverture_charges_salariales: { min: 0, max: 150 },
  productivite_agent_pnb: { min: 0, max: 500000 },
  taux_couverture_creances: { min: 0, max: 150 },
  taux_creances_risque: { min: 0, max: 50, inverted: true },

  // AXE 2: Performance et Rentabilité
  productivite_agent_credit: { min: 0, max: 5000000, inverted: true },
  productivite_agence_pnb: { min: 0, max: 1000000 },
  ratio_rentabilite_commerciale: { min: 0, max: 25 },
  rotation_capitaux: { min: 0, max: 100 },
  ratio_rentabilite_economique: { min: 0, max: 3 },
  rendement_technique_brut: { min: 0, max: 100 },
  rentabilite_marge_interet: { min: 0, max: 100 },
  rentabilite_financiere: { min: 0, max: 20 },
  productivite_agence_depot: { min: 0, max: 6000000 },
}

export interface InstrumentData {
  id: string
  name: string
  value: number
  scaledValue: number
  unit: string
  severity: "excellent" | "good" | "warning" | "critical"
  recommendation: string
}

export interface ThemeData {
  name: string
  instruments: InstrumentData[]
  averageScore: number
}

export interface AxeData {
  name: string
  themes: ThemeData[]
  averageScore: number
}
