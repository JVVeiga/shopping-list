"use client";

import { useTranslations } from "next-intl";
import { useCategories } from "@/hooks/use-categories";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

interface CategorySelectProps {
  value: string | null;
  onChange: (value: string | null) => void;
}

export function CategorySelect({ value, onChange }: CategorySelectProps) {
  const t = useTranslations("categories");
  const { categories } = useCategories();

  return (
    <Select
      value={value || ""}
      onValueChange={(val) => onChange(val || null)}
    >
      <SelectTrigger className="w-full">
        <SelectValue placeholder={t("noCategory")} />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="">{t("noCategory")}</SelectItem>
        {categories.map((cat: any) => (
          <SelectItem key={cat.id} value={cat.id}>
            {cat.icon} {cat.name}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}
