import { listRepository } from "@/repositories/list.repository";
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
};
