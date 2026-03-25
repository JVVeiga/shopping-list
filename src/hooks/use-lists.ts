import useSWR from "swr";
import { listClient } from "@/services/client/list.client";

export function useLists() {
  const { data, error, isLoading, mutate } = useSWR("lists", () =>
    listClient.getAll()
  );

  return {
    lists: data ?? [],
    isLoading,
    isError: !!error,
    mutate,
  };
}
