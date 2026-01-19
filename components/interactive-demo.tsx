"use client";

import { RadarChart } from "@/components/radar-chart";
import { ScoreGauge } from "@/components/score-gauge";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  HoverCard,
  HoverCardContent,
  HoverCardTrigger,
} from "@/components/ui/hover-card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Progress } from "@/components/ui/progress";
import { ScrollArea } from "@/components/ui/scroll-area";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import {
  calculateAllScores,
  defaultAccountValues,
  type AccountValues,
  type Axe,
} from "@/lib/calculations";
import { interpretations } from "@/lib/interpretations-data";
import {
  AlertCircle,
  BarChart3,
  ChevronDown,
  ChevronUp,
  RefreshCw,
  Settings,
  Target,
  TrendingUp,
} from "lucide-react";
import { useMemo, useState, useRef } from "react";

export function InteractiveDemo() {
  const [accountValues, setAccountValues] =
    useState<AccountValues>(defaultAccountValues);
  const [isComptesOpen, setIsComptesOpen] = useState(false);
  const [isBreakthroughOpen, setIsBreakthroughOpen] = useState(false);
  const demoSectionRef = useRef<HTMLDivElement>(null);

  const scores = useMemo(
    () => calculateAllScores(accountValues),
    [accountValues],
  );

  const handleValueChange = (key: keyof AccountValues, value: string) => {
    const numValue = Number.parseFloat(value) || 0;
    setAccountValues((prev) => ({ ...prev, [key]: numValue }));
  };

  const resetToDefaults = () => {
    setAccountValues(defaultAccountValues);
  };

  const scrollToDemo = () => {
    demoSectionRef.current?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  const getScoreColor = (score: number) => {
    if (score >= 7.5) return "text-emerald-500";
    if (score >= 5) return "text-amber-500";
    return "text-red-500";
  };

  const getScoreGradient = (score: number) => {
    if (score >= 7.5) return "from-emerald-500/20 to-emerald-500/5";
    if (score >= 5) return "from-amber-500/20 to-amber-500/5";
    return "from-red-500/20 to-red-500/5";
  };

  const getScoreBadge = (score: number) => {
    if (score >= 7.5)
      return (
        <Badge className="bg-gradient-to-r from-emerald-500 to-emerald-600 text-white border-0 shadow-lg shadow-emerald-500/25">
          Excellent
        </Badge>
      );
    if (score >= 5)
      return (
        <Badge className="bg-gradient-to-r from-amber-500 to-amber-600 text-white border-0 shadow-lg shadow-amber-500/25">
          Attention
        </Badge>
      );
    return (
      <Badge className="bg-gradient-to-r from-red-500 to-red-600 text-white border-0 shadow-lg shadow-red-500/25">
        Critique
      </Badge>
    );
  };

  const getSeverityStyle = (severite?: string) => {
    switch (severite) {
      case "excellent":
        return {
          bg: "bg-emerald-500/10",
          border: "border-emerald-500/30",
          text: "text-emerald-600",
        };
      case "good":
        return {
          bg: "bg-amber-500/10",
          border: "border-amber-500/30",
          text: "text-amber-600",
        };
      case "warning":
        return {
          bg: "bg-amber-500/10",
          border: "border-amber-500/30",
          text: "text-amber-600",
        };
      case "critical":
        return {
          bg: "bg-red-500/10",
          border: "border-red-500/30",
          text: "text-red-600",
        };
      default:
        return {
          bg: "bg-muted/50",
          border: "border-border",
          text: "text-foreground",
        };
    }
  };

  const globalScoreNormalized = (scores.globalScore / 10) * 100;

  const getInterpretation = (instrumentId: string, value: number) => {
    const rules = interpretations[instrumentId];
    if (!rules) return null;

    return rules.find((rule) => {
      if (rule.condition === "between") {
        const min = rule.minValue;
        const max = rule.maxValue;
        if (min !== null && max !== null) return value >= min && value <= max;
        if (min !== null) return value >= min;
        if (max !== null) return value <= max;
        return false;
      }

      if (rule.condition === "greater") {
        return value >= (rule.minValue ?? -Infinity);
      }

      if (rule.condition === "less") {
        return value <= (rule.maxValue ?? Infinity);
      }

      return false;
    });
  };

  const getAxeRecommendations = (axe: Axe) => {
    const recommendations: string[] = [];

    axe.themes.forEach((theme) => {
      theme.instruments.forEach((inst) => {
        const interpretation = getInterpretation(inst.id, inst.value);
        if (
          interpretation &&
          (interpretation.severite === "critical" ||
            interpretation.severite === "warning")
        ) {
          recommendations.push(
            `${inst.name}: ${interpretation.recommendation}`,
          );
        }
      });
    });

    return recommendations;
  };

  // Prepare radar chart data with interpretations
  const getRadarData = (axe: Axe) => {
    return axe.themes.map((theme) => {
      // Get the first instrument's interpretation for the theme summary
      const firstInst = theme.instruments[0];
      const interp = firstInst
        ? getInterpretation(firstInst.id, firstInst.value)
        : null;
      let color = null;
      if (theme.score >= 7.5)
        color = "#10b981"; // green
      else if (theme.score >= 5)
        color = "#f59e0b"; // amber
      else color = "#ef4444"; // red
      return {
        id: theme.id,
        name: theme.name,
        score: theme.score,
        interpretation:
          interp?.interpretations || `Score: ${theme.score.toFixed(1)}/10`,
        recommendation: interp?.recommendation || "",
        color: color,
        severite: interp?.severite,
      };
    });
  };

  return (
    <div className="space-y-8" ref={demoSectionRef}>
      {/* Header Actions */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div>
            <h2 className="text-2xl font-bold">Tableau de Bord Financier</h2>
            <p className="text-sm text-muted-foreground">
              Analyse en temps réel
            </p>
          </div>
        </div>
      </div>

      <div className="space-y-8 relative">
        {/* Sticky Modifier les Comptes Button - Only sticky within this section */}
        <div className="fixed top-4 right-4 z-50 float-right">
          <Sheet open={isComptesOpen} onOpenChange={setIsComptesOpen}>
            <SheetTrigger asChild>
              <Button
                size="lg"
                onClick={scrollToDemo}
                className="gap-2 bg-gradient-to-r from-violet-600 to-purple-600 hover:from-violet-700 hover:to-purple-700 text-white shadow-xl shadow-violet-500/25 backdrop-blur-sm border-0 rounded-full px-6 py-3"
              >
                <Settings className="h-5 w-5" />
                Modifier les Comptes
              </Button>
            </SheetTrigger>
            <SheetContent
              side="right"
              className="w-full sm:max-w-xl overflow-y-auto py-0 px-6 bg-background/95 backdrop-blur-xl"
            >
              <SheetHeader className="py-6 border-b">
                <SheetTitle className="text-2xl flex items-center gap-2">
                  <Settings className="h-5 w-5 text-muted-foreground" />
                  Valeurs des Comptes
                </SheetTitle>
                <SheetDescription>
                  Modifiez les valeurs pour observer l'impact instantané sur
                  tous les indicateurs
                </SheetDescription>
              </SheetHeader>
              <div className="mt-6 space-y-6 pb-8">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={resetToDefaults}
                  className="w-full gap-2 bg-background/50"
                >
                  <RefreshCw className="h-4 w-4" />
                  Réinitialiser aux valeurs par défaut
                </Button>
                <div className="grid gap-4">
                  {Object.entries(accountValues).map(([key, value]) => (
                    <div
                      key={key}
                      className="space-y-2 p-3 rounded-lg bg-muted/30 border border-border/50"
                    >
                      <Label htmlFor={key} className="text-sm font-medium">
                        {key.replace(/_/g, " ")}
                      </Label>
                      <Input
                        id={key}
                        type="number"
                        value={value}
                        onChange={(e) =>
                          handleValueChange(
                            key as keyof AccountValues,
                            e.target.value,
                          )
                        }
                        className="font-mono text-sm h-10 bg-background/50"
                      />
                    </div>
                  ))}
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
        {/* Global Score Hero Section */}
        <div className="grid gap-6 lg:grid-cols-3">
          {/* Global Score Card - Prominent */}
          <Card className="lg:col-span-1 border-0 bg-linear-to-br from-slate-900 via-slate-800 to-slate-900 text-white overflow-hidden relative">
            <div className="absolute inset-0 bg-linear-to-br from-violet-600/20 via-transparent to-purple-600/20" />
            <div className="absolute top-0 right-0 w-32 h-32 bg-linear-to-br from-violet-500/30 to-transparent rounded-full blur-2xl" />
            <CardHeader className="relative">
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="text-2xl font-bold text-white">
                    Score Global
                  </CardTitle>
                  <CardDescription className="text-slate-300 mt-1">
                    Santé financière
                  </CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent className="relative flex flex-col items-center justify-center py-6">
              <ScoreGauge score={globalScoreNormalized} />
              <div className="mt-4">{getScoreBadge(scores.globalScore)}</div>
            </CardContent>
          </Card>

          {/* Quick Stats Cards */}
          <Card className="lg:col-span-2 border border-border/50 bg-linear-to-br from-background to-muted/20 backdrop-blur-sm">
            <CardHeader>
              <CardTitle className="text-xl flex items-center gap-2">
                Statistiques Rapides
              </CardTitle>
              <CardDescription>
                Vue d'ensemble de la performance
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4 grid-cols-2">
                <div className="p-4 rounded-xl bg-linear-to-br from-slate-500/10 to-slate-500/5 border border-slate-500/20">
                  <div className="flex items-center gap-2 mb-2">
                    <Target className="h-5 w-5 text-slate-500" />
                    <p className="text-sm font-medium text-muted-foreground">
                      Instruments
                    </p>
                  </div>
                  <p className="text-4xl font-bold">19</p>
                  <p className="text-sm text-muted-foreground mt-1">
                    2 axes, 10 thèmes
                  </p>
                </div>
                <div className="p-4 rounded-xl bg-linear-to-br from-emerald-500/10 to-emerald-500/5 border border-emerald-500/20">
                  <div className="flex items-center gap-2 mb-2">
                    <TrendingUp className="h-5 w-5 text-emerald-500" />
                    <p className="text-sm font-medium text-muted-foreground">
                      Excellents
                    </p>
                  </div>
                  <p className="text-4xl font-bold text-emerald-600">
                    {
                      scores.axes
                        .flatMap((a) => a.themes)
                        .filter((t) => t.score >= 7.5).length
                    }
                  </p>
                  <p className="text-sm text-muted-foreground mt-1">
                    Score ≥ 7.5/10
                  </p>
                </div>
                <div className="p-4 rounded-xl bg-gradient-to-br from-amber-500/10 to-amber-500/5 border border-amber-500/20">
                  <div className="flex items-center gap-2 mb-2">
                    <BarChart3 className="h-5 w-5 text-amber-500" />
                    <p className="text-sm font-medium text-muted-foreground">
                      Attention
                    </p>
                  </div>
                  <p className="text-4xl font-bold text-amber-600">
                    {
                      scores.axes
                        .flatMap((a) => a.themes)
                        .filter((t) => t.score >= 5 && t.score < 7.5).length
                    }
                  </p>
                  <p className="text-sm text-muted-foreground mt-1">
                    Score 5-7.5/10
                  </p>
                </div>
                <div className="p-4 rounded-xl bg-gradient-to-br from-red-500/10 to-red-500/5 border border-red-500/20">
                  <div className="flex items-center gap-2 mb-2">
                    <AlertCircle className="h-5 w-5 text-red-500" />
                    <p className="text-sm font-medium text-muted-foreground">
                      Critique
                    </p>
                  </div>
                  <p className="text-4xl font-bold text-red-600">
                    {
                      scores.axes
                        .flatMap((a) => a.themes)
                        .filter((t) => t.score < 5).length
                    }
                  </p>
                  <p className="text-sm text-muted-foreground mt-1">
                    Score {"<"} 5/10
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Radar Charts Section */}
        <div className="grid gap-6 lg:grid-cols-2">
          {scores.axes.map((axe, idx) => {
            const radarColor = idx === 0 ? "#f59e0b" : "#10b981";
            return (
              <Card
                key={axe.id}
                className={`border border-border/50 bg-gradient-to-br ${idx === 0 ? "from-amber-500/5 to-orange-500/5" : "from-emerald-500/5 to-teal-500/5"} backdrop-blur-sm overflow-hidden relative`}
              >
                <div
                  className={`absolute top-0 right-0 w-40 h-40 ${idx === 0 ? "bg-amber-500/10" : "bg-emerald-500/10"} rounded-full blur-3xl`}
                />
                <CardHeader className="relative">
                  <div className="flex items-center justify-between">
                    <div>
                      <CardTitle className="text-2xl font-bold">
                        {axe.name}
                      </CardTitle>
                      <div className="flex items-center gap-3 mt-2">
                        <span
                          className={`text-4xl font-bold ${getScoreColor(axe.score)}`}
                        >
                          {axe.score.toFixed(1)}
                        </span>
                        <span className="text-base text-muted-foreground">
                          /10
                        </span>
                        {getScoreBadge(axe.score)}
                      </div>
                    </div>
                    <div
                      className={`h-12 w-12 rounded-xl ${idx === 0 ? "bg-amber-500/20" : "bg-emerald-500/20"} flex items-center justify-center`}
                    >
                      <Target
                        className={`h-6 w-6 ${idx === 0 ? "text-amber-500" : "text-emerald-500"}`}
                      />
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="flex items-center justify-center py-6 relative">
                  <RadarChart
                    themes={getRadarData(axe)}
                    color={radarColor}
                    title=""
                  />
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Detailed Axes Breakdown */}
        <div className="space-y-6">
          <div className="flex items-center justify-between flex-wrap gap-4">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-amber-500 to-orange-600 flex items-center justify-center shadow-lg shadow-amber-500/25">
                <Target className="h-5 w-5 text-white" />
              </div>
              <div>
                <h2 className="text-2xl font-bold">
                  Analyse Détaillée par Axe
                </h2>
              </div>
            </div>
            <div className="flex gap-2">
              <Button
                onClick={() => setIsBreakthroughOpen(true)}
                size="lg"
                className="gap-2 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 shadow-lg shadow-emerald-500/25 text-white border-0"
              >
                📊 Voir l'Analyse Complète
              </Button>
            </div>
          </div>

          <div className="grid gap-6 lg:grid-cols-2 ">
            {scores.axes.map((axe) => (
              <Card
                key={axe.id}
                className={`border border-border/50 bg-linear-to-br ${getScoreGradient(axe.score)} backdrop-blur-sm transition-all duration-300 hover:shadow-xl`}
              >
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <HoverCard>
                        <HoverCardTrigger asChild>
                          <span className="cursor-help">
                            <CardTitle className="text-2xl hover:text-primary transition-colors">
                              {axe.name}
                            </CardTitle>
                          </span>
                        </HoverCardTrigger>
                        <HoverCardContent className="w-96 bg-popover/95 backdrop-blur-xl border-border/50">
                          <div className="space-y-3">
                            <div className="flex items-center gap-2">
                              <h4 className="text-base font-bold">
                                Suggestions d'amélioration
                              </h4>
                            </div>
                            <p className="text-base text-muted-foreground">
                              Basé sur les indicateurs de l'axe {axe.name}:
                            </p>
                            <ul className="space-y-2">
                              {getAxeRecommendations(axe)
                                .slice(0, 3)
                                .map((rec, i) => (
                                  <li
                                    key={`rec-${axe.id}-${i}`}
                                    className={`text-base p-3 border border-border/50 bg-linear-to-br ${getScoreGradient(axe.score)} backdrop-blur-sm rounded-lg text-white font-medium`}
                                  >
                                    💡 {rec}
                                  </li>
                                ))}
                              {getAxeRecommendations(axe).length === 0 && (
                                <li className="text-base p-3 rounded-lg bg-emerald-500 border-2 border-emerald-600 text-white font-medium">
                                  ✨ Aucune recommandation critique. Excellente
                                  performance !
                                </li>
                              )}
                            </ul>
                          </div>
                        </HoverCardContent>
                      </HoverCard>

                      <div className="flex items-center gap-3 mt-3">
                        <span
                          className={`text-4xl font-bold ${getScoreColor(axe.score)}`}
                        >
                          {axe.score.toFixed(1)}
                        </span>
                        <span className="text-base text-muted-foreground">
                          /10
                        </span>
                        {getScoreBadge(axe.score)}
                      </div>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="h-2 rounded-full bg-muted/50 overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all duration-500 ${axe.score >= 7.5 ? "bg-gradient-to-r from-emerald-400 to-emerald-600" : axe.score >= 5 ? "bg-gradient-to-r from-amber-400 to-amber-600" : "bg-gradient-to-r from-red-400 to-red-600"}`}
                      style={{ width: `${(axe.score / 10) * 100}%` }}
                    />
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Full Recommendations Sheet */}
        <Sheet open={isBreakthroughOpen} onOpenChange={setIsBreakthroughOpen}>
          <SheetContent
            side="bottom"
            className="h-[90vh] bg-background/98 backdrop-blur-xl p-8 border-t-4 border-gradient-to-r from-amber-500 to-emerald-500"
          >
            <SheetHeader className="border-b pb-6 mb-6">
              <div className="flex items-center gap-4">
                <div className="h-12 w-12 rounded-xl bg-gradient-to-br from-amber-500 to-orange-600 flex items-center justify-center shadow-lg shadow-amber-500/25">
                  <Target className="h-6 w-6 text-white" />
                </div>
                <div>
                  <SheetTitle className="text-2xl font-bold bg-gradient-to-r from-amber-600 to-emerald-600 bg-clip-text text-transparent">
                    Analyse Détaillée & Recommandations Stratégiques
                  </SheetTitle>
                  <SheetDescription className="text-base mt-1">
                    Examen approfondi de tous les indicateurs avec conseils
                    personnalisés
                  </SheetDescription>
                </div>
              </div>
            </SheetHeader>
            <ScrollArea className="h-[calc(100%-120px)] py-4 pr-6">
              <div className="grid gap-10 md:grid-cols-2">
                {scores.axes.map((axe, axeIdx) => (
                  <div key={axe.id} className="space-y-6">
                    <div
                      className={`flex items-center gap-4 p-6 rounded-2xl bg-gradient-to-r ${axeIdx === 0 ? "from-amber-500/15 to-orange-500/10 border-amber-500/30" : "from-emerald-500/15 to-teal-500/10 border-emerald-500/30"} border-2 shadow-lg backdrop-blur-sm`}
                    >
                      <div
                        className={`h-14 w-14 rounded-xl ${axeIdx === 0 ? "bg-gradient-to-br from-amber-500 to-orange-600 shadow-lg shadow-amber-500/25" : "bg-gradient-to-br from-emerald-500 to-teal-600 shadow-lg shadow-emerald-500/25"} flex items-center justify-center`}
                      >
                        <Target className="h-7 w-7 text-white" />
                      </div>
                      <div className="flex-1">
                        <h3 className="text-2xl font-bold">{axe.name}</h3>
                        <div className="flex items-center gap-3 mt-2">
                          <span
                            className={`text-xl font-bold ${getScoreColor(axe.score)}`}
                          >
                            {axe.score.toFixed(1)}/10
                          </span>
                          {getScoreBadge(axe.score)}
                        </div>
                      </div>
                    </div>

                    <div className="space-y-8">
                      {axe.themes.map((theme) => (
                        <div key={theme.id} className="space-y-4">
                          <div className="flex items-center justify-between p-4 rounded-xl bg-gradient-to-r from-muted/50 to-muted/30 border border-border/50 shadow-sm">
                            <h4 className="font-bold text-xl">{theme.name}</h4>
                            <div className="flex items-center gap-2">
                              <span
                                className={`text-xl font-bold ${getScoreColor(theme.score)}`}
                              >
                                {theme.score.toFixed(1)}/10
                              </span>
                              {theme.score >= 7.5 && (
                                <span className="text-emerald-500 text-xl">
                                  ✨
                                </span>
                              )}
                              {theme.score >= 5 && theme.score < 7.5 && (
                                <span className="text-amber-500 text-xl">
                                  ⚡
                                </span>
                              )}
                              {theme.score < 5 && (
                                <span className="text-red-500 text-xl">⚠️</span>
                              )}
                            </div>
                          </div>

                          <div className="grid gap-4 pl-4">
                            {theme.instruments.map((inst) => {
                              const interp = getInterpretation(
                                inst.id,
                                inst.value,
                              );
                              const styles = getSeverityStyle(interp?.severite);
                              return (
                                <Card
                                  key={inst.id}
                                  className={`${styles.bg} border-2 ${styles.border} shadow-md hover:shadow-lg transition-all duration-200 hover:scale-[1.02]`}
                                >
                                  <CardContent className="p-5 space-y-4">
                                    <div className="flex justify-between items-start">
                                      <div className="flex-1">
                                        <p className="font-bold text-lg">
                                          {inst.name}
                                        </p>
                                        <p className="text-base text-muted-foreground font-mono mt-1 bg-muted/30 px-2 py-1 rounded">
                                          Valeur: {inst.value.toFixed(2)}
                                        </p>
                                      </div>
                                      {interp && (
                                        <Badge
                                          className={`${
                                            interp.severite === "critical"
                                              ? "bg-red-500/20 text-red-700 border-red-500/40"
                                              : interp.severite === "warning"
                                                ? "bg-amber-500/20 text-amber-700 border-amber-500/40"
                                                : "bg-emerald-500/20 text-emerald-700 border-emerald-500/40"
                                          } border-2 font-semibold`}
                                        >
                                          {interp.severite === "critical"
                                            ? "⚠️ Critique"
                                            : interp.severite === "warning"
                                              ? "⚡ Attention"
                                              : "✨ Excellent"}
                                        </Badge>
                                      )}
                                    </div>

                                    {interp && (
                                      <>
                                        <div className="p-3 rounded-lg bg-gradient-to-r from-background/80 to-background/60 border border-border/30">
                                          <p
                                            className={`text-base font-semibold ${styles.text}`}
                                          >
                                            {interp.interpretations}
                                          </p>
                                        </div>
                                        <p className="text-base text-muted-foreground leading-relaxed">
                                          {interp.description}
                                        </p>
                                        {interp.recommendation && (
                                          <div
                                            className={`mt-4 p-4 rounded-xl border-2 ${
                                              interp.severite === "critical"
                                                ? "bg-red-500 border-red-600"
                                                : interp.severite === "warning"
                                                  ? "bg-amber-500 border-amber-600"
                                                  : interp.severite === "good"
                                                    ? "bg-emerald-500 border-emerald-600"
                                                    : "bg-emerald-600 border-emerald-700"
                                            }`}
                                          >
                                            <div className="flex gap-3 items-start">
                                              <span className="text-white text-xl flex-shrink-0 mt-0.5">
                                                💡
                                              </span>
                                              <div className="space-y-1">
                                                <span className="font-bold text-white text-base block">
                                                  Conseil stratégique :
                                                </span>
                                                <span className="text-white text-base leading-relaxed">
                                                  {interp.recommendation}
                                                </span>
                                              </div>
                                            </div>
                                          </div>
                                        )}
                                      </>
                                    )}
                                    {!interp && (
                                      <div className="p-3 rounded-lg bg-muted/30 border border-dashed border-muted-foreground/30">
                                        <p className="text-base text-muted-foreground italic flex items-center gap-2">
                                          <span>📊</span>
                                          Analyse en cours - Données
                                          d'interprétation en préparation
                                        </p>
                                      </div>
                                    )}
                                  </CardContent>
                                </Card>
                              );
                            })}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </ScrollArea>
          </SheetContent>
        </Sheet>
      </div>
    </div>
  );
}
