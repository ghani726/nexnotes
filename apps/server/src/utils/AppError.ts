export class AppError extends Error {
    public readonly statusCode: number;
    public readonly error: string;

    constructor(message: string, error = "UNKNOWN", statusCode = 500) {
        super(message);
        this.statusCode = statusCode;
        this.error = error;

        Object.setPrototypeOf(this, new.target.prototype);
        Error.captureStackTrace(this, this.constructor);
    }
}

export class NotFoundError extends AppError {
    constructor(message = "Resource not found", error?: string) {
        super(message, error, 404);
    }
}

export class UnprocessableEntityError extends AppError {
    constructor(message = "Unprocessable entity", error?: string) {
        super(message, error, 422);
    }
}

export class UnauthorizedError extends AppError {
    constructor(message = "Unauthorized access", error?: string) {
        super(message, error, 401);
    }
}

export class ConflictError extends AppError {
    constructor(message = "Conflict occurred", error?: string) {
        super(message, error, 409);
    }
}

export class BadRequestError extends AppError {
    constructor(message = "Bad request", error?: string) {
        super(message, error, 400);
    }
}

export class ForbiddenError extends AppError {
    constructor(message = "Access forbidden", error?: string) {
        super(message, error, 403);
    }
}

export class ServerError extends AppError {
    constructor(
        message = "An internal server error occurred.",
        error?: string,
    ) {
        super(message, error, 500);
    }
}
