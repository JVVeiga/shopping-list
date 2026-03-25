import { NextRequest } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { shareService } from "@/services/share.service";
import { createShareSchema } from "@/lib/validations/share";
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

    const shares = await shareService.getByListId(id, session.user.id);
    return successResponse(shares);
  } catch (error) {
    if (error instanceof AppError) return errorResponse(error, messages);
    return unexpectedErrorResponse(messages);
  }
}

export async function POST(request: NextRequest, { params }: Params) {
  const locale = getLocaleFromRequest(request);
  const messages = await loadMessages(locale);
  const { id } = await params;

  try {
    const session = await getServerSession(authOptions);
    if (!session?.user?.id) throw new UnauthorizedError();

    const body = await request.json();
    const data = createShareSchema.parse(body);
    const share = await shareService.share(id, data, session.user.id);
    return successResponse(share, 201);
  } catch (error) {
    if (error instanceof AppError) return errorResponse(error, messages);
    if (error instanceof z.ZodError) {
      return errorResponse(new AppError("validation.emailInvalid", 422), messages);
    }
    return unexpectedErrorResponse(messages);
  }
}
