"use client";

import { CheckCircle } from "lucide-react";

interface ToastProps {
  message: string;
}

export function Toast({ message }: ToastProps) {
  return (
    <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 animate-in fade-in slide-in-from-bottom-4 duration-300">
      <div className="flex items-center gap-2 bg-primary text-primary-foreground px-4 py-3 rounded-xl shadow-lg">
        <CheckCircle className="w-5 h-5" />
        <span className="font-medium text-sm">{message}</span>
      </div>
    </div>
  );
}
