import { prisma } from "@/lib/prisma";

export const categoryRepository = {
  async findAllForUser(userId: string) {
    return prisma.category.findMany({
      where: {
        OR: [
          { isDefault: true },
          { userId },
        ],
      },
      orderBy: { sortOrder: "asc" },
    });
  },

  async findDefaults() {
    return prisma.category.findMany({
      where: { isDefault: true },
      orderBy: { sortOrder: "asc" },
    });
  },

  async findById(id: string) {
    return prisma.category.findUnique({ where: { id } });
  },
};
