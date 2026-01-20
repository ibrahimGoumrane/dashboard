"use client";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { InteractiveDemo } from "@/components/interactive-demo";
import {
  ArrowRight,
  BarChart3,
  TrendingUp,
  Shield,
  Zap,
  LineChart,
  Target,
} from "lucide-react";
import { Footer } from "@/components/footer";
import { SampleDownload } from "@/components/sample-download";

export default function HomePage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden border-b bg-gradient-to-br from-[#0a1628] via-[#0f2847] to-[#1a3a5c]">
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage: `url('/dashboard/abstract-financial-data-visualization-with-charts-.jpg')`,
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff08_1px,transparent_1px),linear-gradient(to_bottom,#ffffff08_1px,transparent_1px)] bg-[size:14px_24px]" />

        <div className="container relative mx-auto px-4 py-24 md:py-32">
          <div className="mx-auto max-w-4xl text-center">
            <div className="mb-8 inline-flex items-center gap-3 rounded-full border border-white/10 bg-white/5 backdrop-blur-sm px-6 py-2.5 text-xl text-white/90 font-medium">
              <span className="relative flex h-3 w-3">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#3b82f6] opacity-75"></span>
                <span className="relative inline-flex h-3 w-3 rounded-full bg-[#3b82f6]"></span>
              </span>
              Plateforme d'analyse financière nouvelle génération
            </div>
            <div className="mb-10 flex justify-center">
              <img
                src="/dashboard/financiana_logo.jpeg"
                alt="Financiana Logo"
                className="h-40 w-auto rounded-2xl shadow-2xl border-2 border-white/10"
              />
            </div>
            <h1 className="text-balance text-7xl font-bold tracking-tight md:text-9xl text-white">
              <span className="bg-gradient-to-r from-[#3b82f6] via-[#60a5fa] to-[#93c5fd] bg-clip-text text-transparent">
                Financiana
              </span>
            </h1>
            <p className="text-pretty mt-10 text-2xl text-white/70 md:text-3xl leading-relaxed max-w-3xl mx-auto">
              Évaluez la santé financière de votre institution en temps réel. 19
              instruments financiers, 10 thèmes, 2 axes stratégiques pour une
              vision complète.
            </p>
            <div className="mt-14 flex flex-col gap-4 sm:flex-row sm:justify-center">
              <Button
                size="lg"
                className="gap-3 h-16 px-14 text-2xl font-semibold bg-[#3b82f6] hover:bg-[#2563eb] text-white shadow-2xl"
                onClick={() =>
                  window.open(
                    "https://romdane.com/?page=contact&lang=fr",
                    "_blank",
                  )
                }
              >
                Demander une démonstration <ArrowRight className="h-7 w-7" />
              </Button>
            </div>

            <div className="mt-16 flex flex-wrap items-center justify-center gap-12 text-xl text-white/60">
              <div className="flex items-center gap-3">
                <Shield className="h-7 w-7" />
                <span>Conforme aux normes</span>
              </div>
              <div className="flex items-center gap-3">
                <Zap className="h-7 w-7" />
                <span>Calculs en temps réel</span>
              </div>
              <div className="flex items-center gap-3">
                <Target className="h-7 w-7" />
                <span>Recommandations expertes</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="container mx-auto px-4 py-20 md:py-28">
        <div className="mx-auto max-w-6xl">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-bold tracking-tight md:text-6xl">
              Tout pour analyser, décider, agir
            </h2>
            <p className="mt-6 text-xl text-muted-foreground max-w-2xl mx-auto">
              Une suite complète d'outils d'analyse pour transformer vos données
              en insights stratégiques
            </p>
          </div>
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            <Card className="border-2 hover:border-primary/50 transition-colors hover:shadow-lg">
              <CardHeader className="pb-4">
                <div className="mb-5 inline-flex h-16 w-16 items-center justify-center rounded-xl bg-primary/10">
                  <BarChart3 className="h-9 w-9 text-primary" />
                </div>
                <CardTitle className="text-3xl">Tableau de Bord</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-xl text-muted-foreground leading-relaxed">
                  Vue d'ensemble avec score global, statistiques clés et
                  évolution comparative secteur vs entreprise
                </p>
              </CardContent>
            </Card>

            <Card className="border-2 hover:border-primary/50 transition-colors hover:shadow-lg">
              <CardHeader className="pb-4">
                <div className="mb-5 inline-flex h-16 w-16 items-center justify-center rounded-xl bg-secondary/10">
                  <LineChart className="h-9 w-9 text-secondary" />
                </div>
                <CardTitle className="text-3xl">Analyse Détaillée</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-xl text-muted-foreground leading-relaxed">
                  Explorez chaque instrument, thème et axe avec des graphiques
                  d'évolution annuelle
                </p>
              </CardContent>
            </Card>

            <Card className="border-2 hover:border-primary/50 transition-colors hover:shadow-lg">
              <CardHeader className="pb-4">
                <div className="mb-5 inline-flex h-16 w-16 items-center justify-center rounded-xl bg-chart-2/10">
                  <TrendingUp className="h-9 w-9 text-chart-2" />
                </div>
                <CardTitle className="text-3xl">Visualisations</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-xl text-muted-foreground leading-relaxed">
                  Graphiques radar, courbes d'évolution et exports Word pour vos
                  audits professionnels
                </p>
              </CardContent>
            </Card>

            <Card className="border-2 hover:border-primary/50 transition-colors hover:shadow-lg">
              <CardHeader className="pb-4">
                <div className="mb-5 inline-flex h-16 w-16 items-center justify-center rounded-xl bg-chart-3/10">
                  <Shield className="h-9 w-9 text-chart-3" />
                </div>
                <CardTitle className="text-3xl">Gestion des Risques</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-xl text-muted-foreground leading-relaxed">
                  Identifiez les créances à risque et optimisez votre couverture
                  avec des alertes intelligentes
                </p>
              </CardContent>
            </Card>

            <Card className="border-2 hover:border-primary/50 transition-colors hover:shadow-lg">
              <CardHeader className="pb-4">
                <div className="mb-5 inline-flex h-16 w-16 items-center justify-center rounded-xl bg-chart-4/10">
                  <Target className="h-9 w-9 text-chart-4" />
                </div>
                <CardTitle className="text-3xl">Recommandations</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-xl text-muted-foreground leading-relaxed">
                  Insights d'analystes experts avec priorités, délais d'action
                  et recommandations stratégiques, opérationnelles et de risque
                </p>
              </CardContent>
            </Card>

            <Card className="border-2 hover:border-primary/50 transition-colors hover:shadow-lg">
              <CardHeader className="pb-4">
                <div className="mb-5 inline-flex h-16 w-16 items-center justify-center rounded-xl bg-chart-5/10">
                  <Zap className="h-9 w-9 text-chart-5" />
                </div>
                <CardTitle className="text-3xl">Temps Réel</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-xl text-muted-foreground leading-relaxed">
                  Calculs instantanés à la saisie avec mise à jour automatique
                  de tous les indicateurs
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Interactive Demo Section */}
      <section className="border-y bg-muted/30 py-20 md:py-28">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-7xl">
            <div className="text-center mb-16">
              <h2 className="text-5xl font-bold tracking-tight md:text-7xl">
                Démo interactive
              </h2>
              <p className="mt-8 text-2xl text-muted-foreground">
                Modifiez les valeurs comptables et observez l'impact en temps
                réel sur tous les indicateurs
              </p>
            </div>
            <InteractiveDemo />
          </div>
        </div>
      </section>

      <SampleDownload />

      <section className="container mx-auto px-4 py-20 md:py-28">
        <div className="mx-auto max-w-5xl">
          <Card className="border-2 bg-gradient-to-br from-primary/5 via-background to-secondary/5">
            <CardContent className="p-16 text-center">
              <h2 className="text-4xl font-bold tracking-tight md:text-6xl">
                Prêt à transformer votre analyse financière?
              </h2>
              <p className="mt-8 text-2xl text-muted-foreground max-w-3xl mx-auto">
                Rejoignez les institutions financières qui optimisent leur
                performance avec notre plateforme
              </p>
              <div className="mt-12 flex justify-center">
                <Button
                  size="lg"
                  className="gap-3 h-16 px-14 text-2xl"
                  onClick={() =>
                    window.open(
                      "https://romdane.com/?page=contact&lang=fr",
                      "_blank",
                    )
                  }
                >
                  Demander une démonstration <ArrowRight className="h-7 w-7" />
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      <Footer />
    </div>
  );
}
