import { NextResponse } from "next/server";
import { AppError } from "./errors";

type ApiSuccessResponse<T> = {
  data: T;
};

type ApiErrorResponse = {
  error: {
    messageKey: string;
    message: string;
    interpolation?: Record<string, string | number>;
  };
};

export function successResponse<T>(data: T, status: number = 200) {
  return NextResponse.json<ApiSuccessResponse<T>>({ data }, { status });
}

export function errorResponse(error: AppError, messages: Record<string, any>) {
  const message = resolveMessage(error.messageKey, messages, error.interpolation);
  return NextResponse.json<ApiErrorResponse>(
    {
      error: {
        messageKey: error.messageKey,
        message,
        interpolation: error.interpolation,
      },
    },
    { status: error.statusCode }
  );
}

export function unexpectedErrorResponse(messages: Record<string, any>) {
  const message = resolveMessage("errors.generic", messages);
  return NextResponse.json<ApiErrorResponse>(
    {
      error: {
        messageKey: "errors.generic",
        message,
      },
    },
    { status: 500 }
  );
}

function resolveMessage(
  key: string,
  messages: Record<string, any>,
  interpolation?: Record<string, string | number>
): string {
  const parts = key.split(".");
  let value: any = messages;
  for (const part of parts) {
    value = value?.[part];
  }
  if (typeof value !== "string") return key;
  if (!interpolation) return value;
  return Object.entries(interpolation).reduce(
    (msg, [k, v]) => msg.replace(`{${k}}`, String(v)),
    value
  );
}

export async function loadMessages(locale: string): Promise<Record<string, any>> {
  try {
    return (await import(`../messages/${locale}.json`)).default;
  } catch {
    return (await import("../messages/pt-BR.json")).default;
  }
}

export function getLocaleFromRequest(request: Request): string {
  const cookie = request.headers.get("cookie");
  const localeCookie = cookie
    ?.split(";")
    .find((c) => c.trim().startsWith("NEXT_LOCALE="));
  if (localeCookie) {
    return localeCookie.split("=")[1]?.trim() || "pt-BR";
  }

  const acceptLanguage = request.headers.get("accept-language");
  if (acceptLanguage?.includes("en")) return "en";
  return "pt-BR";
}
