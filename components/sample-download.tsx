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
      setError("Please enter a valid email address");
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
        throw new Error("Failed to send report");
      }
    } catch (error) {
      console.error("Error sending report:", error);
      setError("Failed to send report. Please try again.");
    } finally {
      setIsSending(false);
    }
  };

  return (
    <section className="py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left content */}
          <div className="space-y-6">
            <h2 className="text-4xl font-bold text-balance">
              Get Your Sample Report
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Enter your email to receive a sample financial analysis report
              showing exactly how Financiana calculates and presents all 30+
              financial metrics across Solvency and Performance dimensions. See
              the professional formatting and comprehensive insights that
              impress your clients.
            </p>

            {/* Features list */}
            <div className="space-y-3 pt-4">
              {[
                "All 30+ financial ratios calculated automatically",
                "Solvency & Stability comprehensive analysis",
                "Performance & Profitability metrics",
                "Professional Word/Excel export formats",
                "Ready for immediate client presentation",
              ].map((feature, index) => (
                <div key={index} className="flex gap-3 items-start">
                  <CheckCircle className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                  <span className="text-foreground">{feature}</span>
                </div>
              ))}
            </div>

            {/* Email input and send button */}
            <div className="space-y-4 mt-8">
              <div className="space-y-2">
                <Input
                  type="email"
                  placeholder="Enter your email address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full"
                  disabled={isSending}
                />
                {error && <p className="text-sm text-destructive">{error}</p>}
                {isSuccess && (
                  <p className="text-sm text-green-600 flex items-center gap-2">
                    <CheckCircle className="w-4 h-4" />
                    Report sent successfully! Check your email.
                  </p>
                )}
              </div>

              <Button
                size="lg"
                onClick={handleSendReport}
                disabled={isSending || !email}
                className="gap-2 w-full sm:w-auto"
              >
                <Send className="w-5 h-5" />
                {isSending ? "Sending..." : "Send Sample Report"}
              </Button>
            </div>
          </div>

          {/* Right card showcase */}
          <div className="relative">
            <Card className="border-2 border-primary/20 shadow-xl">
              <CardContent className="p-8">
                <div className="space-y-6">
                  <div className="flex items-center gap-3 pb-4 border-b border-border">
                    <Mail className="w-8 h-8 text-primary" />
                    <div>
                      <p className="font-semibold">Financial Analysis Report</p>
                      <p className="text-sm text-muted-foreground">
                        Sent directly to your email
                      </p>
                    </div>
                  </div>

                  <div className="space-y-3 text-sm">
                    <div>
                      <p className="text-muted-foreground font-medium mb-3">
                        Solidité (Solvency)
                      </p>
                      <div className="space-y-2">
                        <div className="flex justify-between text-xs">
                          <span>Current Liquidity Ratio</span>
                        </div>
                        <div className="flex justify-between text-xs">
                          <span>Financial Independence</span>
                        </div>
                        <div className="flex justify-between text-xs">
                          <span>Risk Coverage</span>
                        </div>
                      </div>
                    </div>

                    <div className="pt-3 border-t border-border">
                      <p className="text-muted-foreground font-medium mb-3">
                        Performance (Profitability)
                      </p>
                      <div className="space-y-2">
                        <div className="flex justify-between text-xs">
                          <span>Financial Profitability</span>
                        </div>
                        <div className="flex justify-between text-xs">
                          <span>Operational Profitability</span>
                        </div>
                        <div className="flex justify-between text-xs">
                          <span>ROE</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Decorative element */}
            <div className="absolute -bottom-6 -right-6 w-24 h-24 bg-gradient-to-br from-primary/20 to-secondary/20 rounded-lg blur-xl" />
          </div>
        </div>
      </div>
    </section>
  );
}
