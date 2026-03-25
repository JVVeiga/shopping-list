import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { getTranslations } from "next-intl/server";

export default async function DashboardPage() {
  const session = await getServerSession(authOptions);
  const t = await getTranslations("dashboard");

  return (
    <div>
      <h1 className="text-3xl font-bold">
        {t("welcome", { name: session?.user?.name || "" })}
      </h1>
      <p className="mt-2 text-muted-foreground">{t("title")}</p>
    </div>
  );
}
