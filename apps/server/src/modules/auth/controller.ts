import type { Request, Response } from "express";
import type { IRequest } from "@/types/request.js";
import { runTransaction } from "@/config/db.js";
import {
    UnauthorizedError,
    UnprocessableEntityError,
} from "@/utils/AppError.js";
import AuthService from "@/modules/auth/service.js";
import AuthUtils from "@/modules/auth/utils.js";
import crypto from "node:crypto";

interface IBody {
    fullName: string;
    email: string;
    userName: string;
    password: string;
}

const Register = async (req: IRequest, res: Response) => {
    const { fullName, email, userName, password } = req.body as IBody;

    // 1. Validate the email using external API
    const isDisposable = await AuthUtils.emailCheck(email);
    if (isDisposable)
        throw new UnprocessableEntityError(
            "Disposable email addresses are not allowed.",
        );

    // 2. Check if any user exists in DB with given "userName" or "email", if found, it would automatically return error in response
    await AuthService.userCheck({ userName, email });

    // 3. Hash the password
    const hashedPassword = await AuthService.HashPassword(password);

    // 4. Create a new user
    const user = await AuthService.CreateUser({
        fullName: fullName,
        email: email,
        userName: userName,
        password: hashedPassword,
    });

    // 5. Generate a new email verification token
    const token = crypto.randomBytes(64).toString("base64url");
    const tokenHash = AuthService.HashToken(token);
    await AuthService.CreateAuthChallenge({
        userID: user.id!,
        tokenHash: tokenHash,
        purpose: "EMAIL_VERIFICATION",
    });

    try {
        // 6. Send email verification email
        await AuthUtils.sendEmailVerificationEmail(
            user.email,
            token,
            user.fullName ?? "User",
        );
    } catch (error) {
        console.error(
            `Error sending email verification email with user_id: ${user.id}\n`,
            error,
        );
    }

    // 7. Send response
    return res.status(201).json({
        success: true,
        message: "Account created successfully.",
    });
};

const Login = async (req: IRequest, res: Response) => {
    const { email, userName, password } = req.body as IBody;

    // 1. Validate the email using external API
    const isDisposable = await AuthUtils.emailCheck(email);
    if (isDisposable)
        throw new UnprocessableEntityError(
            "Disposable email addresses are not allowed.",
        );

    // 2. Check if any user exists in DB with given "userName" or "email", if found, it would automatically return error in response
    const user = await AuthService.userCheck({
        userName,
        email,
        isLogin: true,
    });

    // 3. Check if password is correct
    const isPasswordCorrect = await AuthService.ComparePasswordHash(
        password,
        user?.password ?? "",
    );

    // 4. If password is not correct, return error
    if (!isPasswordCorrect)
        throw new UnauthorizedError(
            "Invalid details. Please provide correct ones.",
        );

    // 9. Send response
    return res.status(200).json({
        success: true,
        message: "Signed in successfully.",
        data: {
            user: {
                fullName: user!.fullName,
                email: user!.email,
                userName: user!.userName,
                emailVerified: user!.emailVerified,
                avatarUrl: user!.avatarUrl,
            },
        },
    });
};

const Logout = async (req: IRequest, res: Response) => {
    const { type, sessionID } = req.body as {
        type: "all" | "specific" | "current";
        sessionID?: string;
    };

    // 3. If type is "specific", then make sure sessionID is not empty
    if (type === "specific" && !sessionID)
        throw new UnprocessableEntityError(
            "You were logged out successfully.",
            "No session id was found in request body.",
        );

    // 4. Delete the session
    await AuthService.DeleteSession(req.user.id!, sessionID!);

    // 5. Send response
    return res.status(200).json({
        success: true,
        message: "Logged out successfully.",
    });
};

const LogoutAll = async (req: IRequest, res: Response) => {
    // 1. Delete all sessions
    await AuthService.DeleteSessions(req.user.id!);

    // 2. Send response
    return res.status(200).json({
        success: true,
        message: "Logged out successfully from all devices.",
    });
};

const VerifyToken = async (req: Request, res: Response) => {
    const { token } = req.body as { token: string };
    // AuthService.VerifyToken(token);
    return res.status(200).json({
        success: true,
        message: "Token is valid.",
    });
};

const VerifyEmail = async (req: Request, res: Response) => {
    const { token } = req.body as { token: string };

    // 1. Validate the token format
    const TOKEN_REGEX = /^[A-Za-z0-9_-]{86}$/;
    if (!TOKEN_REGEX.test(token))
        throw new UnauthorizedError("Invalid verification token.");

    // 2. Hash the token
    const tokenHash = AuthService.HashToken(token);

    // 3. Find the challenge with the tokenHash
    const authChallenge = await AuthService.FindAuthChallenge(tokenHash);

    // 4. If no challenge is found, return error
    if (!authChallenge)
        throw new UnauthorizedError(
            "Invalid or expired link. Please request a new one by logging in.",
            "The provided token does not match any existing auth challenge.",
        );

    // 5. If the challenge is found, check if it is expired (older than 24 hours)
    const challengeCreatedAt = new Date(authChallenge.createdAt);
    const now = new Date();
    const diffInHours =
        (now.getTime() - challengeCreatedAt.getTime()) / 1000 / 60 / 60;

    // 6. If the challenge is expired, return error
    if (diffInHours > 24)
        throw new UnauthorizedError(
            "Link has been expired. Please request a new one by logging in.",
            "The provided token has expired.",
        );

    // 7. Find the user associated with the challenge
    const user = await AuthService.FindUser(authChallenge.userID);
    if (!user)
        throw new UnauthorizedError(
            "Invalid or expired link. Please request a new one by logging in.",
            "The user associated with the provided token does not exist.",
        );

    await runTransaction(async (tx) => {
        // 8. Update the user's emailVerified field to the current date
        await AuthService.UpdateUser(
            user.id,
            {
                ...user,
                emailVerified: new Date(),
            },
            tx,
        );

        // 9. Delete the auth challenge
        await AuthService.DeleteAuthChallenge(user.id, authChallenge.id, tx);
    });

    // 10. Send response
    return res.status(200).json({
        success: true,
        message: "Email verified successfully.",
    });
};

const AuthController = {
    Register,
    Login,
    Logout,
    LogoutAll,
    VerifyToken,
    VerifyEmail,
};

export default AuthController;
