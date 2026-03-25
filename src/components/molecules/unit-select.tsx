"use client";

import { useTranslations } from "next-intl";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { UNITS } from "@/lib/constants";

interface UnitSelectProps {
  value: string | null;
  onChange: (value: string | null) => void;
}

export function UnitSelect({ value, onChange }: UnitSelectProps) {
  const t = useTranslations("items");

  return (
    <Select
      value={value || ""}
      onValueChange={(val) => onChange(val || null)}
    >
      <SelectTrigger className="w-full">
        <SelectValue placeholder="-" />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="">-</SelectItem>
        {UNITS.map((unit) => (
          <SelectItem key={unit} value={unit}>
            {t(`units.${unit}`)}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}
