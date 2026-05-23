"use client";

import { useState } from "react";
import { Calculator, Save } from "lucide-react";
import { InputField } from "./input-field";
import { TaxCharts } from "./tax-charts";
import type { TaxRecord } from "@/app/dashboard/page";

interface TaxResults {
  tax: number;
  net: number;
  type: string;
  taxable: number;
  breakdown: { label: string; val: number }[];
  stats?: { gross?: number; rentRelief?: number; statDeductions?: number };
}

interface CalculatorSectionProps {
  onSave: (record: Omit<TaxRecord, "id" | "date">) => void;
  toast: string | null;
}

export function CalculatorSection({ onSave }: CalculatorSectionProps) {
  const [type, setType] = useState<"ind" | "bus">("ind");
  const [formData, setFormData] = useState({
    salary: 0,
    rent: 0,
    other: 0,
    pension: 0,
    taxPaid: 0,
    turnover: 0,
    profit: 0,
  });
  const [results, setResults] = useState<TaxResults | null>(null);

  const calculate = () => {
    let output: TaxResults;

    if (type === "ind") {
      const gross = formData.salary * 12 + formData.other;
      const rentRelief = Math.min(formData.rent * 0.2, 500000);
      const statDeductions = formData.pension * 12;
      const taxable = Math.max(0, gross - statDeductions - rentRelief);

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
      const breakdown: { label: string; val: number }[] = [];

      for (const b of bands) {
        const bandLimit =
          b.m === Infinity ? rem : Math.min(rem, b.m - prev);
        if (bandLimit > 0) {
          breakdown.push({
            label: `On ${prev === 0 ? "first" : `₦${prev.toLocaleString()}-`}₦${
              b.m === Infinity ? "Above" : b.m.toLocaleString()
            } @ ${b.r * 100}%`,
            val: Math.round(bandLimit * b.r),
          });
          tax += bandLimit * b.r;
          rem -= bandLimit;
        }
        prev = b.m;
      }

      output = {
        tax: Math.round(tax),
        net: Math.round(tax - formData.taxPaid),
        type: "Individual PIT",
        taxable,
        breakdown,
        stats: { gross, rentRelief, statDeductions },
      };
    } else {
      const isSmall = formData.turnover <= 50000000;
      const cit = isSmall ? 0 : Math.round(formData.profit * 0.3);
      const devLevy = Math.round(formData.profit * 0.04);

      output = {
        tax: cit + devLevy,
        net: cit + devLevy,
        type: isSmall ? "Small Company (CIT 0%)" : "Large Company (CIT 30%)",
        taxable: formData.profit,
        breakdown: [
          { label: "Corporate Income Tax", val: cit },
          { label: "Education/Dev Levy (4%)", val: devLevy },
        ],
      };
    }

    setResults(output);
  };

  return (
    <div className="space-y-6">
      {/* Tax Type Toggle */}
      <div className="bg-secondary rounded-2xl p-1.5 flex">
        <button
          onClick={() => setType("ind")}
          className={`flex-1 py-3 rounded-xl font-bold transition-all ${
            type === "ind"
              ? "bg-card shadow text-primary"
              : "text-muted-foreground"
          }`}
        >
          Individual
        </button>
        <button
          onClick={() => setType("bus")}
          className={`flex-1 py-3 rounded-xl font-bold transition-all ${
            type === "bus"
              ? "bg-card shadow text-primary"
              : "text-muted-foreground"
          }`}
        >
          Corporate
        </button>
      </div>

      {/* Form Fields */}
      <div className="bg-card rounded-2xl p-6 shadow-sm border border-border space-y-4">
        {type === "ind" ? (
          <>
            <InputField
              label="Monthly Salary (₦)"
              val={formData.salary}
              onChange={(v) => setFormData({ ...formData, salary: v })}
            />
            <InputField
              label="Annual Rent Paid (₦)"
              val={formData.rent}
              onChange={(v) => setFormData({ ...formData, rent: v })}
            />
            <InputField
              label="Other Annual Income (₦)"
              val={formData.other}
              onChange={(v) => setFormData({ ...formData, other: v })}
            />
            <InputField
              label="Monthly Pension Contribution (₦)"
              val={formData.pension}
              onChange={(v) => setFormData({ ...formData, pension: v })}
            />
            <InputField
              label="Tax Already Paid (₦)"
              val={formData.taxPaid}
              onChange={(v) => setFormData({ ...formData, taxPaid: v })}
            />
          </>
        ) : (
          <>
            <InputField
              label="Annual Turnover (₦)"
              val={formData.turnover}
              onChange={(v) => setFormData({ ...formData, turnover: v })}
            />
            <InputField
              label="Taxable Profit (₦)"
              val={formData.profit}
              onChange={(v) => setFormData({ ...formData, profit: v })}
            />
          </>
        )}

        <button
          onClick={calculate}
          className="w-full bg-primary text-primary-foreground py-4 rounded-xl font-bold flex items-center justify-center gap-2 hover:opacity-90 transition-opacity"
        >
          <Calculator className="w-5 h-5" />
          Calculate Liability
        </button>
      </div>

      {/* Results */}
      {results && (
        <div className="bg-card rounded-2xl p-6 shadow-sm border border-border space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <p className="text-sm text-muted-foreground font-medium">
                {results.type}
              </p>
              <p className="text-4xl font-bold text-primary">
                &#8358;{results.tax.toLocaleString()}
              </p>
            </div>
            <div className="relative">
              <button
                onClick={() => onSave(results)}
                className="flex items-center gap-2 bg-primary px-6 py-2 rounded-lg font-bold text-sm text-primary-foreground hover:opacity-90 transition-opacity"
              >
                <Save className="w-4 h-4" />
                Save Scenario
              </button>
            </div>
          </div>

          {results.breakdown && results.breakdown.length > 0 && (
            <div className="border-t border-border pt-4 space-y-3">
              <h3 className="font-bold text-foreground">Calculation Breakdown</h3>
              
              {type === "ind" && results.stats && (
                <div className="text-sm text-muted-foreground space-y-1">
                  <p>
                    Gross Income: &#8358;{results.stats.gross?.toLocaleString()}
                  </p>
                  <p>Taxable Income: &#8358;{results.taxable.toLocaleString()}</p>
                </div>
              )}

              {results.breakdown.map((b, i) => (
                <div
                  key={i}
                  className="flex justify-between text-sm py-2 border-b border-border last:border-0"
                >
                  <span className="text-muted-foreground">{b.label}</span>
                  <span className="font-medium text-foreground">
                    &#8358;{b.val.toLocaleString()}
                  </span>
                </div>
              ))}
            </div>
          )}

          {/* Charts */}
          <div className="border-t border-border pt-6">
            <TaxCharts results={results} type={type} />
          </div>
        </div>
      )}
    </div>
  );
}
