import { NextRequest } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { categoryRepository } from "@/repositories/category.repository";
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

    const categories = await categoryRepository.findAllForUser(session.user.id);
    return successResponse(categories);
  } catch (error) {
    if (error instanceof AppError) return errorResponse(error, messages);
    return unexpectedErrorResponse(messages);
  }
}
