import useSWR from "swr";
import { listClient } from "@/services/client/list.client";

export function useHistory() {
  const { data, error, isLoading, mutate } = useSWR("history", () =>
    listClient.getHistory()
  );

  return {
    lists: data ?? [],
    isLoading,
    isError: !!error,
    mutate,
  };
}
