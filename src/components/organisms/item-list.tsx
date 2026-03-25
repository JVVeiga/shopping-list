"use client";

import { useTranslations, useLocale } from "next-intl";
import { ItemCheckbox } from "@/components/molecules/item-checkbox";
import { CategoryIcon } from "@/components/atoms/category-icon";
import { PriceTag } from "@/components/atoms/price-tag";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface Item {
  id: string;
  name: string;
  quantity: number | string;
  unit?: string | null;
  estimatedPrice?: number | string | null;
  checked: boolean;
  category?: {
    id: string;
    name: string;
    icon?: string | null;
    color?: string | null;
  } | null;
}

interface ItemListProps {
  items: Item[];
  onToggle: (itemId: string, checked: boolean) => void;
  onDelete: (itemId: string) => void;
}

export function ItemList({ items, onToggle, onDelete }: ItemListProps) {
  const t = useTranslations();

  if (items.length === 0) {
    return (
      <div className="py-12 text-center">
        <p className="text-muted-foreground">{t("lists.noItems")}</p>
        <p className="text-sm text-muted-foreground">{t("lists.noItemsDescription")}</p>
      </div>
    );
  }

  // Group items by category
  const grouped = items.reduce<Record<string, Item[]>>((acc, item) => {
    const key = item.category?.name || t("categories.noCategory");
    if (!acc[key]) acc[key] = [];
    acc[key].push(item);
    return acc;
  }, {});

  // Sort: unchecked categories first
  const sortedGroups = Object.entries(grouped).sort(([, a], [, b]) => {
    const aAllChecked = a.every((i) => i.checked);
    const bAllChecked = b.every((i) => i.checked);
    if (aAllChecked && !bAllChecked) return 1;
    if (!aAllChecked && bAllChecked) return -1;
    return 0;
  });

  return (
    <div className="space-y-4">
      {sortedGroups.map(([categoryName, categoryItems]) => (
        <div key={categoryName}>
          <div className="flex items-center gap-2 mb-2">
            {categoryItems[0]?.category && (
              <CategoryIcon
                icon={categoryItems[0].category.icon}
                color={categoryItems[0].category.color}
                name={categoryItems[0].category.name}
              />
            )}
            <h3 className="text-sm font-medium text-muted-foreground">
              {categoryName}
            </h3>
            <span className="text-xs text-muted-foreground">
              ({categoryItems.length})
            </span>
          </div>
          <div className="space-y-1">
            {categoryItems.map((item) => (
              <div
                key={item.id}
                className="flex items-center justify-between rounded-md px-2 py-1.5 hover:bg-accent/50 group"
              >
                <ItemCheckbox
                  checked={item.checked}
                  onToggle={() => onToggle(item.id, !item.checked)}
                  label={`${item.name}${Number(item.quantity) > 1 ? ` (${item.quantity} ${item.unit || ""})` : ""}`}
                />
                <div className="flex items-center gap-2">
                  <PriceTag value={item.estimatedPrice ? Number(item.estimatedPrice) : null} />
                  <Button
                    variant="ghost"
                    size="sm"
                    className="h-7 w-7 p-0 opacity-0 group-hover:opacity-100 transition-opacity text-destructive"
                    onClick={() => onDelete(item.id)}
                  >
                    ×
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
