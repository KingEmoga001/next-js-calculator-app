"use client";

import { PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Legend } from "recharts";
import { ChartContainer, ChartTooltipContent } from "@/components/ui/chart";

interface TaxChartsProps {
  results: {
    tax: number;
    net: number;
    taxable: number;
    breakdown: { label: string; val: number }[];
    stats?: { gross?: number; rentRelief?: number; statDeductions?: number };
  } | null;
  type: "ind" | "bus";
}

const chartConfig = {
  tax: { label: "Tax", color: "var(--chart-1)" },
  net: { label: "Net Income", color: "var(--chart-2)" },
  deductions: { label: "Deductions", color: "var(--chart-3)" },
  band1: { label: "0%", color: "var(--chart-1)" },
  band2: { label: "15%", color: "var(--chart-2)" },
  band3: { label: "18%", color: "var(--chart-3)" },
  band4: { label: "21%", color: "var(--chart-4)" },
  band5: { label: "23%", color: "var(--chart-5)" },
  band6: { label: "25%", color: "var(--primary)" },
};

const COLORS = [
  "var(--chart-1)",
  "var(--chart-2)",
  "var(--chart-3)",
  "var(--chart-4)",
  "var(--chart-5)",
  "var(--primary)",
];

export function TaxCharts({ results, type }: TaxChartsProps) {
  if (!results) return null;

  // Prepare pie chart data for income distribution
  const pieData = type === "ind" && results.stats?.gross
    ? [
        { name: "Tax", value: results.tax, fill: COLORS[0] },
        { name: "Net Income", value: results.stats.gross - results.tax, fill: COLORS[1] },
        ...(results.stats.rentRelief ? [{ name: "Rent Relief", value: results.stats.rentRelief, fill: COLORS[2] }] : []),
        ...(results.stats.statDeductions ? [{ name: "Pension", value: results.stats.statDeductions, fill: COLORS[3] }] : []),
      ]
    : [
        { name: "Tax", value: results.tax, fill: COLORS[0] },
        { name: "Net Income", value: results.taxable - results.tax, fill: COLORS[1] },
      ];

  // Prepare bar chart data for tax breakdown
  const barData = results.breakdown.map((item, index) => ({
    name: item.label.replace(/On |@ \d+%/g, "").trim().substring(0, 20),
    amount: item.val,
    fill: COLORS[index % COLORS.length],
  }));

  return (
    <div className="space-y-6">
      <h3 className="font-bold text-foreground">Tax Visualization</h3>
      
      <div className="grid md:grid-cols-2 gap-6">
        {/* Pie Chart - Income Distribution */}
        <div className="bg-secondary/30 rounded-xl p-4">
          <h4 className="text-sm font-medium text-muted-foreground mb-4">Income Distribution</h4>
          <ChartContainer config={chartConfig} className="h-[250px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={pieData}
                  cx="50%"
                  cy="50%"
                  innerRadius={50}
                  outerRadius={80}
                  paddingAngle={2}
                  dataKey="value"
                  label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                  labelLine={false}
                >
                  {pieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.fill} />
                  ))}
                </Pie>
                <Tooltip
                  content={<ChartTooltipContent />}
                  formatter={(value: number) => [`₦${value.toLocaleString()}`, ""]}
                />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </ChartContainer>
        </div>

        {/* Bar Chart - Tax Breakdown */}
        {barData.length > 0 && (
          <div className="bg-secondary/30 rounded-xl p-4">
            <h4 className="text-sm font-medium text-muted-foreground mb-4">Tax by Band/Category</h4>
            <ChartContainer config={chartConfig} className="h-[250px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={barData} layout="vertical" margin={{ left: 10, right: 20 }}>
                  <XAxis type="number" tickFormatter={(v) => `₦${(v / 1000).toFixed(0)}k`} />
                  <YAxis type="category" dataKey="name" width={80} tick={{ fontSize: 10 }} />
                  <Tooltip
                    content={<ChartTooltipContent />}
                    formatter={(value: number) => [`₦${value.toLocaleString()}`, "Amount"]}
                  />
                  <Bar dataKey="amount" radius={[0, 4, 4, 0]}>
                    {barData.map((entry, index) => (
                      <Cell key={`bar-${index}`} fill={entry.fill} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </ChartContainer>
          </div>
        )}
      </div>

      {/* Summary Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {type === "ind" && results.stats?.gross && (
          <div className="bg-secondary/30 rounded-xl p-4">
            <p className="text-xs text-muted-foreground">Gross Income</p>
            <p className="text-lg font-bold text-foreground">&#8358;{results.stats.gross.toLocaleString()}</p>
          </div>
        )}
        <div className="bg-secondary/30 rounded-xl p-4">
          <p className="text-xs text-muted-foreground">Taxable Income</p>
          <p className="text-lg font-bold text-foreground">&#8358;{results.taxable.toLocaleString()}</p>
        </div>
        <div className="bg-secondary/30 rounded-xl p-4">
          <p className="text-xs text-muted-foreground">Total Tax</p>
          <p className="text-lg font-bold text-primary">&#8358;{results.tax.toLocaleString()}</p>
        </div>
        <div className="bg-secondary/30 rounded-xl p-4">
          <p className="text-xs text-muted-foreground">Effective Rate</p>
          <p className="text-lg font-bold text-foreground">
            {results.taxable > 0 ? ((results.tax / results.taxable) * 100).toFixed(1) : 0}%
          </p>
        </div>
      </div>
    </div>
  );
}
