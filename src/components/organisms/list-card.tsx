"use client";

import { useTranslations } from "next-intl";
import { useLocale } from "next-intl";
import { Link } from "@/i18n/routing";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { StatusDot } from "@/components/atoms/status-dot";
import { formatCurrency } from "@/lib/utils";

interface ListCardProps {
  list: {
    id: string;
    name: string;
    description?: string | null;
    status: "ACTIVE" | "COMPLETED" | "ARCHIVED";
    totalEstimate?: string | number | null;
    ownerId: string;
    _count: { items: number };
    owner: { id: string; name: string | null };
    shares?: Array<{ userId: string }>;
  };
  currentUserId: string;
}

export function ListCard({ list, currentUserId }: ListCardProps) {
  const t = useTranslations();
  const locale = useLocale();
  const isShared = list.ownerId !== currentUserId;

  return (
    <Link href={`/listas/${list.id}`}>
      <Card className="transition-colors hover:bg-accent/50 cursor-pointer">
        <CardHeader className="pb-2">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <StatusDot status={list.status} />
              <CardTitle className="text-lg">{list.name}</CardTitle>
            </div>
            {isShared && (
              <Badge variant="secondary">{t("lists.sharedWithMe")}</Badge>
            )}
          </div>
          {list.description && (
            <p className="text-sm text-muted-foreground">{list.description}</p>
          )}
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-between text-sm text-muted-foreground">
            <span>{t("lists.itemCount", { count: list._count.items })}</span>
            {list.totalEstimate && (
              <span className="font-medium">
                {formatCurrency(Number(list.totalEstimate), locale)}
              </span>
            )}
          </div>
        </CardContent>
      </Card>
    </Link>
  );
}
