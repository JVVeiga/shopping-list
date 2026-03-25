import useSWR from "swr";
import { dashboardClient } from "@/services/client/dashboard.client";

export function useDashboard() {
  const { data, error, isLoading } = useSWR("dashboard", () =>
    dashboardClient.getStats()
  );

  return {
    stats: data,
    isLoading,
    isError: !!error,
  };
}
