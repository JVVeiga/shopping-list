import { z } from "zod";

export const createListSchema = z.object({
  name: z.string().min(1, "validation.listNameRequired").max(100, "validation.listNameMax"),
  description: z.string().max(500).optional(),
});

export const updateListSchema = z.object({
  name: z.string().min(1).max(100).optional(),
  description: z.string().max(500).nullable().optional(),
  status: z.enum(["ACTIVE", "COMPLETED", "ARCHIVED"]).optional(),
});

export type CreateListInput = z.infer<typeof createListSchema>;
export type UpdateListInput = z.infer<typeof updateListSchema>;
