import { AppError } from "@/utils/AppError.js";
import type { Response } from "express";

const error = (err: unknown, req: unknown, res: Response, next: unknown) => {
    const isOperational = err instanceof AppError;
    const message = isOperational
        ? err.message
        : "Something went wrong on our end. Try again later.";
    const error = isOperational ? err.error : "Internal server error occurred.";

    console.error(error);
    console.error(message);

    return res
        .status(isOperational ? err.statusCode : 500)
        .json({ success: false, message, error });
};

export default error;
