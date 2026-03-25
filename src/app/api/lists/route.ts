import { NextRequest } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { listService } from "@/services/list.service";
import { createListSchema } from "@/lib/validations/list";
import {
  successResponse,
  errorResponse,
  unexpectedErrorResponse,
  loadMessages,
  getLocaleFromRequest,
} from "@/lib/api-response";
import { AppError, UnauthorizedError } from "@/lib/errors";
import { z } from "zod";

export async function GET(request: NextRequest) {
  const locale = getLocaleFromRequest(request);
  const messages = await loadMessages(locale);

  try {
    const session = await getServerSession(authOptions);
    if (!session?.user?.id) {
      throw new UnauthorizedError();
    }

    const lists = await listService.getAll(session.user.id);
    return successResponse(lists);
  } catch (error) {
    if (error instanceof AppError) return errorResponse(error, messages);
    return unexpectedErrorResponse(messages);
  }
}

export async function POST(request: NextRequest) {
  const locale = getLocaleFromRequest(request);
  const messages = await loadMessages(locale);

  try {
    const session = await getServerSession(authOptions);
    if (!session?.user?.id) {
      throw new UnauthorizedError();
    }

    const body = await request.json();
    const data = createListSchema.parse(body);
    const list = await listService.create(data, session.user.id);
    return successResponse(list, 201);
  } catch (error) {
    if (error instanceof AppError) return errorResponse(error, messages);
    if (error instanceof z.ZodError) {
      return errorResponse(new AppError("validation.listNameRequired", 422), messages);
    }
    return unexpectedErrorResponse(messages);
  }
}
