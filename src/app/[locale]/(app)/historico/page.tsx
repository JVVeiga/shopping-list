"use client";

import { useTranslations, useLocale } from "next-intl";
import { useRouter } from "next/navigation";
import { useHistory } from "@/hooks/use-history";
import { listClient } from "@/services/client/list.client";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { formatCurrency } from "@/lib/utils";
import { Copy, CalendarCheck } from "lucide-react";

export default function HistoricoPage() {
  const t = useTranslations();
  const locale = useLocale();
  const router = useRouter();
  const { lists, isLoading, mutate } = useHistory();

  async function handleDuplicate(listId: string) {
    const newList = await listClient.duplicate(listId);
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
      <h1 className="text-2xl font-bold">{t("history.title")}</h1>

      {lists.length === 0 ? (
        <div className="py-12 text-center">
          <CalendarCheck className="mx-auto h-12 w-12 text-muted-foreground/50" />
          <p className="mt-4 text-muted-foreground">{t("history.empty")}</p>
        </div>
      ) : (
        <div className="space-y-3">
          {lists.map((list: any) => (
            <Card key={list.id}>
              <CardHeader className="pb-2">
                <div className="flex items-center justify-between">
                  <CardTitle className="text-base">{list.name}</CardTitle>
                  <Badge variant="secondary">{t("lists.status.completed")}</Badge>
                </div>
              </CardHeader>
              <CardContent>
                <div className="flex items-center justify-between">
                  <div className="space-y-1 text-sm text-muted-foreground">
                    <p>{t("lists.itemCount", { count: list._count?.items || 0 })}</p>
                    {list.completedAt && (
                      <p className="flex items-center gap-1.5">
                        <CalendarCheck className="h-3.5 w-3.5" />
                        {t("history.completedAt", {
                          date: new Date(list.completedAt).toLocaleDateString(locale),
                        })}
                      </p>
                    )}
                    {list.totalEstimate && (
                      <p>{t("lists.estimatedTotal")}: {formatCurrency(Number(list.totalEstimate), locale)}</p>
                    )}
                  </div>
                  <Button
                    variant="outline"
                    size="sm"
                    className="gap-1.5"
                    onClick={() => handleDuplicate(list.id)}
                  >
                    <Copy className="h-4 w-4" />
                    {t("lists.duplicate")}
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
