import { suggestionRepository } from "@/repositories/suggestion.repository";

export const suggestionService = {
  async search(userId: string, query: string) {
    if (!query || query.length < 2) return [];
    return suggestionRepository.search(userId, query);
  },
};
