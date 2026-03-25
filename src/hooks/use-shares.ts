import useSWR from "swr";
import { shareClient } from "@/services/client/share.client";

export function useShares(listId: string) {
  const { data, error, isLoading, mutate } = useSWR(
    listId ? `shares-${listId}` : null,
    () => shareClient.getByListId(listId)
  );

  return {
    shares: data ?? [],
    isLoading,
    isError: !!error,
    mutate,
  };
}
