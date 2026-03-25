"use client";

import { useTranslations, useLocale } from "next-intl";
import { useSession } from "next-auth/react";
import { useDashboard } from "@/hooks/use-dashboard";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { StatusDot } from "@/components/atoms/status-dot";
import { CategoryIcon } from "@/components/atoms/category-icon";
import { formatCurrency } from "@/lib/utils";
import { Link } from "@/i18n/routing";
import {
  ShoppingCart,
  CheckCircle,
  TrendingUp,
  Star,
} from "lucide-react";

export default function DashboardPage() {
  const t = useTranslations();
  const locale = useLocale();
  const { data: session } = useSession();
  const { stats, isLoading } = useDashboard();

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-12">
        <p className="text-muted-foreground">{t("common.loading")}</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">
        {t("dashboard.welcome", { name: session?.user?.name || "" })}
      </h1>

      {/* Stats cards */}
      <div className="grid gap-4 sm:grid-cols-3">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              {t("nav.lists")}
            </CardTitle>
            <ShoppingCart className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold">{stats?.activeLists ?? 0}</p>
            <p className="text-xs text-muted-foreground">{t("lists.status.active").toLowerCase()}</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              {t("dashboard.thisMonth")}
            </CardTitle>
            <CheckCircle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold">{stats?.completedThisMonth ?? 0}</p>
            <p className="text-xs text-muted-foreground">{t("lists.status.completed").toLowerCase()}</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              {t("dashboard.spendingEstimate")}
            </CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold">
              {formatCurrency(stats?.monthlySpending ?? 0, locale)}
            </p>
            <p className="text-xs text-muted-foreground">{t("dashboard.thisMonth").toLowerCase()}</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Recent lists */}
        <Card>
          <CardHeader>
            <CardTitle className="text-base">{t("dashboard.recentLists")}</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {stats?.recentLists?.length === 0 && (
              <p className="text-sm text-muted-foreground">{t("lists.empty")}</p>
            )}
            {stats?.recentLists?.map((list: any) => (
              <Link
                key={list.id}
                href={`/listas/${list.id}`}
                className="flex items-center justify-between rounded-md p-2 hover:bg-accent/50 transition-colors"
              >
                <div className="flex items-center gap-2">
                  <StatusDot status={list.status} />
                  <span className="text-sm font-medium">{list.name}</span>
                </div>
                <span className="text-xs text-muted-foreground">
                  {t("lists.itemCount", { count: list._count?.items || 0 })}
                </span>
              </Link>
            ))}
          </CardContent>
        </Card>

        {/* Frequent items */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base">
              <Star className="h-4 w-4" />
              {t("dashboard.frequentItems")}
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            {stats?.frequentItems?.length === 0 && (
              <p className="text-sm text-muted-foreground">{t("history.empty")}</p>
            )}
            {stats?.frequentItems?.map((item: any) => (
              <div
                key={item.id}
                className="flex items-center justify-between py-1"
              >
                <div className="flex items-center gap-2">
                  {item.category && (
                    <CategoryIcon
                      icon={item.category.icon}
                      color={item.category.color}
                      name={item.category.name}
                    />
                  )}
                  <span className="text-sm capitalize">{item.itemName}</span>
                </div>
                <Badge variant="secondary" className="text-xs">
                  {item.frequency}x
                </Badge>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
