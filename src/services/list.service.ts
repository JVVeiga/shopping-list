import { listRepository } from "@/repositories/list.repository";
import { suggestionRepository } from "@/repositories/suggestion.repository";
import { NotFoundError, ForbiddenError } from "@/lib/errors";
import { CreateListInput, UpdateListInput } from "@/lib/validations/list";

export const listService = {
  async getAll(userId: string) {
    return listRepository.findByOwnerOrShared(userId);
  },

  async getById(id: string, userId: string) {
    const list = await listRepository.findById(id);
    if (!list) {
      throw new NotFoundError("errors.listNotFound");
    }

    const isOwner = list.ownerId === userId;
    const isShared = list.shares.some((s) => s.userId === userId);
    if (!isOwner && !isShared) {
      throw new ForbiddenError();
    }

    return list;
  },

  async create(data: CreateListInput, userId: string) {
    return listRepository.create({
      name: data.name,
      description: data.description,
      ownerId: userId,
    });
  },

  async update(id: string, data: UpdateListInput, userId: string) {
    const list = await this.getById(id, userId);

    const isOwner = list.ownerId === userId;
    const share = list.shares.find((s) => s.userId === userId);
    if (!isOwner && share?.role !== "EDITOR") {
      throw new ForbiddenError();
    }

    return listRepository.update(id, data);
  },

  async delete(id: string, userId: string) {
    const list = await this.getById(id, userId);
    if (list.ownerId !== userId) {
      throw new ForbiddenError();
    }
    return listRepository.delete(id);
  },

  async complete(id: string, userId: string) {
    const list = await this.getById(id, userId);
    if (list.ownerId !== userId) throw new ForbiddenError();

    // Update list status
    const completed = await listRepository.update(id, {
      status: "COMPLETED",
      completedAt: new Date(),
    });

    // Upsert suggestions from checked items
    const checkedItems = list.items.filter((item: any) => item.checked);
    for (const item of checkedItems) {
      await suggestionRepository.upsert({
        userId,
        itemName: item.name,
        categoryId: item.categoryId,
        quantity: Number(item.quantity),
        price: item.estimatedPrice ? Number(item.estimatedPrice) : null,
      });
    }

    return completed;
  },

  async duplicate(id: string, userId: string) {
    const list = await this.getById(id, userId);

    // Create new list
    const newList = await listRepository.create({
      name: list.name,
      description: list.description || undefined,
      ownerId: userId,
    });

    // Copy items (unchecked)
    const { prisma } = await import("@/lib/prisma");
    for (const item of list.items) {
      await prisma.listItem.create({
        data: {
          name: item.name,
          quantity: item.quantity,
          unit: item.unit,
          estimatedPrice: item.estimatedPrice,
          categoryId: item.categoryId,
          sortOrder: item.sortOrder,
          listId: newList.id,
        },
      });
    }

    // Update total estimate
    await listRepository.updateTotalEstimate(newList.id);

    return listRepository.findById(newList.id);
  },

  async getCompleted(userId: string) {
    const { prisma } = await import("@/lib/prisma");
    return prisma.shoppingList.findMany({
      where: {
        OR: [
          { ownerId: userId, status: "COMPLETED" },
          { shares: { some: { userId } }, status: "COMPLETED" },
        ],
      },
      include: {
        _count: { select: { items: true } },
        owner: { select: { id: true, name: true, email: true, image: true } },
      },
      orderBy: { completedAt: "desc" },
    });
  },
};
