export const dashboardClient = {
  async getStats() {
    const res = await fetch("/api/dashboard");
    if (!res.ok) throw new Error("Failed to fetch dashboard");
    const json = await res.json();
    return json.data;
  },
};
