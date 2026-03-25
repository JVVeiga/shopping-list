"use client";

import { useTranslations } from "next-intl";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useLists } from "@/hooks/use-lists";
import { listClient } from "@/services/client/list.client";
import { ListCard } from "@/components/organisms/list-card";
import { CreateListDialog } from "@/components/organisms/create-list-dialog";
import { Button } from "@/components/ui/button";

export default function ListasPage() {
  const t = useTranslations();
  const { data: session } = useSession();
  const { lists, isLoading, mutate } = useLists();
  const router = useRouter();

  async function handleCreate(data: { name: string; description?: string }) {
    const newList = await listClient.create(data);
    mutate();
    router.push(`/listas/${newList.id}`);
  }

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-12">
        <p className="text-muted-foreground">{t("common.loading")}</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">{t("lists.title")}</h1>
        <CreateListDialog onCreateList={handleCreate}>
          <Button>{t("lists.create")}</Button>
        </CreateListDialog>
      </div>

      {lists.length === 0 ? (
        <div className="py-12 text-center">
          <p className="text-lg text-muted-foreground">{t("lists.empty")}</p>
          <p className="text-sm text-muted-foreground">{t("lists.emptyDescription")}</p>
          <CreateListDialog onCreateList={handleCreate}>
            <Button className="mt-4">{t("lists.create")}</Button>
          </CreateListDialog>
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {lists.map((list: any) => (
            <ListCard
              key={list.id}
              list={list}
              currentUserId={session?.user?.id || ""}
            />
          ))}
        </div>
      )}
    </div>
  );
}
