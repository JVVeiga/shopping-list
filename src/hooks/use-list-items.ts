import useSWR from "swr";
import { listClient } from "@/services/client/list.client";

export function useListDetail(listId: string) {
  const { data, error, isLoading, mutate } = useSWR(
    listId ? `list-${listId}` : null,
    () => listClient.getById(listId)
  );

  return {
    list: data,
    isLoading,
    isError: !!error,
    mutate,
  };
}
