import { NextRequest } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { itemService } from "@/services/item.service";
import { updateItemSchema } from "@/lib/validations/item";
import {
  successResponse,
  errorResponse,
  unexpectedErrorResponse,
  loadMessages,
  getLocaleFromRequest,
} from "@/lib/api-response";
import { AppError, UnauthorizedError } from "@/lib/errors";
import { z } from "zod";

type Params = { params: Promise<{ id: string; itemId: string }> };

export async function PUT(request: NextRequest, { params }: Params) {
  const locale = getLocaleFromRequest(request);
  const messages = await loadMessages(locale);
  const { id, itemId } = await params;

  try {
    const session = await getServerSession(authOptions);
    if (!session?.user?.id) throw new UnauthorizedError();

    const body = await request.json();
    const data = updateItemSchema.parse(body);
    const item = await itemService.update(id, itemId, data, session.user.id);
    return successResponse(item);
  } catch (error) {
    if (error instanceof AppError) return errorResponse(error, messages);
    if (error instanceof z.ZodError) {
      return errorResponse(new AppError("validation.itemNameRequired", 422), messages);
    }
    return unexpectedErrorResponse(messages);
  }
}

export async function DELETE(request: NextRequest, { params }: Params) {
  const locale = getLocaleFromRequest(request);
  const messages = await loadMessages(locale);
  const { id, itemId } = await params;

  try {
    const session = await getServerSession(authOptions);
    if (!session?.user?.id) throw new UnauthorizedError();

    await itemService.delete(id, itemId, session.user.id);
    return successResponse({ deleted: true });
  } catch (error) {
    if (error instanceof AppError) return errorResponse(error, messages);
    return unexpectedErrorResponse(messages);
  }
}
