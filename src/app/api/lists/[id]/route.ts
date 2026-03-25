import { NextRequest } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { listService } from "@/services/list.service";
import { updateListSchema } from "@/lib/validations/list";
import {
  successResponse,
  errorResponse,
  unexpectedErrorResponse,
  loadMessages,
  getLocaleFromRequest,
} from "@/lib/api-response";
import { AppError, UnauthorizedError } from "@/lib/errors";
import { z } from "zod";

type Params = { params: Promise<{ id: string }> };

export async function GET(request: NextRequest, { params }: Params) {
  const locale = getLocaleFromRequest(request);
  const messages = await loadMessages(locale);
  const { id } = await params;

  try {
    const session = await getServerSession(authOptions);
    if (!session?.user?.id) throw new UnauthorizedError();

    const list = await listService.getById(id, session.user.id);
    return successResponse(list);
  } catch (error) {
    if (error instanceof AppError) return errorResponse(error, messages);
    return unexpectedErrorResponse(messages);
  }
}

export async function PUT(request: NextRequest, { params }: Params) {
  const locale = getLocaleFromRequest(request);
  const messages = await loadMessages(locale);
  const { id } = await params;

  try {
    const session = await getServerSession(authOptions);
    if (!session?.user?.id) throw new UnauthorizedError();

    const body = await request.json();
    const data = updateListSchema.parse(body);
    const list = await listService.update(id, data, session.user.id);
    return successResponse(list);
  } catch (error) {
    if (error instanceof AppError) return errorResponse(error, messages);
    if (error instanceof z.ZodError) {
      return errorResponse(new AppError("validation.listNameRequired", 422), messages);
    }
    return unexpectedErrorResponse(messages);
  }
}

export async function DELETE(request: NextRequest, { params }: Params) {
  const locale = getLocaleFromRequest(request);
  const messages = await loadMessages(locale);
  const { id } = await params;

  try {
    const session = await getServerSession(authOptions);
    if (!session?.user?.id) throw new UnauthorizedError();

    await listService.delete(id, session.user.id);
    return successResponse({ deleted: true });
  } catch (error) {
    if (error instanceof AppError) return errorResponse(error, messages);
    return unexpectedErrorResponse(messages);
  }
}
