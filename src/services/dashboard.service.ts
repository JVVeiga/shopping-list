import { prisma } from "@/lib/prisma";

export const dashboardService = {
  async getStats(userId: string) {
    const now = new Date();
    const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);

    const [recentLists, activeLists, completedThisMonth, frequentItems, monthlySpending] =
      await Promise.all([
        // Recent 5 lists
        prisma.shoppingList.findMany({
          where: {
            OR: [{ ownerId: userId }, { shares: { some: { userId } } }],
          },
          include: {
            _count: { select: { items: true } },
            owner: { select: { id: true, name: true } },
          },
          orderBy: { updatedAt: "desc" },
          take: 5,
        }),

        // Active lists count
        prisma.shoppingList.count({
          where: {
            ownerId: userId,
            status: "ACTIVE",
          },
        }),

        // Completed this month
        prisma.shoppingList.count({
          where: {
            ownerId: userId,
            status: "COMPLETED",
            completedAt: { gte: startOfMonth },
          },
        }),

        // Top 10 frequent items
        prisma.itemSuggestion.findMany({
          where: { userId },
          include: { category: true },
          orderBy: { frequency: "desc" },
          take: 10,
        }),

        // Monthly spending estimate (sum of totalEstimate for completed lists this month)
        prisma.shoppingList.aggregate({
          where: {
            ownerId: userId,
            status: "COMPLETED",
            completedAt: { gte: startOfMonth },
          },
          _sum: { totalEstimate: true },
        }),
      ]);

    return {
      recentLists,
      activeLists,
      completedThisMonth,
      frequentItems,
      monthlySpending: monthlySpending._sum.totalEstimate
        ? Number(monthlySpending._sum.totalEstimate)
        : 0,
    };
  },
};
