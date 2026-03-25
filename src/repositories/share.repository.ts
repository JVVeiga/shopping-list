import { prisma } from "@/lib/prisma";
import { ShareRole } from "@prisma/client";

export const shareRepository = {
  async findByListId(listId: string) {
    return prisma.listShare.findMany({
      where: { listId },
      include: {
        user: { select: { id: true, name: true, email: true, image: true } },
      },
      orderBy: { createdAt: "asc" },
    });
  },

  async findByListAndUser(listId: string, userId: string) {
    return prisma.listShare.findUnique({
      where: { listId_userId: { listId, userId } },
    });
  },

  async findByListAndEmail(listId: string, email: string) {
    return prisma.listShare.findFirst({
      where: {
        listId,
        OR: [
          { user: { email } },
          { invitedEmail: email },
        ],
      },
    });
  },

  async create(data: {
    listId: string;
    userId: string;
    role: ShareRole;
    invitedEmail?: string;
    acceptedAt?: Date;
  }) {
    return prisma.listShare.create({
      data,
      include: {
        user: { select: { id: true, name: true, email: true, image: true } },
      },
    });
  },

  async update(id: string, data: { role: ShareRole }) {
    return prisma.listShare.update({
      where: { id },
      data,
      include: {
        user: { select: { id: true, name: true, email: true, image: true } },
      },
    });
  },

  async delete(id: string) {
    return prisma.listShare.delete({ where: { id } });
  },

  async deleteByListAndUser(listId: string, userId: string) {
    return prisma.listShare.delete({
      where: { listId_userId: { listId, userId } },
    });
  },
};
