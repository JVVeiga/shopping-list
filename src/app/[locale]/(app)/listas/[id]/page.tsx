"use client";

import { use, useState } from "react";
import { useTranslations, useLocale } from "next-intl";
import { useRouter } from "next/navigation";
import { useListDetail } from "@/hooks/use-list-items";
import { itemClient } from "@/services/client/item.client";
import { listClient } from "@/services/client/list.client";
import { AddItemForm } from "@/components/organisms/add-item-form";
import { ItemList } from "@/components/organisms/item-list";
import { ConfirmDeleteDialog } from "@/components/organisms/confirm-delete-dialog";
import { Button } from "@/components/ui/button";
import { formatCurrency } from "@/lib/utils";
import { Link } from "@/i18n/routing";
import { ShareDialog } from "@/components/organisms/share-dialog";
import { CheckCircle, Copy, Trash2, Users } from "lucide-react";

export default function ListDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const t = useTranslations();
  const locale = useLocale();
  const router = useRouter();
  const { list, isLoading, mutate } = useListDetail(id);

  async function handleAddItem(data: {
    name: string;
    quantity: number;
    unit: string | null;
    estimatedPrice: number | null;
    categoryId: string | null;
  }) {
    await itemClient.create(id, data);
    mutate();
  }

  async function handleToggle(itemId: string, checked: boolean) {
    await itemClient.toggleChecked(id, itemId, checked);
    mutate();
  }

  async function handleDeleteItem(itemId: string) {
    await itemClient.delete(id, itemId);
    mutate();
  }

  async function handleComplete() {
    await listClient.complete(id);
    mutate();
  }

  async function handleDuplicate() {
    const newList = await listClient.duplicate(id);
    router.push(`/listas/${newList.id}`);
  }

  const [deleteOpen, setDeleteOpen] = useState(false);
  const [shareOpen, setShareOpen] = useState(false);

  async function handleDeleteList() {
    await listClient.delete(id);
    router.push("/listas");
  }

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-12">
        <p className="text-muted-foreground">{t("common.loading")}</p>
      </div>
    );
  }

  if (!list) {
    return (
      <div className="py-12 text-center">
        <p className="text-muted-foreground">{t("errors.listNotFound")}</p>
        <Link href="/listas">
          <Button variant="outline" className="mt-4">{t("common.back")}</Button>
        </Link>
      </div>
    );
  }

  const checkedCount = list.items?.filter((i: any) => i.checked).length || 0;
  const totalCount = list.items?.length || 0;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-start justify-between">
        <div>
          <div className="flex items-center gap-2">
            <Link href="/listas" className="text-muted-foreground hover:text-foreground">
              ←
            </Link>
            <h1 className="text-2xl font-bold">{list.name}</h1>
          </div>
          {list.description && (
            <p className="mt-1 text-muted-foreground">{list.description}</p>
          )}
        </div>
        <div className="flex items-center gap-2">
          {list.status === "ACTIVE" && (
            <AddItemForm onAdd={handleAddItem} />
          )}
          {list.status === "ACTIVE" && (
            <Button variant="outline" size="sm" className="gap-1.5" onClick={handleComplete}>
              <CheckCircle className="h-4 w-4" />
              <span className="hidden sm:inline">{t("lists.complete")}</span>
            </Button>
          )}
          {list.status === "COMPLETED" && (
            <Button variant="outline" size="sm" className="gap-1.5" onClick={handleDuplicate}>
              <Copy className="h-4 w-4" />
              <span className="hidden sm:inline">{t("lists.duplicate")}</span>
            </Button>
          )}
          <Button variant="outline" size="sm" className="gap-1.5" onClick={() => setShareOpen(true)}>
            <Users className="h-4 w-4" />
            <span className="hidden sm:inline">{t("lists.share")}</span>
          </Button>
          <Button variant="ghost" size="sm" className="text-destructive" onClick={() => setDeleteOpen(true)}>
            <Trash2 className="h-4 w-4" />
            <span className="hidden sm:inline">{t("lists.delete")}</span>
          </Button>
        </div>
      </div>

      {/* Stats */}
      <div className="flex gap-4 text-sm text-muted-foreground">
        <span>
          {checkedCount}/{totalCount} {t("items.checked").toLowerCase()}
        </span>
        {list.totalEstimate && (
          <span>
            {t("lists.estimatedTotal")}: {formatCurrency(Number(list.totalEstimate), locale)}
          </span>
        )}
      </div>

      {/* Progress bar */}
      {totalCount > 0 && (
        <div className="h-2 rounded-full bg-muted overflow-hidden">
          <div
            className="h-full rounded-full bg-primary transition-all"
            style={{ width: `${(checkedCount / totalCount) * 100}%` }}
          />
        </div>
      )}

      {/* Share dialog */}
      <ShareDialog
        listId={id}
        listName={list.name}
        ownerId={list.ownerId}
        ownerName={list.owner?.name}
        ownerEmail={list.owner?.email}
        open={shareOpen}
        onOpenChange={setShareOpen}
      />

      {/* Delete confirmation */}
      <ConfirmDeleteDialog
        open={deleteOpen}
        onOpenChange={setDeleteOpen}
        title={t("lists.delete")}
        description={t("lists.deleteConfirmDescription")}
        onConfirm={handleDeleteList}
      />

      {/* Items list */}
      <ItemList
        items={list.items || []}
        onToggle={handleToggle}
        onDelete={handleDeleteItem}
      />
    </div>
  );
}
