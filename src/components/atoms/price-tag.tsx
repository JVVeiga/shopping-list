"use client";

import { useLocale } from "next-intl";
import { formatCurrency } from "@/lib/utils";
import { cn } from "@/lib/utils";

interface PriceTagProps {
  value: number | null | undefined;
  className?: string;
}

export function PriceTag({ value, className }: PriceTagProps) {
  const locale = useLocale();

  if (value == null) return null;

  return (
    <span className={cn("text-sm font-medium text-muted-foreground", className)}>
      {formatCurrency(Number(value), locale)}
    </span>
  );
}
