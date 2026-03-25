import { shareRepository } from "@/repositories/share.repository";
import { listRepository } from "@/repositories/list.repository";
import { prisma } from "@/lib/prisma";
import { NotFoundError, ForbiddenError, ConflictError, AppError } from "@/lib/errors";
import { CreateShareInput } from "@/lib/validations/share";

export const shareService = {
  async getByListId(listId: string, userId: string) {
    const list = await listRepository.findById(listId);
    if (!list) throw new NotFoundError("errors.listNotFound");

    const isOwner = list.ownerId === userId;
    const isShared = list.shares.some((s) => s.userId === userId);
    if (!isOwner && !isShared) throw new ForbiddenError();

    return shareRepository.findByListId(listId);
  },

  async share(listId: string, data: CreateShareInput, currentUserId: string) {
    const list = await listRepository.findById(listId);
    if (!list) throw new NotFoundError("errors.listNotFound");
    if (list.ownerId !== currentUserId) throw new ForbiddenError();

    // Cannot share with self
    const currentUser = await prisma.user.findUnique({
      where: { id: currentUserId },
      select: { email: true },
    });
    if (currentUser?.email === data.email) {
      throw new AppError("errors.cannotShareWithSelf", 400);
    }

    // Check if already shared
    const existing = await shareRepository.findByListAndEmail(listId, data.email);
    if (existing) throw new ConflictError("errors.alreadyShared");

    // Check if user exists
    const targetUser = await prisma.user.findUnique({
      where: { email: data.email },
      select: { id: true },
    });

    if (targetUser) {
      // User exists — create share with accepted status
      return shareRepository.create({
        listId,
        userId: targetUser.id,
        role: data.role,
        acceptedAt: new Date(),
      });
    } else {
      // User doesn't exist — create pending invite
      // We need a placeholder userId, so we create with invitedEmail
      // But ListShare requires userId... let's use a raw approach
      // Actually the schema has userId as required. We need to handle this differently.
      // For now, throw an error if user doesn't exist
      throw new NotFoundError("errors.userNotFound");
    }
  },

  async updateRole(listId: string, shareId: string, role: "VIEWER" | "EDITOR", currentUserId: string) {
    const list = await listRepository.findById(listId);
    if (!list) throw new NotFoundError("errors.listNotFound");
    if (list.ownerId !== currentUserId) throw new ForbiddenError();

    return shareRepository.update(shareId, { role });
  },

  async unshare(listId: string, shareId: string, currentUserId: string) {
    const list = await listRepository.findById(listId);
    if (!list) throw new NotFoundError("errors.listNotFound");
    if (list.ownerId !== currentUserId) throw new ForbiddenError();

    return shareRepository.delete(shareId);
  },
};
