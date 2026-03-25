import { prisma } from "@/lib/prisma";

export const suggestionRepository = {
  async upsert(data: {
    userId: string;
    itemName: string;
    categoryId: string | null;
    quantity: number;
    price: number | null;
  }) {
    const normalized = data.itemName.trim().toLowerCase().replace(/\s+/g, " ");

    const existing = await prisma.itemSuggestion.findUnique({
      where: { userId_itemName: { userId: data.userId, itemName: normalized } },
    });

    if (existing) {
      const newFreq = existing.frequency + 1;
      const newAvgQty = existing.avgQuantity
        ? (Number(existing.avgQuantity) * existing.frequency + data.quantity) / newFreq
        : data.quantity;
      const newAvgPrice =
        data.price != null
          ? existing.avgPrice
            ? (Number(existing.avgPrice) * existing.frequency + data.price) / newFreq
            : data.price
          : existing.avgPrice;

      return prisma.itemSuggestion.update({
        where: { id: existing.id },
        data: {
          frequency: newFreq,
          lastUsedAt: new Date(),
          avgQuantity: newAvgQty,
          avgPrice: newAvgPrice,
          categoryId: data.categoryId ?? existing.categoryId,
        },
      });
    }

    return prisma.itemSuggestion.create({
      data: {
        userId: data.userId,
        itemName: normalized,
        categoryId: data.categoryId,
        frequency: 1,
        avgQuantity: data.quantity,
        avgPrice: data.price,
      },
    });
  },

  async search(userId: string, query: string, limit: number = 10) {
    const normalized = query.trim().toLowerCase();
    return prisma.itemSuggestion.findMany({
      where: {
        userId,
        itemName: { contains: normalized },
      },
      include: { category: true },
      orderBy: { frequency: "desc" },
      take: limit,
    });
  },
};
