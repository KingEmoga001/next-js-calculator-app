"use client";

import { useState, useEffect } from "react";
import { Calculator, Moon, Sun, Menu, X, LogOut } from "lucide-react";
import { CalculatorSection } from "@/components/calculator-section";
import { DashboardSection } from "@/components/dashboard-section";
import { Toast } from "@/components/toast";
import { createClient } from "@/lib/supabase/client";
import { useRouter } from "next/navigation";
import type { User } from "@supabase/supabase-js";

export interface TaxRecord {
  id: number;
  date: string;
  tax: number;
  net: number;
  type: string;
  taxable: number;
  breakdown: { label: string; val: number }[];
  stats?: { gross?: number; rentRelief?: number; statDeductions?: number };
}

export default function DashboardPage() {
  const [activeTab, setActiveTab] = useState<"calc" | "dash">("calc");
  const [history, setHistory] = useState<TaxRecord[]>([]);
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  const router = useRouter();
  const supabase = createClient();

  useEffect(() => {
    const getUser = async () => {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) {
        router.push("/auth/login");
      } else {
        setUser(user);
      }
    };
    getUser();

    const saved = localStorage.getItem("tax-history");
    if (saved) setHistory(JSON.parse(saved));
    
    if (window.matchMedia("(prefers-color-scheme: dark)").matches) {
      setIsDarkMode(true);
    }
  }, [router, supabase.auth]);

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [isDarkMode]);

  const showToast = (message: string) => {
    setToast(message);
    setTimeout(() => setToast(null), 2000);
  };

  const saveRecord = (record: Omit<TaxRecord, "id" | "date">) => {
    const newRecord: TaxRecord = {
      ...record,
      id: Date.now(),
      date: new Date().toLocaleDateString(),
    };
    const newHistory = [...history, newRecord];
    setHistory(newHistory);
    localStorage.setItem("tax-history", JSON.stringify(newHistory));
    showToast("Scenario saved to your dashboard!");
  };

  const handleSignOut = async () => {
    await supabase.auth.signOut();
    router.push("/");
  };

  return (
    <div className="min-h-screen flex flex-col bg-background transition-colors">
      {/* Header */}
      <header className="sticky top-0 z-50 border-b border-border bg-background/80 backdrop-blur-sm">
        <div className="max-w-5xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="bg-primary p-2 rounded-xl">
              <Calculator className="w-5 h-5 text-primary-foreground" />
            </div>
            <span className="font-bold text-lg text-foreground">TaxCalc Pro</span>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex bg-secondary rounded-xl p-1">
            <button
              onClick={() => setActiveTab("calc")}
              className={`px-6 py-2 rounded-lg font-bold text-sm transition-all ${
                activeTab === "calc"
                  ? "bg-card shadow-sm text-primary"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              Calculator
            </button>
            <button
              onClick={() => setActiveTab("dash")}
              className={`px-6 py-2 rounded-lg font-bold text-sm transition-all ${
                activeTab === "dash"
                  ? "bg-card shadow-sm text-primary"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              Dashboard
            </button>
          </nav>

          <div className="flex items-center gap-2">
            {user && (
              <span className="hidden md:block text-sm text-muted-foreground truncate max-w-[150px]">
                {user.email}
              </span>
            )}
            
            <button
              onClick={() => setIsDarkMode(!isDarkMode)}
              className="p-2 rounded-lg hover:bg-secondary transition-colors"
              aria-label="Toggle dark mode"
            >
              {isDarkMode ? (
                <Sun className="w-5 h-5 text-foreground" />
              ) : (
                <Moon className="w-5 h-5 text-foreground" />
              )}
            </button>

            <button
              onClick={handleSignOut}
              className="hidden md:flex p-2 rounded-lg hover:bg-secondary transition-colors"
              aria-label="Sign out"
            >
              <LogOut className="w-5 h-5 text-foreground" />
            </button>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 rounded-lg hover:bg-secondary transition-colors"
              aria-label="Toggle mobile menu"
            >
              {mobileMenuOpen ? (
                <X className="w-5 h-5 text-foreground" />
              ) : (
                <Menu className="w-5 h-5 text-foreground" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-border bg-background p-4">
            <nav className="flex flex-col gap-2">
              {user && (
                <p className="px-4 py-2 text-sm text-muted-foreground truncate">
                  {user.email}
                </p>
              )}
              <button
                onClick={() => {
                  setActiveTab("calc");
                  setMobileMenuOpen(false);
                }}
                className={`w-full text-left p-4 rounded-xl font-bold transition-colors ${
                  activeTab === "calc"
                    ? "bg-secondary text-primary"
                    : "bg-secondary/50 text-foreground"
                }`}
              >
                Calculator
              </button>
              <button
                onClick={() => {
                  setActiveTab("dash");
                  setMobileMenuOpen(false);
                }}
                className={`w-full text-left p-4 rounded-xl font-bold transition-colors ${
                  activeTab === "dash"
                    ? "bg-secondary text-primary"
                    : "bg-secondary/50 text-foreground"
                }`}
              >
                Dashboard
              </button>
              <button
                onClick={handleSignOut}
                className="w-full text-left p-4 rounded-xl font-bold bg-secondary/50 text-foreground flex items-center gap-2"
              >
                <LogOut className="w-4 h-4" />
                Sign Out
              </button>
            </nav>
          </div>
        )}
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-5xl mx-auto w-full px-4 py-8">
        {activeTab === "calc" ? (
          <CalculatorSection onSave={saveRecord} toast={toast} />
        ) : (
          <DashboardSection history={history} setHistory={setHistory} />
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-border bg-background">
        <div className="max-w-5xl mx-auto px-4 py-6">
          <p className="text-center text-sm text-muted-foreground">
            © 2026 TaxCalc Pro Nigeria &bull; Fiscal Compliance Tool
          </p>
        </div>
      </footer>

      {/* Toast */}
      {toast && <Toast message={toast} />}
    </div>
  );
}
