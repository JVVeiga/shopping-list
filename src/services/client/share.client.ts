export const shareClient = {
  async getByListId(listId: string) {
    const res = await fetch(`/api/lists/${listId}/share`);
    if (!res.ok) throw new Error("Failed to fetch shares");
    const json = await res.json();
    return json.data;
  },

  async share(listId: string, data: { email: string; role: string }) {
    const res = await fetch(`/api/lists/${listId}/share`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    if (!res.ok) {
      const json = await res.json();
      throw new Error(json.error?.message || "Failed to share list");
    }
    const json = await res.json();
    return json.data;
  },

  async updateRole(listId: string, shareId: string, role: string) {
    const res = await fetch(`/api/lists/${listId}/share/${shareId}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ role }),
    });
    if (!res.ok) {
      const json = await res.json();
      throw new Error(json.error?.message || "Failed to update share");
    }
    const json = await res.json();
    return json.data;
  },

  async unshare(listId: string, shareId: string) {
    const res = await fetch(`/api/lists/${listId}/share/${shareId}`, {
      method: "DELETE",
    });
    if (!res.ok) throw new Error("Failed to remove share");
  },
};
