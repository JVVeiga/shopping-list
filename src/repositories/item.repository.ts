import { prisma } from "@/lib/prisma";
import { Prisma } from "@prisma/client";

export const itemRepository = {
  async findByListId(listId: string) {
    return prisma.listItem.findMany({
      where: { listId },
      include: { category: true },
      orderBy: [{ checked: "asc" }, { sortOrder: "asc" }, { createdAt: "desc" }],
    });
  },

  async findById(id: string) {
    return prisma.listItem.findUnique({
      where: { id },
      include: { category: true },
    });
  },

  async create(data: {
    name: string;
    quantity?: number;
    unit?: string | null;
    estimatedPrice?: number | null;
    categoryId?: string | null;
    sortOrder?: number;
    listId: string;
  }) {
    return prisma.listItem.create({
      data: {
        name: data.name,
        quantity: data.quantity ?? 1,
        unit: data.unit,
        estimatedPrice: data.estimatedPrice,
        categoryId: data.categoryId,
        sortOrder: data.sortOrder ?? 0,
        listId: data.listId,
      },
      include: { category: true },
    });
  },

  async update(id: string, data: Prisma.ListItemUpdateInput) {
    return prisma.listItem.update({
      where: { id },
      data,
      include: { category: true },
    });
  },

  async delete(id: string) {
    return prisma.listItem.delete({ where: { id } });
  },

  async getNextSortOrder(listId: string) {
    const lastItem = await prisma.listItem.findFirst({
      where: { listId },
      orderBy: { sortOrder: "desc" },
      select: { sortOrder: true },
    });
    return (lastItem?.sortOrder ?? -1) + 1;
  },
};
