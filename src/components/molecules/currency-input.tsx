"use client";

import { NumericFormat } from "react-number-format";
import { useLocale } from "next-intl";
import { cn } from "@/lib/utils";

interface CurrencyInputProps {
  value: number | null;
  onChange: (value: number | null) => void;
  placeholder?: string;
  className?: string;
}

export function CurrencyInput({ value, onChange, placeholder, className }: CurrencyInputProps) {
  const locale = useLocale();
  const isBRL = locale !== "en";

  return (
    <NumericFormat
      value={value ?? ""}
      onValueChange={(values) => {
        onChange(values.floatValue ?? null);
      }}
      thousandSeparator={isBRL ? "." : ","}
      decimalSeparator={isBRL ? "," : "."}
      prefix={isBRL ? "R$ " : "$ "}
      decimalScale={2}
      fixedDecimalScale
      allowNegative={false}
      placeholder={placeholder ?? (isBRL ? "R$ 0,00" : "$ 0.00")}
      className={cn(
        "flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-xs transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50",
        className
      )}
    />
  );
}
