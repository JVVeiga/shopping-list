import { NextRequest } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { shareService } from "@/services/share.service";
import { updateShareSchema } from "@/lib/validations/share";
import {
  successResponse,
  errorResponse,
  unexpectedErrorResponse,
  loadMessages,
  getLocaleFromRequest,
} from "@/lib/api-response";
import { AppError, UnauthorizedError } from "@/lib/errors";
import { z } from "zod";

type Params = { params: Promise<{ id: string; shareId: string }> };

export async function PUT(request: NextRequest, { params }: Params) {
  const locale = getLocaleFromRequest(request);
  const messages = await loadMessages(locale);
  const { id, shareId } = await params;

  try {
    const session = await getServerSession(authOptions);
    if (!session?.user?.id) throw new UnauthorizedError();

    const body = await request.json();
    const data = updateShareSchema.parse(body);
    const share = await shareService.updateRole(id, shareId, data.role, session.user.id);
    return successResponse(share);
  } catch (error) {
    if (error instanceof AppError) return errorResponse(error, messages);
    if (error instanceof z.ZodError) {
      return errorResponse(new AppError("validation.required", 422), messages);
    }
    return unexpectedErrorResponse(messages);
  }
}

export async function DELETE(request: NextRequest, { params }: Params) {
  const locale = getLocaleFromRequest(request);
  const messages = await loadMessages(locale);
  const { id, shareId } = await params;

  try {
    const session = await getServerSession(authOptions);
    if (!session?.user?.id) throw new UnauthorizedError();

    await shareService.unshare(id, shareId, session.user.id);
    return successResponse({ deleted: true });
  } catch (error) {
    if (error instanceof AppError) return errorResponse(error, messages);
    return unexpectedErrorResponse(messages);
  }
}
