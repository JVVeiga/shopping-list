import { z } from "zod";

export const createItemSchema = z.object({
  name: z.string().min(1, "validation.itemNameRequired").max(200),
  quantity: z.number().positive("validation.quantityMin").default(1),
  unit: z.string().nullable().optional(),
  estimatedPrice: z.number().positive("validation.priceMin").nullable().optional(),
  categoryId: z.string().nullable().optional(),
  sortOrder: z.number().int().default(0),
});

export const updateItemSchema = z.object({
  name: z.string().min(1).max(200).optional(),
  quantity: z.number().positive().optional(),
  unit: z.string().nullable().optional(),
  estimatedPrice: z.number().positive().nullable().optional(),
  checked: z.boolean().optional(),
  categoryId: z.string().nullable().optional(),
  sortOrder: z.number().int().optional(),
});

export type CreateItemInput = z.infer<typeof createItemSchema>;
export type UpdateItemInput = z.infer<typeof updateItemSchema>;
