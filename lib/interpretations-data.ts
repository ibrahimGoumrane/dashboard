export interface InterpretationRule {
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

export const interpretations: Record<string, InterpretationRule[]> = {
  "vetuste": [
    {
      "id": "91348c03-1542-435a-a828-5bde7f05c116",
      "minValue": 0,
      "maxValue": 30,
      "condition": "between",
      "interpretations": "Actifs récents, peu amortis, bonne capacité d’utilisation",
      "description": "Les actifs sont encore largement opérationnels, avec une faible usure. Leurs performances et leur fiabilité sont bonnes.",
      "recommendation": "Poursuivre la maintenance normale et la politique d’amortissement. Aucun renouvellement urgent nécessaire.",
      "severite": "excellent",
      "color": "#00a500",
      "type": "Recommendations Strategiques"
    },
    {
      "id": "c2ee4fc5-8259-494f-a647-436159918c91",
      "minValue": 31,
      "maxValue": 60,
      "condition": "between",
      "interpretations": "Usure modérée des actifs, début de dégradation fonctionnelle",
      "description": "Les actifs sont utilisés depuis un certain temps, une surveillance est nécessaire pour anticiper le renouvellement",
      "recommendation": "Prévoir contrôle technique régulier et évaluer les besoins futurs d’investissement",
      "severite": "warning",
      "color": "#FFA500",
      "type": "Analyse Financiere"
    },
    {
      "id": "7ca1f98f-23b2-4cfd-bb53-72a1d1d74e1f",
      "minValue": 61,
      "maxValue": 100,
      "condition": "between",
      "interpretations": "Actifs fortement usés, risque élevé de défaillance ou obsolescence",
      "description": "Les immobilisations sont en fin de vie utile, il y a un risque opérationnel accru, impact potentiel sur la performance",
      "recommendation": "Planifier remplacement rapide, budgétiser investissement, envisager provisions",
      "severite": "critical",
      "color": "#ff0000",
      "type": "Recommendations Strategiques"
    }
  ],
  "poids_immo": [
    {
      "id": "384fbe20-9a43-41af-a861-797daa253315",
      "minValue": 0,
      "maxValue": 20,
      "condition": "between",
      "interpretations": "Actifs principalement circulants",
      "description": "La banque privilégie les actifs liquides ou financiers, ce qui peut réduire sa capacité productive",
      "recommendation": "Revoir la stratégie d’investissement pour améliorer la base productive",
      "severite": "warning",
      "color": "#FFA500",
      "type": "Analyse Financiere"
    },
    {
      "id": "942a6d0f-5533-423f-a1d5-9f0eda91329a",
      "minValue": 21,
      "maxValue": 50,
      "condition": "between",
      "interpretations": "Structure d’actif équilibrée",
      "description": "Bonne répartition entre actifs immobilisés et actifs circulants",
      "recommendation": "Continuer la politique actuelle",
      "severite": "good",
      "color": "#bde5bd",
      "type": "Diagnostic General"
    },
    {
      "id": "db690221-ba47-431a-8f11-e254ca26ecb5",
      "minValue": 50,
      "maxValue": null,
      "condition": "greater",
      "interpretations": "Actif fortement immobilisé",
      "description": "Le bilan est rigide, moins de flexibilité financière, mais les charges peuvent baisser sur le long terme",
      "recommendation": "Optimiser le mix d’actifs ; surveiller l’impact sur la liquidité",
      "severite": "critical",
      "color": "#ff0000",
      "type": "Recommendations Strategiques"
    }
  ],
  "liquidite_gen": [
    {
      "id": "e0c8dc31-c244-4f14-a0c1-f938e48fdf0a",
      "minValue": null,
      "maxValue": 100,
      "condition": "less",
      "interpretations": "Liquidité insuffisante, risque de ne pas couvrir les dettes à court terme",
      "description": "Les actifs circulants ne couvrent pas les passifs à court terme, risque de difficultés à court terme",
      "recommendation": "Renforcer la trésorerie, réduire les dettes court terme",
      "severite": "critical",
      "color": "#ff0000",
      "type": "Recommandations Operationnelles"
    },
    {
      "id": "079f4c23-4933-4fff-8c1e-ff80f930fede",
      "minValue": 100,
      "maxValue": 150,
      "condition": "between",
      "interpretations": "Liquidité correcte",
      "description": "La banque dispose d’une marge suffisante pour couvrir ses obligations à court terme",
      "recommendation": "Maintenir l’équilibre, optimiser la gestion du fonds de roulement",
      "severite": "good",
      "color": "#bde5bd",
      "type": "Analyse Financiere"
    },
    {
      "id": "903803a9-c70c-49ee-b1b7-f9518e1809f8",
      "minValue": 150,
      "maxValue": null,
      "condition": "greater",
      "interpretations": "Liquidité très confortable",
      "description": "Excès d’actifs liquides, potentielle inefficacité dans l’usage des ressources",
      "recommendation": "Optimiser les actifs liquides pour améliorer la rentabilité",
      "severite": "excellent",
      "color": "#00a500",
      "type": "Diagnostic General"
    }
  ],
  "tresorerie": [
    {
      "id": "15986da9-5458-43ef-aaeb-a4514d290309",
      "minValue": 50,
      "maxValue": null,
      "condition": "greater",
      "interpretations": "Bonne capacité immédiate à faire face aux dettes à court terme.",
      "description": "Bonne capacité immédiate à faire face aux dettes à court terme.",
      "recommendation": "Maintenir un bon niveau de liquidités, suivre régulièrement la trésorerie.",
      "severite": "good",
      "color": "#bde5bd",
      "type": "Diagnostic General"
    },
    {
      "id": "fb6222bb-e616-48fb-946c-947689c2a9d9",
      "minValue": 0.3,
      "maxValue": 0.5,
      "condition": "between",
      "interpretations": "Situation à surveiller, liquidités un peu justes.",
      "description": "Situation à surveiller, liquidités un peu justes.",
      "recommendation": "Optimiser gestion de trésorerie, accélérer encaissements, maîtriser dépenses.",
      "severite": "warning",
      "color": "#FFA500",
      "type": "Analyse Financiere"
    },
    {
      "id": "1381d406-57de-436f-92e8-d9ce2318f63f",
      "minValue": null,
      "maxValue": 0.3,
      "condition": "less",
      "interpretations": "risque sérieux d’insolvabilité immédiate.",
      "description": "risque sérieux d’insolvabilité immédiate.",
      "recommendation": "Mettre en place un plan d’urgence : réduction coûts, négociation crédits, appel à financement court terme.",
      "severite": "warning",
      "color": "#ff0000",
      "type": "Recommandations Operationnelles"
    }
  ],
  "independance": [
    {
      "id": "474eb790-2df6-41bf-aefd-e48f3d4c6b1a",
      "minValue": 50,
      "maxValue": null,
      "condition": "greater",
      "interpretations": "Bonne indépendance financière.",
      "description": "L’entreprise est peu dépendante de ses créanciers.",
      "recommendation": "Maintenir une structure capitalistique saine, consolider les réserves.",
      "severite": "good",
      "color": "#bde5bd",
      "type": "Diagnostic General"
    },
    {
      "id": "e2dd2048-64e9-49f2-b8b8-cf6e9337f9c6",
      "minValue": 30,
      "maxValue": 50,
      "condition": "between",
      "interpretations": "Situation acceptable .",
      "description": "Situation acceptable mais à surveiller, dépendance modérée aux dettes.",
      "recommendation": "Réduire les dettes, renforcer les fonds propres via bénéfices non distribués.",
      "severite": "warning",
      "color": "#FFA500",
      "type": "Analyse Financiere"
    },
    {
      "id": "a238e3bb-54b4-4ff7-87c4-09a0bc074563",
      "minValue": null,
      "maxValue": 30,
      "condition": "less",
      "interpretations": " forte dépendance aux dettes.",
      "description": " forte dépendance aux dettes , risque financier accru.",
      "recommendation": "Augmenter capital social, améliorer rentabilité, réduire endettement.",
      "severite": "warning",
      "color": "#ff0000",
      "type": "Recommandations Operationnelles"
    }
  ],
  "solvabilite": [
    {
      "id": "1c4474b1-bc35-4f6c-9418-beefa1ef8c83",
      "minValue": 150,
      "maxValue": null,
      "condition": "greater",
      "interpretations": "solvabilité solide, faible risque.",
      "description": "solvabilité solide, faible risque.",
      "recommendation": "Consolider cette structure financière, maintenir un bon niveau de fonds propres",
      "severite": "good",
      "color": "#bde5bd",
      "type": "Analyse Financiere"
    },
    {
      "id": "0c72b61e-4f7c-474f-b0dc-1410c26de07c",
      "minValue": 100,
      "maxValue": 150,
      "condition": "between",
      "interpretations": "Risque de dépendance accrue aux dettes",
      "description": "Risque de dépendance accrue aux dettes",
      "recommendation": "Réduire les dettes à court terme, améliorer la rentabilité pour autofinancer",
      "severite": "warning",
      "color": "#FFA500",
      "type": "Diagnostic General"
    },
    {
      "id": "4663b18a-3441-47f9-a7c4-0a56d6bc4cce",
      "minValue": null,
      "maxValue": 99,
      "condition": "less",
      "interpretations": "Déséquilibre grave entre dettes et actifs",
      "description": "Déséquilibre grave entre dettes et actifs",
      "recommendation": "Restructurer la dette, recapitaliser l’entreprise, améliorer la trésorerie ou céder des actifs",
      "severite": "critical",
      "color": "#ff0000",
      "type": "Recommendations Strategiques"
    }
  ],
  "couv_charges": [
    {
      "id": "f65b317c-d92b-4926-acd2-e745cc68b784",
      "minValue": 100,
      "maxValue": null,
      "condition": "greater",
      "interpretations": "Les revenus d’exploitation couvrent intégralement les charges salariales.",
      "description": "Les revenus d’exploitation couvrent intégralement les charges salariales.",
      "recommendation": "Maintenir la maîtrise des charges et optimiser la productivité.",
      "severite": "good",
      "color": "#bde5bd",
      "type": "Diagnostic General"
    },
    {
      "id": "862c0608-7aaf-44ea-85d4-3cebf0315a05",
      "minValue": 70,
      "maxValue": 100,
      "condition": "between",
      "interpretations": "Couverture partielle, situation à surveiller.",
      "description": "Couverture partielle, situation à surveiller.",
      "recommendation": "Améliorer la rentabilité, contrôler les coûts de personnel, revoir l’organisation.",
      "severite": "warning",
      "color": "#FFA500",
      "type": "Analyse Financiere"
    },
    {
      "id": "b15cdbcf-9759-4c90-a950-2482ab850d2a",
      "minValue": null,
      "maxValue": 70,
      "condition": "less",
      "interpretations": "Risque de sous-couverture, impact négatif sur la santé financière.",
      "description": "Risque de sous-couverture, impact négatif sur la santé financière.",
      "recommendation": "- Réduire les charges.\n- Optimiser effectifs.\n- Augmenter les revenus d’exploitation.",
      "severite": "critical",
      "color": "#ff0000",
      "type": "Recommandations Operationnelles"
    }
  ],
  "prod_agent_pnb": [
    {
      "id": "16d3010c-bd9d-43e8-8c61-cdc3bbe72951",
      "minValue": null,
      "maxValue": 150000,
      "condition": "less",
      "interpretations": "Faible productivité",
      "description": "Faible productivité — sur-effectif ou sous-performance",
      "recommendation": "- Réviser l’organisation interne.\n- digitaliser les services.\n- renforcer le contrôle de gestion.",
      "severite": "critical",
      "color": "#ff0000",
      "type": "Analyse Financiere"
    },
    {
      "id": "df1efdfc-6771-4fd7-80a1-2d4294b7cd5f",
      "minValue": 150000,
      "maxValue": 400000,
      "condition": "between",
      "interpretations": "Ratio stable ou en baisse modérée .",
      "description": "Ratio stable ou en baisse modérée : situation maîtrisée mais à surveiller",
      "recommendation": "- Suivre l’évolution par rapport aux benchmarks du secteur.\n-  Identifier les services moins performants",
      "severite": "warning",
      "color": "#FFA500",
      "type": "Diagnostic General"
    },
    {
      "id": "c2ab0fe1-7e60-4256-bc82-3817cca7ed09",
      "minValue": 400000,
      "maxValue": null,
      "condition": "greater",
      "interpretations": "Ratio élevé .",
      "description": "Ratio élevé: bonne performance du personnel, bonne gestion des ressources humaines",
      "recommendation": "Continuer à investir dans la formation et les outils numériques pour améliorer l'efficacité",
      "severite": "good",
      "color": "#bde5bd",
      "type": "Analyse Financiere"
    }
  ],
  "couv_creances": [
    {
      "id": "a19409c4-feea-4ac4-b0bd-a86bbd2f0e23",
      "minValue": null,
      "maxValue": 80,
      "condition": "less",
      "interpretations": "Faible couverture, situation risquée",
      "description": "Les dépôts ne suffisent pas à couvrir les créances, ce qui augmente le risque d’illiquidité et de défaut.",
      "recommendation": "Augmenter la collecte de dépôts ou réduire l’exposition aux créances risquées.",
      "severite": "critical",
      "color": "#ff0000",
      "type": "Diagnostic General"
    },
    {
      "id": "911af4b8-61c7-40ae-86c3-d6ffff2bea84",
      "minValue": 80,
      "maxValue": 100,
      "condition": "between",
      "interpretations": "Couverture insuffisante mais stabilisée",
      "description": "Situation sous contrôle mais fragile. Faible marge de sécurité sur les créances.",
      "recommendation": "Optimiser les conditions de crédit et renforcer les garanties ou provisions.",
      "severite": "warning",
      "color": "#FFA500",
      "type": "Analyse Financiere"
    },
    {
      "id": "59a0b243-9ef7-40c0-90d6-dd5232ed1f91",
      "minValue": 100,
      "maxValue": 120,
      "condition": "between",
      "interpretations": "Couverture équilibrée, situation saine",
      "description": "Bonne couverture des créances. Le niveau des dépôts est équilibré avec celui des créances.",
      "recommendation": "Maintenir le ratio actuel tout en poursuivant une croissance contrôlée du portefeuille client.",
      "severite": "good",
      "color": "#bde5bd",
      "type": "Recommendations Strategiques"
    },
    {
      "id": "3d0723e3-766f-4e45-8ea6-076e545dbb87",
      "minValue": 120,
      "maxValue": null,
      "condition": "greater",
      "interpretations": "Couverture excédentaire, possible sous-utilisation des ressources disponibles\t",
      "description": "Excellente couverture des créances. Indique une situation solide mais peut aussi refléter une sous-utilisation des capacités de crédit.\t",
      "recommendation": "Envisager une optimisation des excédents pour générer un rendement plus élevé (placements, crédit à faible risque).\t",
      "severite": "excellent",
      "color": "#00a500",
      "type": "Recommandations Operationnelles"
    }
  ],
  "creances_risque": [
    {
      "id": "dd62ad40-79ce-4a62-a555-6f9602139a3d",
      "minValue": 24,
      "maxValue": null,
      "condition": "greater",
      "interpretations": "Niveau élevé de créances à risque",
      "description": "Forte exposition au risque de non-remboursement. Cela peut entraîner des pertes financières importantes pour la banque.\t",
      "recommendation": "Renforcer les provisions, réduire l’exposition aux crédits risqués et revoir les conditions d’octroi.\t",
      "severite": "critical",
      "color": "#ff0000",
      "type": "Diagnostic General"
    },
    {
      "id": "9a46586d-26ea-4c16-b0a8-fbbd52aaecd4",
      "minValue": 15,
      "maxValue": 25,
      "condition": "between",
      "interpretations": "Taux de créances à surveiller",
      "description": "Risque modéré. Le portefeuille contient une part non négligeable de créances incertaines.",
      "recommendation": "Renforcer le suivi des débiteurs et adopter une politique de crédit plus sélective.\t",
      "severite": "warning",
      "color": "#FFA500",
      "type": "Analyse Financiere"
    },
    {
      "id": "2a27042a-04d4-493d-bae5-f2f50327c868",
      "minValue": 5,
      "maxValue": 15,
      "condition": "between",
      "interpretations": "Taux raisonnable de créances à risque",
      "description": "Le risque reste maîtrisé. Le portefeuille est relativement sain.",
      "recommendation": "Poursuivre les efforts de surveillance et de contrôle des engagements.\t",
      "severite": "good",
      "color": "#bde5bd",
      "type": "Recommendations Strategiques"
    },
    {
      "id": "2c6237f9-c2fa-4c40-9b08-5084903c3ee7",
      "minValue": null,
      "maxValue": 5,
      "condition": "less",
      "interpretations": "Portefeuille de créances de qualité",
      "description": "Très faible exposition au risque. Répartition saine des crédits, excellente gestion du risque client.",
      "recommendation": "Maintenir les procédures rigoureuses d’analyse et de gestion du crédit.",
      "severite": "excellent",
      "color": "#00a500",
      "type": "Recommendations Strategiques"
    }
  ],
  "prod_agent_credit": [
    {
      "id": "d4e2b6c5-7d4a-40ff-9f50-89249b7b1354",
      "minValue": null,
      "maxValue": 2000000,
      "condition": "less",
      "interpretations": "\tRisque de crédit maîtrisé",
      "description": "\tL’agent gère un portefeuille limité, ce qui réduit le risque de non-remboursement.",
      "recommendation": "Peut refléter prudence ou sous-utilisation de la capacité commerciale.",
      "severite": "warning",
      "color": "#bde5bd",
      "type": "Analyse Financiere"
    },
    {
      "id": "c21bc4fd-26bc-4ff9-ae9c-a06c0897cd60",
      "minValue": 2000000,
      "maxValue": 4000000,
      "condition": "between",
      "interpretations": "\tProductivité équilibrée",
      "description": "Le niveau de crédit confié par agent reste raisonnable.",
      "recommendation": "-Maintenir un suivi mensuel de la qualité du portefeuille (NPL, retard).\n-Offrir des incitations à la vente croisée (assurances, dépôts) pour diversifier les revenus.\n-Renforcer les formations en gestion du risque pour conserver la qualité des encours.",
      "severite": "warning",
      "color": "#FFA500",
      "type": "Analyse Financiere"
    },
    {
      "id": "970419c1-ce5a-406e-aba8-68f2ead7c4ef",
      "minValue": 4000000,
      "maxValue": null,
      "condition": "greater",
      "interpretations": "Surcharge de risque par agent",
      "description": "Portefeuille de crédit important pour chaque agent, exposant la banque à un risque accru de défaut.",
      "recommendation": "-Rééquilibrer la répartition des encours entre agents ou équipes spécialisées.\n-Mettre en place des limites internes par agent et par secteur d’activité.\n- Intensifier les contrôles post‑octroi : scoring, visites terrain, early warning systems.\n- Privilégier la récupération de garanties et la réduction des expositions les plus risquées.",
      "severite": "warning",
      "color": "#ff0000",
      "type": "Analyse Financiere"
    }
  ],
  "prod_agence_pnb": [
    {
      "id": "c2bec1d3-6c8f-4d63-bf71-e2c1d06e7665",
      "minValue": 600000,
      "maxValue": null,
      "condition": "greater",
      "interpretations": "Très bonne productivité",
      "description": "Chaque agence génère une valeur élevée, efficacité forte et bonne performance commerciale.",
      "recommendation": "Maintenir les bonnes pratiques, envisager des investissements pour renforcer cette dynamique.",
      "severite": "excellent",
      "color": "#bde5bd",
      "type": "Recommendations Strategiques"
    },
    {
      "id": "2c915777-5ae0-4c1b-a3ef-08a60591f344",
      "minValue": 300000,
      "maxValue": 600000,
      "condition": "between",
      "interpretations": "Productivité moyenne",
      "description": "Valeur correcte, les agences sont généralement rentables mais peuvent progresser.",
      "recommendation": "Optimiser les services, améliorer la formation des équipes commerciales.",
      "severite": "good",
      "color": "#FFA500",
      "type": "Recommendations Strategiques"
    },
    {
      "id": "badff465-0f63-407b-80af-880ab367b706",
      "minValue": null,
      "maxValue": 300000,
      "condition": "less",
      "interpretations": "Faible productivité",
      "description": "Les agences génèrent peu de valeur, rentabilité faible ou inefficace.",
      "recommendation": "Analyser les causes : revoir la stratégie commerciale, réduire les coûts, envisager des regroupements ou fermetures.",
      "severite": "warning",
      "color": "#ff0000",
      "type": "Recommendations Strategiques"
    }
  ],
  "rent_commerciale": [
    {
      "id": "7a6d3348-2cbc-447a-add1-76739cddb5eb",
      "minValue": 15,
      "maxValue": null,
      "condition": "greater",
      "interpretations": "Très bonne rentabilité",
      "description": "Forte capacité à transformer les revenus en bénéfices nets.",
      "recommendation": "Maintenir la stratégie et renforcer la croissance.",
      "severite": "excellent",
      "color": "#bde5bd",
      "type": "Recommendations Strategiques"
    },
    {
      "id": "0b964a55-16fa-41ad-abe7-c2c42d801786",
      "minValue": 8,
      "maxValue": 15,
      "condition": "between",
      "interpretations": "Rentabilité correcte",
      "description": "Rentabilité acceptable, marge de progression possible",
      "recommendation": "Améliorer la gestion des coûts et optimiser les revenus.",
      "severite": "good",
      "color": "#FFA500",
      "type": "Recommendations Strategiques"
    },
    {
      "id": "b4684f1b-4f73-4366-9fd2-da5d26dc1fa9",
      "minValue": null,
      "maxValue": 8,
      "condition": "less",
      "interpretations": "Faible rentabilité",
      "description": "Faible conversion des revenus en bénéfices, risques pour la pérennité.",
      "recommendation": "Revoir la politique commerciale, réduire les charges.",
      "severite": "warning",
      "color": "#ff0000",
      "type": "Recommendations Strategiques"
    }
  ],
  "rotation_capitaux": [
    {
      "id": "2bbdd13b-06c0-4097-9629-82dcac021235",
      "minValue": 0,
      "maxValue": null,
      "condition": "greater",
      "interpretations": "Forte rotation",
      "description": "Bonne utilisation des actifs, génération élevée de revenus.",
      "recommendation": "Poursuivre la stratégie d’optimisation des actifs.",
      "severite": "excellent",
      "color": "#bde5bd",
      "type": "Analyse Financiere"
    },
    {
      "id": "d953edf3-32fc-45ff-ba65-4849ea981a8e",
      "minValue": 40,
      "maxValue": 70,
      "condition": "between",
      "interpretations": "Rotation modérée",
      "description": "Utilisation correcte des actifs, marge d’amélioration possible.",
      "recommendation": "Optimiser la gestion des actifs, renforcer le rendement.",
      "severite": "good",
      "color": "#FFA500",
      "type": "Analyse Financiere"
    },
    {
      "id": "18b996e3-39ea-4310-a83e-b0e1cd67518d",
      "minValue": null,
      "maxValue": 40,
      "condition": "less",
      "interpretations": "Faible rotation",
      "description": "Sous-utilisation des actifs, revenus faibles par rapport aux actifs.",
      "recommendation": "Revoir la politique d’investissement et d’allocation des actifs.",
      "severite": "warning",
      "color": "#ff0000",
      "type": "Analyse Financiere"
    }
  ],
  "rent_economique": [
    {
      "id": "a9fb9400-bb50-4770-b55e-bd92b3a8384a",
      "minValue": 1.5,
      "maxValue": 0.15,
      "condition": "greater",
      "interpretations": "Bonne utilisation des ressources",
      "description": "La banque génère efficacement du profit à partir de ses actifs totaux.",
      "recommendation": "Confirme une stratégie bien alignée sur la rentabilité globale.",
      "severite": "good",
      "color": "#bde5bd",
      "type": "Analyse Financiere"
    },
    {
      "id": "7cdadccf-1858-4415-a8f3-f8344f446b8b",
      "minValue": 0.5,
      "maxValue": 1.5,
      "condition": "between",
      "interpretations": "Rentabilité modérée",
      "description": "Le rendement des actifs est correct mais reste inférieur aux standards sectoriels.",
      "recommendation": "Peut être toléré en période de repositionnement ou d’investissement massif.",
      "severite": "warning",
      "color": "#FFA500",
      "type": "Analyse Financiere"
    },
    {
      "id": "5a911a5a-854c-4037-984e-59818e0ce0b7",
      "minValue": null,
      "maxValue": 0.5,
      "condition": "less",
      "interpretations": "Faible rentabilité des ressources mobilisées",
      "description": "L’activité économique ne génère presque aucun profit par rapport aux ressources investies.",
      "recommendation": "Risque de sous-performance chronique. Nécessite un plan stratégique de redressement.",
      "severite": "critical",
      "color": "#ff0000",
      "type": "Analyse Financiere"
    }
  ],
  "rtb": [
    {
      "id": "0aedebdb-c280-472b-bf9a-b30ef0940d8d",
      "minValue": null,
      "maxValue": 65,
      "condition": "less",
      "interpretations": "Faible rendement",
      "description": "Le PNB représente une faible part des produits bancaires. Cela indique une dépendance à des revenus non durables ou une marge d’intermédiation réduite.",
      "recommendation": "- Revoir la politique de tarification des services.\n- Diversifier les produits à forte marge.\n- Analyser les sources de revenus pour améliorer la rentabilité opérationnelle.",
      "severite": "critical",
      "color": "#ff0000",
      "type": "Analyse Financiere"
    },
    {
      "id": "3df97547-454a-4461-a7d3-6adf8903aa17",
      "minValue": 65,
      "maxValue": 80,
      "condition": "between",
      "interpretations": "Rendement moyen",
      "description": "Rendement acceptable. La banque est relativement équilibrée sur le plan opérationnel, mais des gains d’efficacité sont encore possibles.",
      "recommendation": "- Optimiser les processus internes pour réduire les coûts.\n- Encourager les produits à fort PNB.\n- Automatiser les fonctions peu rentables.\t",
      "severite": "warning",
      "color": "#FFA500",
      "type": "Analyse Financiere"
    },
    {
      "id": "ed007fa6-01a5-4e0a-a1e4-636acb5bd618",
      "minValue": 80,
      "maxValue": null,
      "condition": "greater",
      "interpretations": "Bon rendement",
      "description": "Excellent équilibre technique. Le PNB représente une part importante des revenus, ce qui reflète une bonne maîtrise opérationnelle.",
      "recommendation": "- Maintenir la structure actuelle.\n- Consolider les revenus récurrents.\n- Préserver la qualité des services offerts.",
      "severite": "good",
      "color": "#bde5bd",
      "type": "Analyse Financiere"
    }
  ],
  "marge_interet": [
    {
      "id": "3aedff40-664d-46aa-a4d8-d4eaaee73a53",
      "minValue": null,
      "maxValue": 50,
      "condition": "less",
      "interpretations": "Faible rentabilité des activités d’intermédiation",
      "description": "Les revenus d’intérêts ne suffisent pas à couvrir les charges. Forte dépendance aux autres produits.",
      "recommendation": "Risque de pression sur les marges, peut affecter la stabilité à long terme.",
      "severite": "critical",
      "color": "#ff0000",
      "type": "Analyse Financiere"
    },
    {
      "id": "0a802c36-8fda-4a22-bedf-c46600c6d3cf",
      "minValue": 50,
      "maxValue": 70,
      "condition": "between",
      "interpretations": "Rentabilité modérée des opérations d’intérêt",
      "description": "L’activité d’intermédiation est modérément rentable, mais des ajustements peuvent être nécessaires.",
      "recommendation": "Attention aux hausses de taux ou à la concurrence sur les marges.",
      "severite": "warning",
      "color": "#FFA500",
      "type": "Analyse Financiere"
    },
    {
      "id": "2abaa0d6-1431-40d0-b415-fcd337525d1f",
      "minValue": 70,
      "maxValue": null,
      "condition": "greater",
      "interpretations": "Excellente rentabilité sur les intérêts",
      "description": "La banque gère efficacement la transformation de ses ressources en produits rentables.",
      "recommendation": "Bonne couverture des frais fixes et stabilité de la performance globale.",
      "severite": "good",
      "color": "#bde5bd",
      "type": "Analyse Financiere"
    }
  ],
  "rent_financiere": [
    {
      "id": "ffe5cdb4-1554-4bec-9869-d9ff7982695e",
      "minValue": null,
      "maxValue": 5,
      "condition": "less",
      "interpretations": "Faible rentabilité",
      "description": "La banque a une capacité limitée à générer des profits à partir de ses fonds propres. Cela peut indiquer une mauvaise gestion, une faible performance opérationnelle ou une sous-capitalisation.",
      "recommendation": "- Revoir la stratégie de placement et de gestion des actifs.\n- Analyser les charges pour détecter les sources de pertes.\n- Renforcer le contrôle interne.",
      "severite": "critical",
      "color": "#ff0000",
      "type": "Analyse Financiere"
    },
    {
      "id": "b10e1ca0-f614-438c-b2fe-de7f017a4290",
      "minValue": 5,
      "maxValue": 10,
      "condition": "between",
      "interpretations": " Acceptable / Moyenne",
      "description": "Rentabilité modérée, mais pouvant être améliorée. La banque est dans une zone de performance tolérable mais non optimale.",
      "recommendation": "- Poursuivre l'amélioration de l'efficacité opérationnelle.\n- Optimiser les revenus non financiers.\n- Réaliser un benchmark avec le secteur.",
      "severite": "warning",
      "color": "#FFA500",
      "type": "Analyse Financiere"
    },
    {
      "id": "d4ffb48e-89a2-4cec-b60d-5fdfb9057dc6",
      "minValue": 10,
      "maxValue": null,
      "condition": "greater",
      "interpretations": "Bonne rentabilité",
      "description": "L’institution utilise efficacement ses capitaux propres pour générer des bénéfices. Elle a une position financière solide et un bon potentiel de croissance.",
      "recommendation": "- Consolider les pratiques actuelles.\n- Réinvestir les excédents pour croissance.\n- Maintenir une gouvernance rigoureuse.",
      "severite": "warning",
      "color": "#bde5bd",
      "type": "Analyse Financiere"
    }

  ],
  "prod_agence_depot": [
    {
      "id": "4c79af2b-470c-44f9-9dba-ca72a98f0795",
      "minValue": null,
      "maxValue": 2000000,
      "condition": "less",
      "interpretations": "Faible capacité de mobilisation",
      "description": "\tLe volume de dépôts collecté par l’agence est insuffisant. Cela peut indiquer une sous-performance, une mauvaise implantation ou une faible densité commerciale.",
      "recommendation": "Revoir l’attractivité commerciale et la couverture de la zone géographique.",
      "severite": "critical",
      "color": "#ff0000",
      "type": "Analyse Financiere"
    },
    {
      "id": "fb82c5f5-080e-48a7-af28-8651eee8ec2e",
      "minValue": 2000000,
      "maxValue": 4000000,
      "condition": "between",
      "interpretations": "\tProductivité moyenne, améliorable",
      "description": "Le rendement de l’agence est acceptable, mais laisse apparaître une marge de progression.",
      "recommendation": "Optimiser la performance à travers des campagnes ciblées et une révision des objectifs.",
      "severite": "warning",
      "color": "#FFA500",
      "type": "Analyse Financiere"
    },
    {
      "id": "2862c75e-6a64-4bb0-9ac2-ca0d219fd0f3",
      "minValue": 4000000,
      "maxValue": null,
      "condition": "greater",
      "interpretations": "bonne performance commerciale",
      "description": "L’agence mobilise une part importante des dépôts. Cela reflète un bon positionnement, une stratégie commerciale efficace et une clientèle fidèle.",
      "recommendation": "Maintenir les bonnes pratiques, les dupliquer dans les agences moins performantes.",
      "severite": "good",
      "color": "#bde5bd",
      "type": "Analyse Financiere"
    }
  ]
}