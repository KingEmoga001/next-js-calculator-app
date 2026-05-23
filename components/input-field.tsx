"use client";

import { useState, useEffect } from "react";

interface InputFieldProps {
  label: string;
  val: number;
  onChange: (value: number) => void;
}

export function InputField({ label, val, onChange }: InputFieldProps) {
  const [displayValue, setDisplayValue] = useState(val.toString());

  useEffect(() => {
    setDisplayValue(val === 0 ? "" : val.toLocaleString());
  }, [val]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const rawValue = e.target.value.replace(/,/g, "");
    
    if (rawValue === "") {
      setDisplayValue("");
      onChange(0);
    } else if (!isNaN(Number(rawValue))) {
      const intVal = parseInt(rawValue, 10);
      setDisplayValue(intVal.toLocaleString());
      onChange(intVal);
    }
  };

  return (
    <div className="space-y-2">
      <label className="text-sm font-medium text-foreground">{label}</label>
      <input
        type="text"
        value={displayValue}
        onChange={handleChange}
        placeholder="0"
        className="w-full px-4 py-3 rounded-xl border border-input bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring transition-colors"
      />
    </div>
  );
}
