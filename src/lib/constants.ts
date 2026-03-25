export const UNITS = ["un", "kg", "g", "L", "ml", "dz"] as const;
export type Unit = (typeof UNITS)[number];

export const PASSWORD_MIN_LENGTH = 8;
export const LIST_NAME_MAX_LENGTH = 100;
export const ITEM_NAME_MAX_LENGTH = 200;
