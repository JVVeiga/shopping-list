import { z } from "zod";

export const createShareSchema = z.object({
  email: z.string().email("validation.emailInvalid"),
  role: z.enum(["VIEWER", "EDITOR"]).default("VIEWER"),
});

export const updateShareSchema = z.object({
  role: z.enum(["VIEWER", "EDITOR"]),
});

export type CreateShareInput = z.infer<typeof createShareSchema>;
export type UpdateShareInput = z.infer<typeof updateShareSchema>;
