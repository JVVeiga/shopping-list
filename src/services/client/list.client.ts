const BASE_URL = "/api/lists";

export const listClient = {
  async getAll() {
    const res = await fetch(BASE_URL);
    if (!res.ok) throw new Error("Failed to fetch lists");
    const json = await res.json();
    return json.data;
  },

  async getById(id: string) {
    const res = await fetch(`${BASE_URL}/${id}`);
    if (!res.ok) throw new Error("Failed to fetch list");
    const json = await res.json();
    return json.data;
  },

  async create(data: { name: string; description?: string }) {
    const res = await fetch(BASE_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    if (!res.ok) {
      const json = await res.json();
      throw new Error(json.error?.message || "Failed to create list");
    }
    const json = await res.json();
    return json.data;
  },

  async update(id: string, data: { name?: string; description?: string | null }) {
    const res = await fetch(`${BASE_URL}/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    if (!res.ok) {
      const json = await res.json();
      throw new Error(json.error?.message || "Failed to update list");
    }
    const json = await res.json();
    return json.data;
  },

  async delete(id: string) {
    const res = await fetch(`${BASE_URL}/${id}`, { method: "DELETE" });
    if (!res.ok) throw new Error("Failed to delete list");
  },

  async complete(id: string) {
    const res = await fetch(`${BASE_URL}/${id}/complete`, { method: "POST" });
    if (!res.ok) throw new Error("Failed to complete list");
    const json = await res.json();
    return json.data;
  },

  async duplicate(id: string) {
    const res = await fetch(`${BASE_URL}/${id}/duplicate`, { method: "POST" });
    if (!res.ok) throw new Error("Failed to duplicate list");
    const json = await res.json();
    return json.data;
  },

  async getHistory() {
    const res = await fetch(`${BASE_URL}/history`);
    if (!res.ok) throw new Error("Failed to fetch history");
    const json = await res.json();
    return json.data;
  },
};
