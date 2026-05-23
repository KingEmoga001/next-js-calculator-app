"use client";

import { useState } from "react";
import { Calculator, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export function QuickCalculator() {
  const [type, setType] = useState<"ind" | "bus">("ind");
  const [salary, setSalary] = useState("");
  const [turnover, setTurnover] = useState("");
  const [profit, setProfit] = useState("");
  const [result, setResult] = useState<{ tax: number; type: string } | null>(null);

  const formatNumber = (value: string) => {
    const num = value.replace(/\D/g, "");
    return num ? parseInt(num).toLocaleString() : "";
  };

  const parseNumber = (value: string) => {
    return parseInt(value.replace(/,/g, "")) || 0;
  };

  const calculate = () => {
    if (type === "ind") {
      const gross = parseNumber(salary) * 12;
      const taxable = Math.max(0, gross);

      const bands = [
        { m: 800000, r: 0 },
        { m: 3000000, r: 0.15 },
        { m: 12000000, r: 0.18 },
        { m: 25000000, r: 0.21 },
        { m: 50000000, r: 0.23 },
        { m: Infinity, r: 0.25 },
      ];

      let tax = 0;
      let rem = taxable;
      let prev = 0;

      for (const b of bands) {
        const bandLimit = b.m === Infinity ? rem : Math.min(rem, b.m - prev);
        if (bandLimit > 0) {
          tax += bandLimit * b.r;
          rem -= bandLimit;
        }
        prev = b.m;
      }

      setResult({
        tax: Math.round(tax),
        type: "Estimated Annual PIT",
      });
    } else {
      const isSmall = parseNumber(turnover) <= 50000000;
      const profitNum = parseNumber(profit);
      const cit = isSmall ? 0 : Math.round(profitNum * 0.3);
      const devLevy = Math.round(profitNum * 0.04);

      setResult({
        tax: cit + devLevy,
        type: isSmall ? "Small Company (CIT 0%)" : "Large Company (CIT 30%)",
      });
    }
  };

  return (
    <div className="bg-card rounded-3xl p-6 md:p-8 shadow-lg border border-border">
      <div className="flex items-center gap-3 mb-6">
        <div className="bg-primary p-2.5 rounded-xl">
          <Calculator className="w-5 h-5 text-primary-foreground" />
        </div>
        <h3 className="text-xl font-bold text-foreground">Quick Calculator</h3>
      </div>

      {/* Tax Type Toggle */}
      <div className="bg-secondary rounded-xl p-1 flex mb-6">
        <button
          onClick={() => {
            setType("ind");
            setResult(null);
          }}
          className={`flex-1 py-2.5 rounded-lg font-semibold text-sm transition-all ${
            type === "ind"
              ? "bg-card shadow text-primary"
              : "text-muted-foreground"
          }`}
        >
          Individual
        </button>
        <button
          onClick={() => {
            setType("bus");
            setResult(null);
          }}
          className={`flex-1 py-2.5 rounded-lg font-semibold text-sm transition-all ${
            type === "bus"
              ? "bg-card shadow text-primary"
              : "text-muted-foreground"
          }`}
        >
          Corporate
        </button>
      </div>

      {/* Form Fields */}
      <div className="space-y-4 mb-6">
        {type === "ind" ? (
          <div>
            <label className="block text-sm font-medium text-foreground mb-2">
              Monthly Salary (Naira)
            </label>
            <input
              type="text"
              value={salary}
              onChange={(e) => setSalary(formatNumber(e.target.value))}
              placeholder="e.g. 500,000"
              className="w-full px-4 py-3 rounded-xl border border-input bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
            />
          </div>
        ) : (
          <>
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">
                Annual Turnover (Naira)
              </label>
              <input
                type="text"
                value={turnover}
                onChange={(e) => setTurnover(formatNumber(e.target.value))}
                placeholder="e.g. 100,000,000"
                className="w-full px-4 py-3 rounded-xl border border-input bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">
                Taxable Profit (Naira)
              </label>
              <input
                type="text"
                value={profit}
                onChange={(e) => setProfit(formatNumber(e.target.value))}
                placeholder="e.g. 20,000,000"
                className="w-full px-4 py-3 rounded-xl border border-input bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
              />
            </div>
          </>
        )}
      </div>

      <Button onClick={calculate} className="w-full h-12 rounded-xl font-semibold">
        <Calculator className="w-4 h-4 mr-2" />
        Calculate Tax
      </Button>

      {/* Result */}
      {result && (
        <div className="mt-6 p-5 bg-primary/5 rounded-2xl border border-primary/20">
          <p className="text-sm text-muted-foreground mb-1">{result.type}</p>
          <p className="text-3xl font-bold text-primary">
            &#8358;{result.tax.toLocaleString()}
          </p>
          <p className="text-xs text-muted-foreground mt-2">
            This is an estimate. Sign up for detailed calculations.
          </p>
        </div>
      )}

      {/* CTA */}
      <div className="mt-6 pt-6 border-t border-border">
        <Link href="/auth/sign-up">
          <Button variant="outline" className="w-full h-11 rounded-xl font-medium group">
            Get Full Tax Breakdown
            <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
          </Button>
        </Link>
      </div>
    </div>
  );
}
