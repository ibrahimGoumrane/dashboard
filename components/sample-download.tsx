"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Mail, CheckCircle, BarChart3, Send } from "lucide-react";
import { useState } from "react";

export function SampleDownload() {
  const [email, setEmail] = useState("");
  const [isSending, setIsSending] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [error, setError] = useState("");

  const handleSendReport = async () => {
    if (!email || !email.includes("@")) {
      setError("Veuillez saisir une adresse e-mail valide");
      return;
    }

    setIsSending(true);
    setError("");

    try {
      const response = await fetch(
        "https://financiana.ma/dashboard/api/send-report.php",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ email }),
        },
      );

      if (response.ok) {
        setIsSuccess(true);
        setEmail("");
      } else {
        throw new Error("Échec de l'envoi du rapport");
      }
    } catch (error) {
      console.error("Erreur lors de l'envoi du rapport:", error);
      setError("Échec de l'envoi du rapport. Veuillez réessayer.");
    } finally {
      setIsSending(false);
    }
  };

  return (
    <section className="py-32 px-6 sm:px-8 lg:px-12">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left content */}
          <div className="space-y-8">
            <h2 className="text-5xl font-bold text-balance md:text-6xl">
              Obtenez Votre Rapport d'Exemple
            </h2>
            <p className="text-2xl text-muted-foreground leading-relaxed">
              Saisissez votre e-mail pour recevoir un rapport d'exemple
              d'analyse financière montrant exactement comment Financiana
              calcule et présente plus de 30 indicateurs financiers à travers
              les dimensions de Solvabilité et Performance. Découvrez le
              formatage professionnel et les analyses complètes qui
              impressionnent vos clients.
            </p>

            {/* Features list */}
            <div className="space-y-5 pt-6">
              {[
                "Plus de 30 ratios financiers calculés automatiquement",
                "Analyse complète de Solvabilité et Stabilité",
                "Indicateurs de Performance et Rentabilité",
                "Formats d'export professionnels Word/Excel",
                "Prêt pour présentation immédiate aux clients",
              ].map((feature, index) => (
                <div key={index} className="flex gap-4 items-start">
                  <CheckCircle className="w-7 h-7 text-primary flex-shrink-0 mt-1" />
                  <span className="text-xl text-foreground font-medium">
                    {feature}
                  </span>
                </div>
              ))}
            </div>

            {/* Email input and send button */}
            <div className="space-y-6 mt-12">
              <div className="space-y-3">
                <Input
                  type="email"
                  placeholder="Saisissez votre adresse e-mail"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full h-16 text-xl px-6"
                  disabled={isSending}
                />
                {error && (
                  <p className="text-lg text-destructive font-medium">
                    {error}
                  </p>
                )}
                {isSuccess && (
                  <p className="text-lg text-green-600 flex items-center gap-3 font-medium">
                    <CheckCircle className="w-6 h-6" />
                    Rapport envoyé avec succès ! Vérifiez votre e-mail.
                  </p>
                )}
              </div>

              <Button
                size="lg"
                onClick={handleSendReport}
                disabled={isSending || !email}
                className="gap-3 w-full sm:w-auto h-16 px-10 text-xl font-semibold"
              >
                <Send className="w-7 h-7" />
                {isSending
                  ? "Envoi en cours..."
                  : "Envoyer le Rapport d'Exemple"}
              </Button>
            </div>
          </div>

          {/* Right card showcase */}
          <div className="relative">
            <Card className="border-2 border-primary/20 shadow-2xl">
              <CardContent className="p-12">
                <div className="space-y-8">
                  <div className="flex items-center gap-4 pb-6 border-b border-border">
                    <Mail className="w-12 h-12 text-primary" />
                    <div>
                      <p className="font-bold text-2xl">
                        Rapport d'Analyse Financière
                      </p>
                      <p className="text-lg text-muted-foreground font-medium">
                        Envoyé directement à votre e-mail
                      </p>
                    </div>
                  </div>

                  <div className="space-y-6 text-lg">
                    <div>
                      <p className="text-muted-foreground font-bold mb-4 text-xl">
                        Solidité (Solvabilité)
                      </p>
                      <div className="space-y-3">
                        <div className="flex justify-between text-lg font-medium">
                          <span>Ratio de Liquidité Courante</span>
                        </div>
                        <div className="flex justify-between text-lg font-medium">
                          <span>Indépendance Financière</span>
                        </div>
                        <div className="flex justify-between text-lg font-medium">
                          <span>Couverture des Risques</span>
                        </div>
                      </div>
                    </div>

                    <div className="pt-4 border-t border-border">
                      <p className="text-muted-foreground font-bold mb-4 text-xl">
                        Performance (Rentabilité)
                      </p>
                      <div className="space-y-3">
                        <div className="flex justify-between text-lg font-medium">
                          <span>Rentabilité Financière</span>
                        </div>
                        <div className="flex justify-between text-lg font-medium">
                          <span>Rentabilité Opérationnelle</span>
                        </div>
                        <div className="flex justify-between text-lg font-medium">
                          <span>Rendement des Capitaux Propres</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Decorative element */}
            <div className="absolute -bottom-8 -right-8 w-32 h-32 bg-gradient-to-br from-primary/20 to-secondary/20 rounded-lg blur-xl" />
          </div>
        </div>
      </div>
    </section>
  );
}
