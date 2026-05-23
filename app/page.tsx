import Link from "next/link";
import {
  Calculator,
  Shield,
  BarChart3,
  FileText,
  CheckCircle,
  ArrowRight,
  Users,
  Building2,
  Zap,
  Clock,
  Star,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { QuickCalculator } from "@/components/quick-calculator";

const features = [
  {
    icon: Calculator,
    title: "Accurate Calculations",
    description:
      "FIRS-compliant tax calculations for both individuals and corporations using current Nigerian tax bands.",
  },
  {
    icon: Shield,
    title: "Secure & Private",
    description:
      "Your financial data is encrypted and never shared. Calculate with confidence.",
  },
  {
    icon: BarChart3,
    title: "Visual Insights",
    description:
      "Interactive charts and breakdowns help you understand exactly where your money goes.",
  },
  {
    icon: FileText,
    title: "PDF Reports",
    description:
      "Export professional tax reports for your records, accountant, or tax filing.",
  },
];

const stats = [
  { value: "10,000+", label: "Calculations" },
  { value: "99.9%", label: "Accuracy" },
  { value: "2026", label: "Tax Year" },
  { value: "Free", label: "To Start" },
];

const taxBands = [
  { range: "First ₦800,000", rate: "0%", color: "bg-chart-1" },
  { range: "Next ₦2,200,000", rate: "15%", color: "bg-chart-2" },
  { range: "Next ₦9,000,000", rate: "18%", color: "bg-chart-3" },
  { range: "Next ₦13,000,000", rate: "21%", color: "bg-chart-4" },
  { range: "Next ₦25,000,000", rate: "23%", color: "bg-chart-5" },
  { range: "Above ₦50,000,000", rate: "25%", color: "bg-primary" },
];

export default function LandingPage() {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 border-b border-border bg-background/80 backdrop-blur-md">
        <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="bg-primary p-2 rounded-xl">
              <Calculator className="w-5 h-5 text-primary-foreground" />
            </div>
            <span className="font-bold text-lg text-foreground">TaxCalc Pro</span>
          </div>

          <nav className="hidden md:flex items-center gap-8">
            <a href="#features" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
              Features
            </a>
            <a href="#calculator" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
              Calculator
            </a>
            <a href="#tax-bands" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
              Tax Bands
            </a>
          </nav>

          <div className="flex items-center gap-3">
            <Link href="/auth/login">
              <Button variant="ghost" className="font-medium">
                Sign In
              </Button>
            </Link>
            <Link href="/auth/sign-up">
              <Button className="font-medium">
                Get Started
              </Button>
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-primary/5 to-transparent pointer-events-none" />
        <div className="max-w-6xl mx-auto px-4 py-16 md:py-24">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 rounded-full">
                <Zap className="w-4 h-4 text-primary" />
                <span className="text-sm font-medium text-primary">2026 Tax Year Ready</span>
              </div>
              
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground leading-tight text-balance">
                Nigerian Tax Calculator Made{" "}
                <span className="text-primary">Simple</span>
              </h1>
              
              <p className="text-lg text-muted-foreground max-w-xl leading-relaxed">
                Calculate your Personal Income Tax (PIT) or Corporate Income Tax (CIT) 
                in seconds. FIRS-compliant, accurate, and completely free to get started.
              </p>

              <div className="flex flex-col sm:flex-row gap-4">
                <Link href="/auth/sign-up">
                  <Button size="lg" className="h-14 px-8 text-base font-semibold rounded-xl w-full sm:w-auto">
                    Start Calculating Free
                    <ArrowRight className="w-5 h-5 ml-2" />
                  </Button>
                </Link>
                <a href="#calculator">
                  <Button size="lg" variant="outline" className="h-14 px-8 text-base font-semibold rounded-xl w-full sm:w-auto">
                    Try Quick Calculator
                  </Button>
                </a>
              </div>

              <div className="flex items-center gap-6 pt-4">
                <div className="flex -space-x-3">
                  {[1, 2, 3, 4].map((i) => (
                    <div
                      key={i}
                      className="w-10 h-10 rounded-full bg-secondary border-2 border-background flex items-center justify-center"
                    >
                      <Users className="w-4 h-4 text-muted-foreground" />
                    </div>
                  ))}
                </div>
                <div>
                  <div className="flex items-center gap-1">
                    {[1, 2, 3, 4, 5].map((i) => (
                      <Star key={i} className="w-4 h-4 fill-primary text-primary" />
                    ))}
                  </div>
                  <p className="text-sm text-muted-foreground">Trusted by 10,000+ Nigerians</p>
                </div>
              </div>
            </div>

            {/* Quick Calculator */}
            <div id="calculator" className="lg:pl-8">
              <QuickCalculator />
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="border-y border-border bg-secondary/30">
        <div className="max-w-6xl mx-auto px-4 py-12">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, i) => (
              <div key={i} className="text-center">
                <p className="text-3xl md:text-4xl font-bold text-primary">{stat.value}</p>
                <p className="text-sm text-muted-foreground mt-1">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-16 md:py-24">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Everything You Need for Tax Compliance
            </h2>
            <p className="text-lg text-muted-foreground">
              Professional-grade tools designed for Nigerian taxpayers, from individuals to corporations.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, i) => (
              <div
                key={i}
                className="bg-card p-6 rounded-2xl border border-border hover:border-primary/30 transition-colors group"
              >
                <div className="bg-primary/10 p-3 rounded-xl w-fit mb-4 group-hover:bg-primary/20 transition-colors">
                  <feature.icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-lg font-semibold text-foreground mb-2">{feature.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Tax Bands Section */}
      <section id="tax-bands" className="py-16 md:py-24 bg-secondary/30">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h2 className="text-3xl md:text-4xl font-bold text-foreground">
                2026 Nigerian PIT Tax Bands
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Nigeria uses a progressive tax system where higher income brackets 
                are taxed at higher rates. Our calculator automatically applies the 
                correct rates based on your taxable income.
              </p>
              
              <div className="space-y-4 pt-4">
                {[
                  "Automatic CRA (Consolidated Relief Allowance) calculation",
                  "Pension contribution deductions",
                  "Rent relief computation (20% up to ₦500,000)",
                  "Support for multiple income sources",
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <CheckCircle className="w-5 h-5 text-primary flex-shrink-0" />
                    <span className="text-foreground">{item}</span>
                  </div>
                ))}
              </div>

              <Link href="/auth/sign-up" className="inline-block pt-4">
                <Button size="lg" className="h-12 px-6 font-semibold rounded-xl">
                  Calculate Your Tax
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </Link>
            </div>

            <div className="bg-card p-6 md:p-8 rounded-2xl border border-border">
              <h3 className="font-semibold text-foreground mb-6">Personal Income Tax Rates</h3>
              <div className="space-y-3">
                {taxBands.map((band, i) => (
                  <div key={i} className="flex items-center justify-between p-3 bg-secondary/50 rounded-xl">
                    <div className="flex items-center gap-3">
                      <div className={`w-3 h-3 rounded-full ${band.color}`} />
                      <span className="text-sm text-foreground">{band.range}</span>
                    </div>
                    <span className="font-semibold text-primary">{band.rate}</span>
                  </div>
                ))}
              </div>
              <p className="text-xs text-muted-foreground mt-4">
                * Corporate tax: 30% CIT for companies with turnover {">"} ₦100M, 
                20% for medium companies, 0% for small companies (turnover ≤ ₦25M)
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Use Cases Section */}
      <section className="py-16 md:py-24">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Built for Every Nigerian Taxpayer
            </h2>
            <p className="text-lg text-muted-foreground">
              Whether you are salaried, self-employed, or running a business, we have got you covered.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-card p-8 rounded-2xl border border-border">
              <div className="flex items-center gap-4 mb-6">
                <div className="bg-primary/10 p-4 rounded-xl">
                  <Users className="w-8 h-8 text-primary" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-foreground">For Individuals</h3>
                  <p className="text-sm text-muted-foreground">Salaried employees & self-employed</p>
                </div>
              </div>
              <ul className="space-y-3">
                {[
                  "Calculate monthly and annual PIT",
                  "Account for pension contributions",
                  "Include rental income and deductions",
                  "Track tax payments throughout the year",
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-3 text-sm text-muted-foreground">
                    <CheckCircle className="w-4 h-4 text-primary flex-shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-card p-8 rounded-2xl border border-border">
              <div className="flex items-center gap-4 mb-6">
                <div className="bg-primary/10 p-4 rounded-xl">
                  <Building2 className="w-8 h-8 text-primary" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-foreground">For Businesses</h3>
                  <p className="text-sm text-muted-foreground">SMEs & large corporations</p>
                </div>
              </div>
              <ul className="space-y-3">
                {[
                  "Corporate Income Tax (CIT) calculation",
                  "Education tax and development levy",
                  "Small company exemption check",
                  "Export professional tax reports",
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-3 text-sm text-muted-foreground">
                    <CheckCircle className="w-4 h-4 text-primary flex-shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-24 bg-primary">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-primary-foreground mb-4">
            Ready to Simplify Your Tax Calculations?
          </h2>
          <p className="text-lg text-primary-foreground/80 mb-8 max-w-2xl mx-auto">
            Join thousands of Nigerians who trust TaxCalc Pro for accurate, 
            FIRS-compliant tax calculations. Free to start, no credit card required.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/auth/sign-up">
              <Button size="lg" variant="secondary" className="h-14 px-8 text-base font-semibold rounded-xl">
                Create Free Account
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
            </Link>
            <Link href="/auth/login">
              <Button size="lg" variant="outline" className="h-14 px-8 text-base font-semibold rounded-xl bg-transparent border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10">
                Sign In
              </Button>
            </Link>
          </div>
          <div className="flex items-center justify-center gap-6 mt-8 text-primary-foreground/70">
            <div className="flex items-center gap-2">
              <CheckCircle className="w-4 h-4" />
              <span className="text-sm">Free forever plan</span>
            </div>
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4" />
              <span className="text-sm">Setup in 30 seconds</span>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border bg-background py-12">
        <div className="max-w-6xl mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-2">
              <div className="bg-primary p-2 rounded-xl">
                <Calculator className="w-5 h-5 text-primary-foreground" />
              </div>
              <span className="font-bold text-lg text-foreground">TaxCalc Pro</span>
            </div>
            <p className="text-sm text-muted-foreground">
              © 2026 TaxCalc Pro Nigeria. Fiscal Compliance Tool.
            </p>
            <div className="flex items-center gap-6">
              <a href="#" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                Privacy
              </a>
              <a href="#" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                Terms
              </a>
              <a href="#" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                Contact
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
