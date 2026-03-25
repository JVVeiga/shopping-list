"use client";

import { useTranslations } from "next-intl";
import { useSession, signOut } from "next-auth/react";
import { Link, usePathname } from "@/i18n/routing";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/atoms/theme-toggle";
import { cn } from "@/lib/utils";
import {
  LayoutDashboard,
  ShoppingCart,
  ClockArrowUp,
  LogOut,
  User,
} from "lucide-react";
import { InstallPrompt } from "@/components/organisms/install-prompt";

const navItems = [
  { href: "/painel", labelKey: "nav.dashboard", icon: LayoutDashboard },
  { href: "/listas", labelKey: "nav.lists", icon: ShoppingCart },
  { href: "/historico", labelKey: "nav.history", icon: ClockArrowUp },
] as const;

export function AppLayout({ children }: { children: React.ReactNode }) {
  const t = useTranslations();
  const { data: session } = useSession();
  const pathname = usePathname();

  return (
    <div className="min-h-screen bg-background pb-16 md:pb-0">
      {/* Top header */}
      <header className="sticky top-0 z-50 border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container mx-auto flex h-14 items-center justify-between px-4">
          <Link href="/painel" className="flex items-center gap-2 text-lg font-bold">
            <ShoppingCart className="h-5 w-5" />
            <span className="hidden sm:inline">{t("nav.appName")}</span>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "flex items-center gap-2 px-3 py-2 rounded-md text-sm font-medium transition-colors",
                    pathname.startsWith(item.href)
                      ? "bg-accent text-accent-foreground"
                      : "text-muted-foreground hover:text-foreground hover:bg-accent/50"
                  )}
                >
                  <Icon className="h-4 w-4" />
                  {t(item.labelKey)}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-1">
            <div className="hidden sm:flex items-center gap-1 mr-1">
              <User className="h-3.5 w-3.5 text-muted-foreground" />
              <span className="text-sm text-muted-foreground max-w-32 truncate">
                {session?.user?.name || session?.user?.email}
              </span>
            </div>
            <ThemeToggle />
            <Button
              variant="ghost"
              size="sm"
              className="gap-1.5"
              onClick={() => signOut({ callbackUrl: "/login" })}
            >
              <LogOut className="h-4 w-4" />
              <span className="hidden sm:inline">{t("auth.logout")}</span>
            </Button>
          </div>
        </div>
      </header>

      {/* Main content */}
      <main className="container mx-auto px-4 py-6">
        {children}
      </main>

      {/* Mobile bottom nav */}
      <nav className="fixed bottom-0 left-0 right-0 z-50 border-t bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 md:hidden">
        <div className="flex items-center justify-around py-2">
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "flex flex-col items-center gap-1 px-4 py-1.5 rounded-md text-xs transition-colors min-w-16",
                  pathname.startsWith(item.href)
                    ? "text-primary"
                    : "text-muted-foreground"
                )}
              >
                <Icon className={cn(
                  "h-5 w-5",
                  pathname.startsWith(item.href) && "stroke-[2.5]"
                )} />
                {t(item.labelKey)}
              </Link>
            );
          })}
        </div>
      </nav>
      <InstallPrompt />
    </div>
  );
}
