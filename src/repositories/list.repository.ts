import { prisma } from "@/lib/prisma";
import { ListStatus, Prisma } from "@prisma/client";

export const listRepository = {
  async findByOwnerOrShared(userId: string) {
    return prisma.shoppingList.findMany({
      where: {
        OR: [
          { ownerId: userId },
          { shares: { some: { userId } } },
        ],
      },
      include: {
        _count: { select: { items: true } },
        owner: { select: { id: true, name: true, email: true, image: true } },
        shares: {
          include: {
            user: { select: { id: true, name: true, email: true, image: true } },
          },
        },
      },
      orderBy: { updatedAt: "desc" },
    });
  },

  async findById(id: string) {
    return prisma.shoppingList.findUnique({
      where: { id },
      include: {
        owner: { select: { id: true, name: true, email: true, image: true } },
        items: {
          include: {
            category: true,
          },
          orderBy: [{ checked: "asc" }, { sortOrder: "asc" }, { createdAt: "desc" }],
        },
        shares: {
          include: {
            user: { select: { id: true, name: true, email: true, image: true } },
          },
        },
        _count: { select: { items: true } },
      },
    });
  },

  async create(data: { name: string; description?: string; ownerId: string }) {
    return prisma.shoppingList.create({
      data,
      include: {
        _count: { select: { items: true } },
        owner: { select: { id: true, name: true, email: true, image: true } },
      },
    });
  },

  async update(id: string, data: Prisma.ShoppingListUpdateInput) {
    return prisma.shoppingList.update({
      where: { id },
      data,
      include: {
        _count: { select: { items: true } },
        owner: { select: { id: true, name: true, email: true, image: true } },
      },
    });
  },

  async delete(id: string) {
    return prisma.shoppingList.delete({ where: { id } });
  },

  async updateTotalEstimate(listId: string) {
    const result = await prisma.listItem.aggregate({
      where: { listId },
      _sum: {
        estimatedPrice: true,
      },
    });
    return prisma.shoppingList.update({
      where: { id: listId },
      data: { totalEstimate: result._sum.estimatedPrice },
    });
  },
};
