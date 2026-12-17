import {
    NotFoundError,
    UnauthorizedError,
    UnprocessableEntityError,
} from "@/utils/AppError.js";
import { registerSchema } from "@packages/validation/src/auth.js";
import {
    emailSchema,
    passwordSchema,
    userNameSchema,
} from "@packages/validation/src/common.js";
import type { NextFunction, Request, Response } from "express";

const Register = (req: Request, res: Response, next: NextFunction) => {
    // 1. Destructure data from response body
    const {
        fullName,
        email,
        userName,
        password,
        confirmPassword,
    }: Record<string, string> = req.body;

    // 2. Validate using ZOD
    const result = registerSchema.safeParse({
        fullName,
        email,
        userName,
        password,
        confirmPassword,
    });

    // 3. If error, throw error
    if (!result.success)
        throw new UnprocessableEntityError(result.error?.issues[0].message);

    // 4. Pass the request
    next();
};

const Login = (req: Request, res: Response, next: NextFunction) => {
    // 1. Destructure data from response body
    const { email, userName, password }: Record<string, string> = req.body;

    // 2. If both are not provided, return error
    if (!email?.trim() && !userName?.trim()) {
        throw new NotFoundError("Email or Username is required.");
    }

    // 2. If both are provided, return error
    if (email && userName) {
        throw new UnprocessableEntityError("Provide either email or username.");
    }

    // 3. Validate the provided one
    if (email) {
        const result = emailSchema.safeParse(email);
        if (!result.success)
            throw new UnprocessableEntityError(result.error?.issues[0].message);
    } else if (userName) {
        const result = userNameSchema.safeParse(userName);
        if (!result.success)
            throw new UnprocessableEntityError(result.error?.issues[0].message);
    }

    // 4. Validate Password
    const result = passwordSchema.safeParse(password);
    if (!result.success)
        throw new UnprocessableEntityError(result.error?.issues[0].message);

    // 5. Pass the request
    next();
};

const ForgotPassword = (req: Request, res: Response, next: NextFunction) => {
    const { email } = req.body as { email: string };

    // 1. Validate Email
    const result = emailSchema.safeParse(email);

    // 2. If not valid throw error
    if (!result.success)
        throw new UnprocessableEntityError(result.error?.issues[0].message);

    // 3. Let the request pass to the controller
    next();
};

const ResetPassword = (req: Request, res: Response, next: NextFunction) => {
    const { token } = req.query;

    // 1. If token is not found, return error
    if (typeof token !== "string" || !token) {
        throw new UnprocessableEntityError("Invalid or missing reset token.");
    }

    // 2. Validate the token format
    const TOKEN_REGEX = /^[A-Za-z0-9_-]{86}$/;
    if (!TOKEN_REGEX.test(token))
        throw new UnauthorizedError("Invalid verification token.");

    // 3. If request is a POST request
    if (req.method === "POST") {
        const { password } = req.body as { password: string };
        // 3.1 Validate Password
        const result = passwordSchema.safeParse(password);

        // 3.2 If not valid throw error
        if (!result.success)
            throw new UnprocessableEntityError(result.error?.issues[0].message);
    }

    // 4. Let the request pass to the controller
    next();
};

const Logout = (req: Request, res: Response, next: NextFunction) => {
    const { type, sessionID } = req.body as {
        type: "all" | "specific" | "current";
        sessionID?: string;
    };

    const uuidRegex =
        /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

    // 1. If type is not string or not required one, throw error
    if (
        !type ||
        typeof type !== "string" ||
        (type !== "all" && type !== "current" && type !== "specific")
    )
        throw new UnprocessableEntityError(
            "You were logged out successfully.",
            "Please send a valid 'type'.",
        );

    // 2. If type is "specific", then make sure sessionID is not empty an is valid
    if (
        type === "specific" &&
        (!sessionID ||
            typeof sessionID !== "string" ||
            uuidRegex.test(sessionID))
    )
        throw new UnprocessableEntityError(
            "You were logged out successfully.",
            "No session id was found in request body or is invalid.",
        );
};
const AuthMiddleware = {
    Register,
    Login,
    Logout,
    ForgotPassword,
    ResetPassword,
};

export default AuthMiddleware;
