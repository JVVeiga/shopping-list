export class AppError extends Error {
  constructor(
    public messageKey: string,
    public statusCode: number,
    public interpolation?: Record<string, string | number>
  ) {
    super(messageKey);
    this.name = "AppError";
  }
}

export class NotFoundError extends AppError {
  constructor(messageKey: string = "errors.notFound", interpolation?: Record<string, string | number>) {
    super(messageKey, 404, interpolation);
    this.name = "NotFoundError";
  }
}

export class ForbiddenError extends AppError {
  constructor(messageKey: string = "errors.forbidden", interpolation?: Record<string, string | number>) {
    super(messageKey, 403, interpolation);
    this.name = "ForbiddenError";
  }
}

export class UnauthorizedError extends AppError {
  constructor(messageKey: string = "errors.unauthorized") {
    super(messageKey, 401);
    this.name = "UnauthorizedError";
  }
}

export class ConflictError extends AppError {
  constructor(messageKey: string = "errors.conflict", interpolation?: Record<string, string | number>) {
    super(messageKey, 409, interpolation);
    this.name = "ConflictError";
  }
}

export class ValidationError extends AppError {
  constructor(messageKey: string, interpolation?: Record<string, string | number>) {
    super(messageKey, 422, interpolation);
    this.name = "ValidationError";
  }
}
