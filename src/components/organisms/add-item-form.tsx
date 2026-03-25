"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { CategorySelect } from "@/components/molecules/category-select";
import { UnitSelect } from "@/components/molecules/unit-select";
import { CurrencyInput } from "@/components/molecules/currency-input";
import { useIsMobile } from "@/hooks/use-is-mobile";
import { Plus } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";

interface AddItemFormProps {
  onAdd: (item: {
    name: string;
    quantity: number;
    unit: string | null;
    estimatedPrice: number | null;
    categoryId: string | null;
  }) => void;
  loading?: boolean;
}

function ItemFormFields({
  onSubmit,
  loading,
}: {
  onSubmit: (item: {
    name: string;
    quantity: number;
    unit: string | null;
    estimatedPrice: number | null;
    categoryId: string | null;
  }) => void;
  loading?: boolean;
}) {
  const t = useTranslations();
  const [name, setName] = useState("");
  const [quantity, setQuantity] = useState("1");
  const [unit, setUnit] = useState<string | null>(null);
  const [price, setPrice] = useState<number | null>(null);
  const [categoryId, setCategoryId] = useState<string | null>(null);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!name.trim()) return;

    onSubmit({
      name: name.trim(),
      quantity: Number(quantity) || 1,
      unit,
      estimatedPrice: price,
      categoryId,
    });

    setName("");
    setQuantity("1");
    setPrice(null);
    setCategoryId(null);
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="space-y-1.5">
        <Label className="text-xs">{t("items.name")}</Label>
        <Input
          placeholder={t("items.name")}
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
          autoFocus
        />
      </div>
      <div className="grid grid-cols-2 gap-3">
        <div>
          <Label className="text-xs mb-1.5 block">{t("items.quantity")}</Label>
          <Input
            type="number"
            min="0.01"
            step="0.01"
            value={quantity}
            onChange={(e) => setQuantity(e.target.value)}
          />
        </div>
        <div>
          <Label className="text-xs mb-1.5 block">{t("items.unit")}</Label>
          <UnitSelect value={unit} onChange={setUnit} />
        </div>
        <div>
          <Label className="text-xs mb-1.5 block">{t("items.price")}</Label>
          <CurrencyInput value={price} onChange={setPrice} />
        </div>
        <div>
          <Label className="text-xs mb-1.5 block">{t("items.category")}</Label>
          <CategorySelect value={categoryId} onChange={setCategoryId} />
        </div>
      </div>
      <Button type="submit" className="w-full" disabled={loading || !name.trim()}>
        {t("common.add")}
      </Button>
    </form>
  );
}

export function AddItemForm({ onAdd, loading }: AddItemFormProps) {
  const t = useTranslations();
  const isMobile = useIsMobile();
  const [open, setOpen] = useState(false);

  function handleAdd(item: {
    name: string;
    quantity: number;
    unit: string | null;
    estimatedPrice: number | null;
    categoryId: string | null;
  }) {
    onAdd(item);
    // Keep open for adding multiple items
  }

  const formContent = <ItemFormFields onSubmit={handleAdd} loading={loading} />;

  return (
    <>
      {/* Trigger: botão normal no desktop, FAB no mobile */}
      {isMobile ? (
        <Button
          onClick={() => setOpen(true)}
          className="fixed bottom-20 right-4 z-40 h-14 w-14 rounded-full shadow-lg"
        >
          <Plus className="h-6 w-6" />
        </Button>
      ) : (
        <Button onClick={() => setOpen(true)} className="gap-2">
          <Plus className="h-4 w-4" />
          {t("lists.addItem")}
        </Button>
      )}

      {/* Desktop: Dialog centralizado */}
      {!isMobile && (
        <Dialog open={open} onOpenChange={setOpen}>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>{t("lists.addItem")}</DialogTitle>
            </DialogHeader>
            <div className="py-2">
              {formContent}
            </div>
          </DialogContent>
        </Dialog>
      )}

      {/* Mobile/Tablet: Bottom sheet */}
      {isMobile && (
        <Sheet open={open} onOpenChange={setOpen}>
          <SheetContent side="bottom">
            <div className="mx-auto mb-2 h-1.5 w-12 rounded-full bg-muted" />
            <SheetHeader>
              <SheetTitle>{t("lists.addItem")}</SheetTitle>
            </SheetHeader>
            <div className="p-4 pt-0 pb-8">
              {formContent}
            </div>
          </SheetContent>
        </Sheet>
      )}
    </>
  );
}
