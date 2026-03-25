export const itemClient = {
  async getByListId(listId: string) {
    const res = await fetch(`/api/lists/${listId}/items`);
    if (!res.ok) throw new Error("Failed to fetch items");
    const json = await res.json();
    return json.data;
  },

  async create(listId: string, data: {
    name: string;
    quantity?: number;
    unit?: string | null;
    estimatedPrice?: number | null;
    categoryId?: string | null;
  }) {
    const res = await fetch(`/api/lists/${listId}/items`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    if (!res.ok) {
      const json = await res.json();
      throw new Error(json.error?.message || "Failed to create item");
    }
    const json = await res.json();
    return json.data;
  },

  async update(listId: string, itemId: string, data: {
    name?: string;
    quantity?: number;
    unit?: string | null;
    estimatedPrice?: number | null;
    checked?: boolean;
    categoryId?: string | null;
    sortOrder?: number;
  }) {
    const res = await fetch(`/api/lists/${listId}/items/${itemId}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    if (!res.ok) {
      const json = await res.json();
      throw new Error(json.error?.message || "Failed to update item");
    }
    const json = await res.json();
    return json.data;
  },

  async delete(listId: string, itemId: string) {
    const res = await fetch(`/api/lists/${listId}/items/${itemId}`, {
      method: "DELETE",
    });
    if (!res.ok) throw new Error("Failed to delete item");
  },

  async toggleChecked(listId: string, itemId: string, checked: boolean) {
    return this.update(listId, itemId, { checked });
  },
};
