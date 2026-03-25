import { itemRepository } from "@/repositories/item.repository";
import { listRepository } from "@/repositories/list.repository";
import { listService } from "./list.service";
import { NotFoundError, ForbiddenError } from "@/lib/errors";
import { CreateItemInput, UpdateItemInput } from "@/lib/validations/item";

export const itemService = {
  async getByListId(listId: string, userId: string) {
    // Verify access
    await listService.getById(listId, userId);
    return itemRepository.findByListId(listId);
  },

  async create(listId: string, data: CreateItemInput, userId: string) {
    const list = await listService.getById(listId, userId);

    const isOwner = list.ownerId === userId;
    const share = list.shares.find((s) => s.userId === userId);
    if (!isOwner && share?.role !== "EDITOR") {
      throw new ForbiddenError();
    }

    const sortOrder = data.sortOrder ?? await itemRepository.getNextSortOrder(listId);

    const item = await itemRepository.create({
      ...data,
      sortOrder,
      listId,
    });

    // Update total estimate
    await listRepository.updateTotalEstimate(listId);

    return item;
  },

  async update(listId: string, itemId: string, data: UpdateItemInput, userId: string) {
    const list = await listService.getById(listId, userId);

    const isOwner = list.ownerId === userId;
    const share = list.shares.find((s) => s.userId === userId);
    if (!isOwner && share?.role !== "EDITOR") {
      throw new ForbiddenError();
    }

    const item = await itemRepository.findById(itemId);
    if (!item || item.listId !== listId) {
      throw new NotFoundError("errors.itemNotFound");
    }

    const updateData: any = { ...data };
    if (data.checked !== undefined) {
      updateData.checkedAt = data.checked ? new Date() : null;
    }

    const updated = await itemRepository.update(itemId, updateData);

    // Update total estimate if price changed
    if (data.estimatedPrice !== undefined) {
      await listRepository.updateTotalEstimate(listId);
    }

    return updated;
  },

  async delete(listId: string, itemId: string, userId: string) {
    const list = await listService.getById(listId, userId);

    if (list.ownerId !== userId) {
      const share = list.shares.find((s) => s.userId === userId);
      if (share?.role !== "EDITOR") {
        throw new ForbiddenError();
      }
    }

    const item = await itemRepository.findById(itemId);
    if (!item || item.listId !== listId) {
      throw new NotFoundError("errors.itemNotFound");
    }

    await itemRepository.delete(itemId);
    await listRepository.updateTotalEstimate(listId);
  },
};
