import useSWR from "swr";
import { categoryClient } from "@/services/client/category.client";

export function useCategories() {
  const { data, error, isLoading } = useSWR("categories", () =>
    categoryClient.getAll()
  );

  return {
    categories: data ?? [],
    isLoading,
    isError: !!error,
  };
}
