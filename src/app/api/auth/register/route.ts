import { NextRequest } from "next/server";
import bcrypt from "bcryptjs";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { successResponse, errorResponse, unexpectedErrorResponse, loadMessages, getLocaleFromRequest } from "@/lib/api-response";
import { AppError, ConflictError } from "@/lib/errors";
import { PASSWORD_MIN_LENGTH } from "@/lib/constants";

const registerSchema = z.object({
  name: z.string().min(1).max(100),
  email: z.string().email(),
  password: z.string().min(PASSWORD_MIN_LENGTH),
});

export async function POST(request: NextRequest) {
  const locale = getLocaleFromRequest(request);
  const messages = await loadMessages(locale);

  try {
    const body = await request.json();
    const data = registerSchema.parse(body);

    const existingUser = await prisma.user.findUnique({
      where: { email: data.email },
    });

    if (existingUser) {
      throw new ConflictError("errors.emailAlreadyExists");
    }

    const passwordHash = await bcrypt.hash(data.password, 12);

    const user = await prisma.user.create({
      data: {
        name: data.name,
        email: data.email,
        passwordHash,
      },
    });

    // Resolve any pending list shares for this email
    await prisma.listShare.updateMany({
      where: {
        invitedEmail: data.email,
        acceptedAt: null,
      },
      data: {
        userId: user.id,
        acceptedAt: new Date(),
      },
    });

    return successResponse(
      { id: user.id, email: user.email, name: user.name },
      201
    );
  } catch (error) {
    if (error instanceof AppError) {
      return errorResponse(error, messages);
    }
    if (error instanceof z.ZodError) {
      return errorResponse(
        new AppError("validation.required", 422),
        messages
      );
    }
    return unexpectedErrorResponse(messages);
  }
}
