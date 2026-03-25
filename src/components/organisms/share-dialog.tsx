"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Separator } from "@/components/ui/separator";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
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
import { useIsMobile } from "@/hooks/use-is-mobile";
import { useShares } from "@/hooks/use-shares";
import { shareClient } from "@/services/client/share.client";
import { Users, Trash2, Crown } from "lucide-react";

interface ShareDialogProps {
  listId: string;
  listName: string;
  ownerId: string;
  ownerName: string | null;
  ownerEmail: string | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function ShareDialog({
  listId,
  listName,
  ownerId,
  ownerName,
  ownerEmail,
  open,
  onOpenChange,
}: ShareDialogProps) {
  const t = useTranslations();
  const isMobile = useIsMobile();
  const { shares, mutate } = useShares(listId);
  const [email, setEmail] = useState("");
  const [role, setRole] = useState<string>("VIEWER");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleShare(e: React.FormEvent) {
    e.preventDefault();
    if (!email.trim()) return;
    setError("");
    setLoading(true);

    try {
      await shareClient.share(listId, { email: email.trim(), role });
      setEmail("");
      mutate();
    } catch (err: any) {
      setError(err.message || t("errors.generic"));
    } finally {
      setLoading(false);
    }
  }

  async function handleRemove(shareId: string) {
    try {
      await shareClient.unshare(listId, shareId);
      mutate();
    } catch {
      // ignore
    }
  }

  async function handleRoleChange(shareId: string, newRole: string) {
    try {
      await shareClient.updateRole(listId, shareId, newRole);
      mutate();
    } catch {
      // ignore
    }
  }

  function getInitials(name: string | null, email: string | null) {
    if (name)
      return name
        .split(" ")
        .map((n) => n[0])
        .join("")
        .toUpperCase()
        .slice(0, 2);
    if (email) return email[0].toUpperCase();
    return "?";
  }

  const content = (
    <div className="space-y-4 p-4 pt-0">
      {/* Invite form */}
      <form onSubmit={handleShare} className="space-y-3">
        <div className="space-y-1.5">
          <Label className="text-xs">{t("share.invite")}</Label>
          <div className="flex gap-2">
            <Input
              type="email"
              placeholder={t("auth.emailPlaceholder")}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="flex-1"
            />
            <Select value={role} onValueChange={(val) => val && setRole(val)}>
              <SelectTrigger className="w-32">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="VIEWER">{t("share.viewer")}</SelectItem>
                <SelectItem value="EDITOR">{t("share.editor")}</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
        {error && <p className="text-sm text-destructive">{error}</p>}
        <Button
          type="submit"
          className="w-full"
          disabled={loading || !email.trim()}
        >
          {loading ? t("common.loading") : t("common.add")}
        </Button>
      </form>

      <Separator />

      {/* Collaborators list */}
      <div className="space-y-1">
        <Label className="text-xs">{t("share.collaborators")}</Label>

        {/* Owner */}
        <div className="flex items-center justify-between py-2">
          <div className="flex items-center gap-3">
            <Avatar className="h-8 w-8">
              <AvatarFallback className="text-xs">
                {getInitials(ownerName, ownerEmail)}
              </AvatarFallback>
            </Avatar>
            <div>
              <p className="text-sm font-medium">{ownerName || ownerEmail}</p>
              {ownerName && ownerEmail && (
                <p className="text-xs text-muted-foreground">{ownerEmail}</p>
              )}
            </div>
          </div>
          <div className="flex items-center gap-1.5">
            <Crown className="h-3.5 w-3.5 text-amber-500" />
            <span className="text-xs text-muted-foreground">{t("share.owner")}</span>
          </div>
        </div>

        {/* Shared users */}
        {shares.map((share: any) => (
          <div
            key={share.id}
            className="flex items-center justify-between py-2"
          >
            <div className="flex items-center gap-3">
              <Avatar className="h-8 w-8">
                <AvatarFallback className="text-xs">
                  {getInitials(share.user?.name, share.user?.email)}
                </AvatarFallback>
              </Avatar>
              <div>
                <p className="text-sm font-medium">
                  {share.user?.name || share.user?.email || share.invitedEmail}
                </p>
                {share.user?.name && share.user?.email && (
                  <p className="text-xs text-muted-foreground">
                    {share.user.email}
                  </p>
                )}
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Select
                value={share.role}
                onValueChange={(val) => val && handleRoleChange(share.id, val)}
              >
                <SelectTrigger className="w-28 h-7">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="VIEWER">{t("share.viewer")}</SelectItem>
                  <SelectItem value="EDITOR">{t("share.editor")}</SelectItem>
                </SelectContent>
              </Select>
              <Button
                variant="ghost"
                size="sm"
                className="h-7 w-7 p-0 text-destructive"
                onClick={() => handleRemove(share.id)}
              >
                <Trash2 className="h-3.5 w-3.5" />
              </Button>
            </div>
          </div>
        ))}

        {shares.length === 0 && (
          <p className="text-sm text-muted-foreground py-2">
            {t("lists.empty")}
          </p>
        )}
      </div>
    </div>
  );

  if (isMobile) {
    return (
      <Sheet open={open} onOpenChange={onOpenChange}>
        <SheetContent side="bottom">
          <div className="mx-auto mb-2 h-1.5 w-12 rounded-full bg-muted" />
          <SheetHeader>
            <SheetTitle className="flex items-center gap-2">
              <Users className="h-4 w-4" />
              {t("share.title")}
            </SheetTitle>
          </SheetHeader>
          {content}
        </SheetContent>
      </Sheet>
    );
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Users className="h-4 w-4" />
            {t("share.title")} — {listName}
          </DialogTitle>
        </DialogHeader>
        {content}
      </DialogContent>
    </Dialog>
  );
}
