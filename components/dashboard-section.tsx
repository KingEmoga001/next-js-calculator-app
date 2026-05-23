"use client";

import { Trash2, Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { TaxRecord } from "@/app/dashboard/page";
import { jsPDF } from "jspdf";

interface DashboardSectionProps {
  history: TaxRecord[];
  setHistory: (history: TaxRecord[]) => void;
}

export function DashboardSection({ history, setHistory }: DashboardSectionProps) {
  const deleteRecord = (id: number) => {
    const updated = history.filter((h) => h.id !== id);
    setHistory(updated);
    localStorage.setItem("tax-history", JSON.stringify(updated));
  };

  const downloadPDF = (record: TaxRecord) => {
    const doc = new jsPDF();
    const pageWidth = doc.internal.pageSize.getWidth();
    
    // Header
    doc.setFillColor(34, 139, 34);
    doc.rect(0, 0, pageWidth, 40, "F");
    
    doc.setTextColor(255, 255, 255);
    doc.setFontSize(24);
    doc.setFont("helvetica", "bold");
    doc.text("TaxCalc Pro Nigeria", 20, 25);
    
    doc.setFontSize(10);
    doc.setFont("helvetica", "normal");
    doc.text("Tax Calculation Report", pageWidth - 20, 25, { align: "right" });
    
    // Reset text color
    doc.setTextColor(0, 0, 0);
    
    // Report Info
    doc.setFontSize(12);
    doc.setFont("helvetica", "bold");
    doc.text("Report Details", 20, 55);
    
    doc.setFont("helvetica", "normal");
    doc.setFontSize(10);
    doc.text(`Date Generated: ${new Date().toLocaleDateString()}`, 20, 65);
    doc.text(`Tax Type: ${record.type}`, 20, 72);
    doc.text(`Calculation Date: ${record.date}`, 20, 79);
    
    // Main Result Box
    doc.setFillColor(240, 240, 240);
    doc.roundedRect(20, 90, pageWidth - 40, 35, 3, 3, "F");
    
    doc.setFontSize(12);
    doc.setFont("helvetica", "bold");
    doc.text("Total Tax Liability", 30, 103);
    
    doc.setFontSize(20);
    doc.setTextColor(34, 139, 34);
    doc.text(`NGN ${record.tax.toLocaleString()}`, 30, 117);
    
    // Reset color
    doc.setTextColor(0, 0, 0);
    
    // Income Details (if available)
    let yPos = 140;
    
    if (record.stats) {
      doc.setFontSize(12);
      doc.setFont("helvetica", "bold");
      doc.text("Income Summary", 20, yPos);
      yPos += 10;
      
      doc.setFont("helvetica", "normal");
      doc.setFontSize(10);
      
      if (record.stats.gross !== undefined) {
        doc.text(`Gross Income: NGN ${record.stats.gross.toLocaleString()}`, 25, yPos);
        yPos += 7;
      }
      if (record.stats.rentRelief !== undefined) {
        doc.text(`Rent Relief: NGN ${record.stats.rentRelief.toLocaleString()}`, 25, yPos);
        yPos += 7;
      }
      if (record.stats.statDeductions !== undefined) {
        doc.text(`Statutory Deductions: NGN ${record.stats.statDeductions.toLocaleString()}`, 25, yPos);
        yPos += 7;
      }
      doc.text(`Taxable Income: NGN ${record.taxable.toLocaleString()}`, 25, yPos);
      yPos += 15;
    }
    
    // Breakdown
    if (record.breakdown && record.breakdown.length > 0) {
      doc.setFontSize(12);
      doc.setFont("helvetica", "bold");
      doc.text("Tax Breakdown", 20, yPos);
      yPos += 10;
      
      doc.setFont("helvetica", "normal");
      doc.setFontSize(10);
      
      // Table header
      doc.setFillColor(240, 240, 240);
      doc.rect(20, yPos - 5, pageWidth - 40, 10, "F");
      doc.setFont("helvetica", "bold");
      doc.text("Description", 25, yPos + 2);
      doc.text("Amount (NGN)", pageWidth - 60, yPos + 2);
      yPos += 12;
      
      doc.setFont("helvetica", "normal");
      record.breakdown.forEach((item) => {
        doc.text(item.label, 25, yPos);
        doc.text(item.val.toLocaleString(), pageWidth - 60, yPos);
        yPos += 8;
      });
      
      // Total line
      yPos += 2;
      doc.setDrawColor(200, 200, 200);
      doc.line(20, yPos, pageWidth - 20, yPos);
      yPos += 8;
      
      doc.setFont("helvetica", "bold");
      doc.text("Total Tax", 25, yPos);
      doc.text(record.tax.toLocaleString(), pageWidth - 60, yPos);
    }
    
    // Footer
    const footerY = doc.internal.pageSize.getHeight() - 20;
    doc.setFontSize(8);
    doc.setFont("helvetica", "normal");
    doc.setTextColor(128, 128, 128);
    doc.text("This is a computer-generated document. For official tax filing, please consult FIRS guidelines.", pageWidth / 2, footerY, { align: "center" });
    doc.text("© 2026 TaxCalc Pro Nigeria", pageWidth / 2, footerY + 6, { align: "center" });
    
    // Save the PDF
    doc.save(`tax-report-${record.date.replace(/\//g, "-")}.pdf`);
  };

  if (history.length === 0) {
    return (
      <div className="bg-card rounded-2xl p-8 shadow-sm border border-border text-center">
        <p className="text-muted-foreground">
          No saved scenarios yet. Calculate your tax and save to see them here.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <h2 className="text-xl font-bold text-foreground">Saved Scenarios</h2>
      
      <div className="grid gap-4">
        {history.map((h) => (
          <div
            key={h.id}
            className="bg-card rounded-2xl p-5 shadow-sm border border-border"
          >
            <div className="flex items-start justify-between gap-4">
              <div className="flex-1">
                <p className="text-2xl font-bold text-primary">
                  &#8358;{h.tax.toLocaleString()}
                </p>
                <p className="text-sm text-muted-foreground mt-1">
                  {h.type} &bull; {h.date}
                </p>
                
                {h.breakdown && h.breakdown.length > 0 && (
                  <div className="mt-3 pt-3 border-t border-border space-y-1">
                    {h.breakdown.map((b, i) => (
                      <p key={i} className="text-xs text-muted-foreground">
                        {b.label}: &#8358;{b.val.toLocaleString()}
                      </p>
                    ))}
                  </div>
                )}
              </div>
              
              <div className="flex items-center gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => downloadPDF(h)}
                  className="gap-2"
                >
                  <Download className="w-4 h-4" />
                  PDF
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => deleteRecord(h.id)}
                  className="text-destructive hover:text-destructive hover:bg-destructive/10"
                >
                  <Trash2 className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
