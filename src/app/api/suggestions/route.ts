import { NextRequest } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { suggestionService } from "@/services/suggestion.service";
import {
  successResponse,
  errorResponse,
  unexpectedErrorResponse,
  loadMessages,
  getLocaleFromRequest,
} from "@/lib/api-response";
import { AppError, UnauthorizedError } from "@/lib/errors";

export async function GET(request: NextRequest) {
  const locale = getLocaleFromRequest(request);
  const messages = await loadMessages(locale);

  try {
    const session = await getServerSession(authOptions);
    if (!session?.user?.id) throw new UnauthorizedError();

    const query = request.nextUrl.searchParams.get("q") || "";
    const suggestions = await suggestionService.search(session.user.id, query);
    return successResponse(suggestions);
  } catch (error) {
    if (error instanceof AppError) return errorResponse(error, messages);
    return unexpectedErrorResponse(messages);
  }
}
