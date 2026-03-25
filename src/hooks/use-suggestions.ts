import useSWR from "swr";
import { suggestionClient } from "@/services/client/suggestion.client";

export function useSuggestions(query: string) {
  const { data, isLoading } = useSWR(
    query.length >= 2 ? `suggestions-${query}` : null,
    () => suggestionClient.search(query),
    { dedupingInterval: 300 }
  );

  return {
    suggestions: data ?? [],
    isLoading,
  };
}
